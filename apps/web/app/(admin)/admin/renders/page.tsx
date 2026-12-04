import Link from 'next/link';
import { getMessages, getTranslations } from 'next-intl/server';
import { InfoTip } from '@/components/admin-analytics/info-tip';
import { AdminRenderCard } from '@/components/admin-analytics/render-card';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { requireAdmin } from '@/lib/admin-analytics/auth';
import { rendersData } from '@/lib/admin-analytics/inventory';

// The first row of tiles is above the fold on a laptop: it loads at once, the rest as it scrolls in.
const EAGER_TILES = 6;
export async function generateMetadata() {
  return { title: (await getTranslations('AdminInventory'))('renders') };
}
export default async function AdminRendersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const search = await searchParams;
  const t = await getTranslations('AdminInventory');
  const labels = (await getMessages()).AdminAnalytics.labels as Record<string, string>;
  const data = await rendersData(
    typeof search.page === 'string' ? search.page : undefined,
    typeof search.status === 'string' ? search.status : undefined,
    typeof search.grant === 'string' ? search.grant : undefined,
  );
  const href = (page: number, status = data.status ?? '', grant = data.grant ?? '') =>
    `/admin/renders?${new URLSearchParams({
      page: String(page),
      ...(status ? { status } : {}),
      ...(grant ? { grant } : {}),
    })}`;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t('renders')}</h1>
      <nav aria-label={t('statusFilter')} className="flex flex-wrap gap-2">
        {(['', 'ready', 'failed', 'rendering', 'drafting', 'preview_ready'] as const).map(
          (status) => (
            <Button
              key={status}
              asChild
              size="sm"
              variant={(data.status ?? '') === status ? 'secondary' : 'outline'}
            >
              <Link
                href={href(1, status)}
                aria-current={(data.status ?? '') === status ? 'page' : undefined}
              >
                {status ? t(status) : labels.all}
              </Link>
            </Button>
          ),
        )}
        <Button asChild size="sm" variant={data.grant ? 'secondary' : 'outline'}>
          <Link
            href={href(1, data.status ?? '', data.grant ? '' : 'first-model')}
            aria-current={data.grant ? 'true' : undefined}
          >
            {t('firstModelFilter')}
          </Link>
        </Button>
      </nav>
      <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
        <p>{t('renderCount', { total: data.total })}</p>
        <InfoTip label={labels.definition}>{t('rendersNote')}</InfoTip>
      </div>
      {data.renders.length ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4">
          {data.renders.map((render, index) => (
            <AdminRenderCard key={render.id} render={render} isEager={index < EAGER_TILES} />
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>{t('emptyRenders')}</CardHeader>
        </Card>
      )}
      <nav
        aria-label={t('pagination')}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <span className="text-sm tabular-nums text-muted-foreground">
          {t('pageCount', { page: data.page, pages: data.pages })}
        </span>
        <div className="flex gap-2">
          {data.page > 1 ? (
            <Button asChild variant="outline" size="sm">
              <Link href={href(data.page - 1)}>{labels.previous}</Link>
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled>
              {labels.previous}
            </Button>
          )}
          {data.page < data.pages ? (
            <Button asChild variant="outline" size="sm">
              <Link href={href(data.page + 1)}>{labels.next}</Link>
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled>
              {labels.next}
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}
