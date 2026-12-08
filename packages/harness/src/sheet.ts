import sharp from 'sharp';
import { type MaterialProfile, materialRules } from './materials';
import { DEFAULT_SHEET_SETTINGS, type SheetSettings } from './models';
import { cleanNote } from './note';
import { DEFAULT_SKILL, type RenderSkill } from './skills';

// Reading order of the cells, left to right, top to bottom.
export const VIEWS = [
  'front',
  'front_right',
  'right',
  'back_right',
  'back',
  'back_left',
  'left',
  'front_left',
  'top',
] as const;

export const SHEET_PROMPT = `Using the product in the reference photo, create a 3x3 turnaround sheet of this exact object.
Keep the same shape, proportions, materials, colour and every detail. Do not add, remove or redesign any part. Show the full object in every cell, centred, at the same scale, with a small margin.
Every cell is a different camera position: the camera circles the object in 45 degree steps, so each cell shows the surface texture and details from its own side. Never repeat or copy a view.
Row 1: straight-on front view, front-right three-quarter view, right side view.
Row 2: back-right three-quarter view, straight-on back view, back-left three-quarter view.
Row 3: left side view, front-left three-quarter view, top-down view.
Plain pure white background, even soft studio light, no cast shadows. Nine equal square cells with no text, labels, grid lines or borders.`;

// Without it the sheet model redraws a posed subject differently in each cell (a squatting dog
// comes out sitting in the front view), and the 3D step blends the disagreeing views into lumps.
// Measured on a squatting dog in the 2026-12 Low recipe bake-off: the views agree much better.
export const POSE_RULE =
  'Pose consistency: every cell shows the same pose of the same subject and only the camera moves. Keep every limb, the head, the tail, straps and accessories exactly where the reference photo has them. Never change a posture (for example from squatting to sitting or standing) and never turn a limb to a different position between cells. For a part the photo does not show, extend the surface that is visible instead of redesigning it.';

// A line drawing or sketch has no light, no depth and no material, so a model told to "keep every
// detail" redraws the outlines flat in all nine cells and the 3D step builds a card with the sketch
// printed on it. The rule is conditional, so a photo is unaffected: only a drawing is read as a
// real object and drawn solid and shaded.
export const DRAWING_RULE =
  'Drawings: if the reference is a drawing, sketch, line art or illustration instead of a photo, treat it as the design of a real, solid, physical object with volume, depth and real materials. In every cell draw that object as a shaded studio product render: soft light and shadow shaping its form, opaque matte or satin materials, and no outlines, no pencil or ink strokes, no paper texture and no flat cartoon fills. Keep the drawn proportions and every part, and give each side a believable three-dimensional form.';

// The skill adds category rules, the materials add what each material can physically do, and the
// user's note is appended as guidance; none of them replaces the turnaround instructions.
export function sheetPrompt(
  userPrompt?: string | null,
  skill: RenderSkill = DEFAULT_SKILL,
  template: string = SHEET_PROMPT,
  materials: MaterialProfile[] = [],
): string {
  const note = cleanNote(userPrompt);
  const parts = [
    template,
    `Product guidance: ${skill.guidance}`,
    'Structural consistency: preserve the exact number, placement and thickness of legs, supports and panels in the reference. Empty space between parts must remain empty in every view. Never fill the space under an open-legged table or invent solid side panels, backs, doors or walls on unseen faces. Use orthographic front, back, left and right views at the same elevation and scale; opposite views must describe the same physical structure.',
    POSE_RULE,
    DRAWING_RULE,
  ];
  const rules = materialRules(materials);
  if (rules) parts.push(rules);
  if (note) parts.push(`Additional notes about the object: ${note}`);
  return parts.join('\n');
}

export function sheetRequest(
  sourceUrl: string,
  userPrompt?: string | null,
  skill: RenderSkill = DEFAULT_SKILL,
  settings: SheetSettings = DEFAULT_SHEET_SETTINGS,
  template: string = SHEET_PROMPT,
  materials: MaterialProfile[] = [],
) {
  return {
    path: settings.path,
    body: {
      input: {
        ...settings.input,
        prompt: sheetPrompt(userPrompt, skill, template, materials),
        image_input: [sourceUrl],
      },
    },
  };
}

export function sheetOutputUrl(output: unknown): string | null {
  if (typeof output === 'string') return output;
  if (Array.isArray(output) && typeof output[0] === 'string') return output[0];
  return null;
}

// Insets each crop because the model sometimes draws faint lines between cells despite the prompt.
export async function cutCells(sheet: Uint8Array, inset = 8): Promise<Uint8Array[]> {
  const { width = 0, height = 0 } = await sharp(sheet).metadata();
  const cell = Math.floor(Math.min(width, height) / 3);
  if (cell <= inset * 2) throw new Error(`sheet too small to cut: ${width}x${height}`);
  return Promise.all(
    VIEWS.map(async (_view, index) => {
      const buffer = await sharp(sheet)
        .extract({
          left: (index % 3) * cell + inset,
          top: Math.floor(index / 3) * cell + inset,
          width: cell - inset * 2,
          height: cell - inset * 2,
        })
        .png()
        .toBuffer();
      return new Uint8Array(buffer);
    }),
  );
}
