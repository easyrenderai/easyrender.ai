import { CUSTOMER_FILTERS } from '@easyrender/core/admin-analytics';
import { Download, Search } from 'lucide-react';
import Link from 'next/link';
import { getMessages, getTranslations } from 'next-intl/server';
import { ContactDialog } from '@/components/admin-analytics/contact-dialog';
import { CopyEmailButton } from '@/components/admin-analytics/copy-email';
import { AdminNavigation } from '@/components/admin-analytics/dashboard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { requireAdmin } from '@/lib/admin-analytics/auth';
import { customersData } from '@/lib/admin-analytics/customers';

export async function generateMetadata() {
  return { title: (await getTranslations('AdminCustomers'))('title') };
}

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const search = await searchParams;
  const t = await getTranslations('AdminCustomers');
  const labels = (await getMessages()).AdminAnalytics.labels as Record<string, string>;
  const data = await customersData(
    typeof search.page === 'string' ? search.page : undefined,
    typeof search.q === 'string' ? search.q : undefined,
    typeof search.segment === 'string' ? search.segment : undefined,
  );
  const params = (page: number, segment: string | null = data.filter ?? null) =>
    new URLSearchParams({
      page: String(page),
      ...(data.query ? { q: data.query } : {}),
      ...(segment ? { segment } : {}),
    });
  const href = (page: number, segment: string | null = data.filter ?? null) =>
    `/admin/customers?${params(page, segment)}`;
  const exportParams = params(1);
  exportParams.delete('page');
  const exportHref = `/admin/customers/export${exportParams.size ? `?${exportParams}` : ''}`;
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-muted-foreground">{t('note')}</p>
      </header>
      <AdminNavigation labels={labels} section="customers" />
      <nav aria-label={t('segmentFilter')} className="flex flex-wrap gap-2">
        <Button asChild size="sm" variant={data.filter ? 'outline' : 'secondary'}>
          <Link href={href(1, null)} aria-current={data.filter ? undefined : 'page'}>
            {labels.all}
          </Link>
        </Button>
        {CUSTOMER_FILTERS.map((key) => (
          <Button
            key={key}
            asChild
            size="sm"
            variant={data.filter === key ? 'secondary' : 'outline'}
          >
            <Link href={href(1, key)} aria-current={data.filter === key ? 'page' : undefined}>
              {t(`segment.${key}`)}
              <span className="tabular-nums text-muted-foreground">{data.counts[key]}</span>
            </Link>
          </Button>
        ))}
      </nav>
      <p className="text-xs text-muted-foreground">{t('segmentNote')}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <search>
          <form action="/admin/customers" className="flex flex-wrap items-center gap-2">
            {data.filter && <Input type="hidden" name="segment" value={data.filter} />}
            <Input
              type="search"
              name="q"
              defaultValue={data.query ?? ''}
              maxLength={100}
              aria-label={t('search')}
              placeholder={t('search')}
              className="w-64 max-w-full"
            />
            <Button type="submit" variant="outline" size="sm">
              <Search />
              {t('searchAction')}
            </Button>
          </form>
        </search>
        <Button asChild variant="outline" size="sm">
          <Link href={exportHref} prefetch={false} download>
            <Download />
            {t('exportCsv')}
          </Link>
        </Button>
      </div>
      <p className="text-xs tabular-nums text-muted-foreground">
        {t('count', { total: data.total })}
      </p>
      {data.customers.length ? (
        <Card className="min-w-0 py-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('email')}</TableHead>
                <TableHead>{t('signedUp')}</TableHead>
                <TableHead>{t('plan')}</TableHead>
                <TableHead className="text-right">{t('credits')}</TableHead>
                <TableHead className="text-right">{t('used30d')}</TableHead>
                <TableHead className="text-right">{t('renders')}</TableHead>
                <TableHead>{t('lastActive')}</TableHead>
                <TableHead>{t('segmentColumn')}</TableHead>
                <TableHead>{t('marketing')}</TableHead>
                <TableHead>{t('contact')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="select-all truncate">{customer.email}</span>
                      <CopyEmailButton email={customer.email} />
                    </div>
                    {customer.name && (
                      <p className="max-w-64 truncate text-xs text-muted-foreground">
                        {customer.name}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    <time dateTime={customer.createdAt}>{customer.createdAt.slice(0, 10)}</time>
                  </TableCell>
                  <TableCell>
                    {customer.plan ? (
                      <span className="flex flex-wrap items-center gap-2">
                        {customer.plan}
                        {customer.subscriptionStatus && (
                          <Badge
                            variant={
                              customer.subscriptionStatus === 'active' ? 'secondary' : 'outline'
                            }
                          >
                            {customer.subscriptionStatus}
                          </Badge>
                        )}
                      </span>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{customer.credits}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {customer.planCredits !== null
                      ? t('usedOfPlan', {
                          used: customer.creditsUsed30d,
                          plan: customer.planCredits,
                        })
                      : customer.creditsUsed30d}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{customer.renders}</TableCell>
                  <TableCell className="tabular-nums">
                    {customer.lastActiveAt ? (
                      <time dateTime={customer.lastActiveAt}>
                        {customer.lastActiveAt.slice(0, 10)}
                      </time>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={customer.segment === 'atRisk' ? 'destructive' : 'outline'}>
                      {t(`segment.${customer.segment}`)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={customer.marketing === 'subscribed' ? 'secondary' : 'outline'}>
                      {t(`consent.${customer.marketing}`)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ContactDialog customer={customer} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <Card>
          <CardHeader>{t('empty')}</CardHeader>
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
