// Builds one model the careful way: several independent builds, each reopened and checked by the app,
// a fresh model that picks the better one, and one correction that is kept only when it is better.
// The benchmark behind it: a longer prompt lost to a plain one, so the gain has to come from here.

import fs from 'node:fs';
import path from 'node:path';
import {
  buildCorrectionPrompt,
  buildModelCheckArgs,
  buildModelPrompt,
  buildReviewPrompt,
  parseReview,
} from '../shared/studio-commands';
import type { StudioAgentId, StudioJobRequest } from '../shared/studio-types';

export interface PhotoBuildContext {
  request: StudioJobRequest;
  workspaceDir: string;
  blenderPath: string;
  checkScriptPath: string;
  /** One entry per build. The first agent also reviews and corrects. */
  agents: StudioAgentId[];
  runAgent: (agent: StudioAgentId, prompt: string, dir: string, label: string) => Promise<void>;
  runBlender: (args: string[], dir: string, label: string) => Promise<void>;
  isCancelled: () => boolean;
  log: (line: string) => void;
}

interface Build {
  name: string;
  dir: string;
  agent: StudioAgentId;
  glbPath: string;
  outline: number | null;
  /** What breaks this file on the web, from the app's check. */
  problems: string[];
}

type Verdict = 'first' | 'second' | 'split';

export async function buildFromPhoto(
  context: PhotoBuildContext,
): Promise<{ glbPath: string; previews: string[] }> {
  const tried = await Promise.all(
    context.agents.map((agent, index) =>
      attempt(context, `build-${index + 1}`, agent, (dir, glbPath) =>
        buildModelPrompt({
          request: { ...context.request, photoPath: photoIn(context, dir) },
          outputGlbPath: glbPath,
          blenderPath: context.blenderPath,
        }),
      ),
    ),
  );
  const [first, second] = tried.filter((build) => build !== null);
  if (!first) throw new Error('No 3D model was produced. The log says why.');

  const review = await compare(context, 'review', first, second ?? null);
  let best = second && isSecondBetter(review.verdict, first, second) ? second : first;
  context.log(`[studio] Picked ${best.name}.`);

  const faults = [
    ...best.problems,
    ...(best === first ? review.faults.first : review.faults.second),
  ];
  if (faults.length > 0) {
    context.log(`[studio] Correcting: ${faults.join(' | ')}`);
    const source = best;
    const fixed = await attempt(
      context,
      'correction',
      source.agent,
      (_dir, glbPath) =>
        buildCorrectionPrompt({
          request: context.request,
          faults,
          outputGlbPath: glbPath,
          blenderPath: context.blenderPath,
        }),
      source.dir,
    );
    if (fixed) {
      const check = await compare(context, 'correction-review', source, fixed);
      // A file that works on the web beats one that does not, unless the correction clearly looks worse.
      const isRepaired = source.problems.length > 0 && fixed.problems.length === 0;
      if (check.verdict === 'second' || (isRepaired && check.verdict === 'split')) best = fixed;
      context.log(`[studio] ${best === fixed ? 'Kept the correction.' : `Kept ${best.name}.`}`);
    }
  }

  const glbPath = path.join(context.workspaceDir, 'model.glb');
  fs.copyFileSync(best.glbPath, glbPath);
  const previews = ['match.png', 'views.png'].map((name) => {
    const target = path.join(context.workspaceDir, name);
    fs.copyFileSync(path.join(best.dir, 'check', name), target);
    return target;
  });
  return { glbPath, previews };
}

/** Without agreement in both orders, the outline decides, and the first build when that ties. */
function isSecondBetter(verdict: Verdict, first: Build, second: Build): boolean {
  if (verdict !== 'split') return verdict === 'second';
  return (second.outline ?? 0) > (first.outline ?? 0);
}

function photoIn(context: PhotoBuildContext, dir: string): string | undefined {
  const { photoPath } = context.request;
  return photoPath && path.join(dir, path.basename(photoPath));
}

/** One agent run in its own folder, then the app's check. Null when it left no usable model. */
async function attempt(
  context: PhotoBuildContext,
  name: string,
  agent: StudioAgentId,
  promptFor: (dir: string, glbPath: string) => string,
  startFrom?: string,
): Promise<Build | null> {
  const dir = path.join(context.workspaceDir, name);
  const glbPath = path.join(dir, 'model.glb');
  const photoPath = photoIn(context, dir);
  if (startFrom) {
    fs.cpSync(startFrom, dir, { recursive: true });
  } else {
    fs.mkdirSync(dir, { recursive: true });
    if (context.request.photoPath && photoPath) {
      fs.copyFileSync(context.request.photoPath, photoPath);
    }
  }
  try {
    await context.runAgent(agent, promptFor(dir, glbPath), dir, name);
    const checkDir = path.join(dir, 'check');
    await context.runBlender(
      buildModelCheckArgs({
        scriptPath: context.checkScriptPath,
        glbPath,
        outDir: checkDir,
        photoPath,
      }),
      dir,
      name,
    );
    const { outline, problems } = JSON.parse(
      fs.readFileSync(path.join(checkDir, 'check.json'), 'utf8'),
    );
    context.log(
      `[studio] ${name}: file opens${outline === null ? '' : `, outline matches ${Math.round(outline * 100)}%`}`,
    );
    for (const problem of problems) context.log(`[studio] ${name}: ${problem}`);
    return { name, dir, agent, glbPath, outline, problems };
  } catch (error) {
    if (context.isCancelled()) throw error;
    context.log(`[studio] ${name} failed: ${error instanceof Error ? error.message : error}`);
    return null;
  }
}

/**
 * A fresh agent compares two builds twice, with the order swapped, because a judge leans towards the
 * model it sees first. With one build it only lists the faults.
 */
async function compare(
  context: PhotoBuildContext,
  name: string,
  first: Build,
  second: Build | null,
): Promise<{ verdict: Verdict; faults: { first: string[]; second: string[] } }> {
  const orders = second
    ? [
        [first, second],
        [second, first],
      ]
    : [[first]];
  const rounds = await Promise.all(
    orders.map(async (shown, index) => {
      const dir = path.join(context.workspaceDir, `${name}-${index + 1}`);
      fs.mkdirSync(dir, { recursive: true });
      const photoPath = photoIn(context, dir);
      if (context.request.photoPath && photoPath) {
        fs.copyFileSync(context.request.photoPath, photoPath);
      }
      for (const [position, build] of shown.entries()) {
        const letter = position === 0 ? 'A' : 'B';
        for (const view of ['match', 'views']) {
          fs.copyFileSync(
            path.join(build.dir, 'check', `${view}.png`),
            path.join(dir, `${letter}-${view}.png`),
          );
        }
      }
      const reviewPath = path.join(dir, 'review.json');
      try {
        await context.runAgent(
          context.agents[0] ?? first.agent,
          buildReviewPrompt({
            request: { ...context.request, photoPath },
            dir,
            reviewPath,
            hasTwo: shown.length === 2,
          }),
          dir,
          `${name}-${index + 1}`,
        );
        const review = parseReview(fs.readFileSync(reviewPath, 'utf8'));
        const isSwapped = index === 1;
        return {
          better: review.better === null ? null : (review.better === 'A') !== isSwapped,
          first: isSwapped ? review.faults.B : review.faults.A,
          second: isSwapped ? review.faults.A : review.faults.B,
        };
      } catch (error) {
        if (context.isCancelled()) throw error;
        context.log(`[studio] ${name} gave no answer`);
        return { better: null, first: [], second: [] };
      }
    }),
  );
  const votes = new Set(rounds.map((round) => round.better));
  const [vote] = votes;
  return {
    verdict:
      votes.size !== 1 || vote === null || vote === undefined ? 'split' : vote ? 'first' : 'second',
    // One list is enough to act on; two would repeat the same faults in other words.
    faults: {
      first: rounds.find((round) => round.first.length > 0)?.first ?? [],
      second: rounds.find((round) => round.second.length > 0)?.second ?? [],
    },
  };
}
