import { db, type Prisma, type RenderStatus } from '@easyrender/db';

export type AdminRender = {
  id: string;
  /** The render's own name or prompt, shortened. Null when it has neither. */
  label: string | null;
  email: string;
  createdAt: string;
  status: RenderStatus;
  credits: number;
  hasModel: boolean;
  hasSheet: boolean;
  hasSource: boolean;
  /** Handed out free by the first-model pilot (`FirstModelEnrollment.grantRenderId`). */
  isFirstModelGrant: boolean;
};
const STATUSES: RenderStatus[] = ['drafting', 'preview_ready', 'rendering', 'ready', 'failed'];
const GRANTS = ['first-model'] as const;
type AdminRenderGrant = (typeof GRANTS)[number];
export function renderFilters(page?: string, status?: string, grant?: string) {
  const parsed = Number(page);
  return {
    page: Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, 100_000) : 1,
    status: STATUSES.includes(status as RenderStatus) ? (status as RenderStatus) : undefined,
    grant: GRANTS.includes(grant as AdminRenderGrant) ? (grant as AdminRenderGrant) : undefined,
  };
}

/** Explicit cross-owner admin inventory. Never use the owner API or poll/advance a render here. */
export async function loadAdminRenders(page?: string, status?: string, grant?: string) {
  const filters = renderFilters(page, status, grant);
  const pageSize = 24;
  return db().$transaction(
    async (client) => {
      // The pilot is bounded by FirstModelCampaign.maxOffers, so the granted ids stay a short list.
      const grantIds = filters.grant
        ? (
            await client.firstModelEnrollment.findMany({
              where: { grantRenderId: { not: null } },
              select: { grantRenderId: true },
            })
          ).flatMap((row) => (row.grantRenderId ? [row.grantRenderId] : []))
        : undefined;
      const where: Prisma.RenderWhereInput = {
        status: filters.status,
        ...(grantIds ? { id: { in: grantIds } } : {}),
      };
      const total = await client.render.count({ where });
      const pages = Math.max(1, Math.ceil(total / pageSize));
      const current = Math.min(filters.page, pages);
      const rows = await client.render.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (current - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          name: true,
          prompt: true,
          user: { select: { email: true } },
          createdAt: true,
          status: true,
          credits: true,
          glbKey: true,
          sheetKey: true,
          sourceKey: true,
        },
      });
      const granted = new Set<string | null>(
        grantIds ??
          (rows.length
            ? (
                await client.firstModelEnrollment.findMany({
                  where: { grantRenderId: { in: rows.map((row) => row.id) } },
                  select: { grantRenderId: true },
                })
              ).map((row) => row.grantRenderId)
            : []),
      );
      const renders: AdminRender[] = rows.map((row) => ({
        id: row.id,
        label: (row.name?.trim() || row.prompt?.trim() || '').slice(0, 60) || null,
        email: row.user?.email ?? '—',
        createdAt: row.createdAt.toISOString(),
        status: row.status,
        credits: row.credits,
        hasModel: Boolean(row.glbKey),
        hasSheet: Boolean(row.sheetKey),
        hasSource: Boolean(row.sourceKey),
        isFirstModelGrant: granted.has(row.id),
      }));
      return {
        renders,
        total,
        page: current,
        pages,
        status: filters.status,
        grant: filters.grant,
      };
    },
    { isolationLevel: 'RepeatableRead' },
  );
}
