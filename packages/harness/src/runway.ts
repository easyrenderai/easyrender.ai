// Thin Runway REST client for the 3D build fallback. Like the Replicate client it starts a task
// and reads it back, it never waits inside a request. Runway is only used when Replicate cannot
// build the model; it takes one photo and returns one GLB (docs.dev.runwayml.com, image_to_mesh).

import type { BuildQuality } from './pricing';
import { ProviderRequestError, toDataUri } from './replicate';

const API_BASE = 'https://api.dev.runwayml.com';
// The only API version Runway publishes; every request has to name it.
const API_VERSION = '2024-11-06';
const REQUEST_TIMEOUT_MS = 15_000;
const ERROR_DETAIL_CHARS = 300;

// One Runway credit is worth one US cent (Runway's pricing page). Recorded as the build's cost.
export const RUNWAY_USD_PER_CREDIT = 0.01;

export const RUNWAY_MESH_MODEL = 'trellis_2';

export type RunwayStatus =
  | 'PENDING'
  | 'THROTTLED'
  | 'RUNNING'
  | 'SUCCEEDED'
  | 'FAILED'
  | 'CANCELLED';

export type RunwayTask = {
  id: string;
  status: RunwayStatus;
  output?: unknown;
  failure?: string | null;
  failureCode?: string | null;
  // Final cost in credits once the task is terminal.
  cost?: { credits?: number } | null;
};

export type RunwayClient = ReturnType<typeof createRunway>;

// The mesh request for a build at `quality`. Low and Medium use the model's default resolution,
// High the largest one, so the fallback keeps the ordering of the tiers it stands in for.
export function runwayMeshRequest(quality: BuildQuality, imageUri: string) {
  return {
    model: RUNWAY_MESH_MODEL,
    imageUri,
    resolution: quality === 'high' ? 1536 : 1024,
    textureSize: quality === 'high' ? 4096 : 2048,
    seed: 42,
  };
}

async function errorDetail(response: Response): Promise<string> {
  try {
    const text = (await response.text()).replace(/\s+/g, ' ').trim();
    return text ? ` - ${text.slice(0, ERROR_DETAIL_CHARS)}` : '';
  } catch {
    return '';
  }
}

export function createRunway(secret: string, fetchImpl: typeof fetch = fetch) {
  if (!secret) throw new Error('RUNWAYML_API_SECRET is not set');

  async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
    const isRead = !init.method || init.method === 'GET';
    let response: Response;
    try {
      response = await fetchImpl(`${API_BASE}${path}`, {
        ...init,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: {
          Authorization: `Bearer ${secret}`,
          'X-Runway-Version': API_VERSION,
          ...init.headers,
        },
      });
    } catch {
      // No answer to a POST may still have created the task: never replay it.
      throw new ProviderRequestError(
        `Runway ${init.method ?? 'GET'} ${path} did not return a response`,
        !isRead,
      );
    }
    if (!response.ok) {
      const detail = await errorDetail(response);
      throw new ProviderRequestError(
        `Runway ${init.method ?? 'GET'} ${path}: ${response.status}${detail}`,
        !isRead && response.status >= 500,
        response.status,
      );
    }
    try {
      return (await response.json()) as T;
    } catch {
      throw new ProviderRequestError('Runway returned an unreadable response', !isRead);
    }
  }

  return {
    // The photo travels inline as a data URI, like every Replicate input.
    async startMesh(photo: Uint8Array, contentType: string, quality: BuildQuality) {
      const imageUri = await toDataUri(photo, contentType);
      return api<{ id: string }>('/v1/image_to_mesh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(runwayMeshRequest(quality, imageUri)),
      });
    },
    getTask: (id: string) => api<RunwayTask>(`/v1/tasks/${encodeURIComponent(id)}`),
  };
}

export const isRunwayDone = (status: RunwayStatus) =>
  status === 'SUCCEEDED' || status === 'FAILED' || status === 'CANCELLED';

// The GLB is the first URL of a succeeded task's output.
export function runwayGlbUrl(task: RunwayTask): string | null {
  if (task.status !== 'SUCCEEDED' || !Array.isArray(task.output)) return null;
  return task.output.find((item): item is string => typeof item === 'string') ?? null;
}

export function runwayCostUsd(task: RunwayTask): number {
  return (task.cost?.credits ?? 0) * RUNWAY_USD_PER_CREDIT;
}
