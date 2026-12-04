import 'server-only';
import {
  exclusionsFromEnv,
  loadAdminRenders,
  loadBuyers,
  loadEmailStats,
  type Range,
  signAdminAsset,
} from '@easyrender/core/admin-analytics';
import { requireAdmin } from './auth';

export async function buyersData() {
  await requireAdmin();
  return loadBuyers();
}
export async function emailStatsData(range: Range) {
  await requireAdmin();
  return loadEmailStats(range, exclusionsFromEnv());
}
export async function rendersData(page?: string, status?: string, grant?: string) {
  await requireAdmin();
  const data = await loadAdminRenders(page, status, grant);
  return {
    ...data,
    renders: data.renders.map((render) => ({
      ...render,
      previewUrl: render.hasSheet || render.hasSource ? signAdminAsset(render.id, 'preview') : null,
    })),
  };
}
