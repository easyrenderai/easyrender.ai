import { feedbackCopy } from '@easyrender/core';
import {
  type AdminCustomer,
  type BuyerWithoutAccount,
  CUSTOMER_FILTERS,
  greetingName,
  outreachAvailable,
  outreachLocale,
} from '@easyrender/core/admin-analytics';
import { Download, Search } from 'lucide-react';
import Link from 'next/link';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import {
  type OutreachCopy,
  OutreachProvider,
  WriteEmailDialog,
} from '@/components/admin-analytics/buyer-outreach';
import { ContactDialog } from '@/components/admin-analytics/contact-dialog';
import { CopyEmailButton } from '@/components/admin-analytics/copy-email';
import { InfoTip } from '@/components/admin-analytics/info-tip';
import {
  type OldPreviewLetter,
  OldPreviewsControl,
} from '@/components/admin-analytics/old-previews';
import { RepliesDialog } from '@/components/admin-analytics/replies-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { isLocale, LOCALES, type Locale } from '@/i18n/config';
import { requireAdmin } from '@/lib/admin-analytics/auth';
import {
  buyersWithoutAccountData,
  customerRepliesData,
  customersData,
  oldPreviewsData,
} from '@/lib/admin-analytics/customers';
import { reasonText } from '@/lib/admin-analytics/outreach-email';
import { serviceEmailTexts } from '@/lib/service-email';

/** The language to write to a customer in: theirs in the app, else their country's, else English. */
function customerLocale(customer: {
  locale?: AdminCustomer['locale'];
  country: AdminCustomer['country'];
}): Locale {
  const code = outreachLocale(customer.locale ?? null, customer.country, LOCALES);
  return isLocale(code) ? code : 'en';
}

/** Every language's buyer emails and rating reasons, sent to the page once. */
async function outreachCopy(): Promise<OutreachCopy> {
  const entries = await Promise.all(
    LOCALES.map(async (code) => {
      const messages = await getMessages({ locale: code });
      return [
        code,
        { email: messages.BuyerOutreach.email, reasons: messages.ModelFeedback.reasons },
      ] as const;
    }),
  );
  const copy = {} as OutreachCopy;
  for (const [code, entry] of entries) copy[code] = entry;
  return copy;
}

/** The preview follow-up in one language, from the texts and the code the worker sends it with. */
function oldPreviewLetter(code: Locale): OldPreviewLetter {
  const texts = serviceEmailTexts[code];
  const { subject, body, ps, action } = feedbackCopy('preview_followup', texts, null);
  return {
    subject,
    body,
    named: texts.preview_followup.seenPiece.replace('{piece}', '[…]'),
    ps,
    action,
    footer: texts.footer.reason,
    unsubscribe: texts.footer.unsubscribe,
  };
}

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
  const [t, messages, current, copy, data, oldPreviews] = await Promise.all([
    getTranslations('AdminCustomers'),
    getMessages(),
    getLocale(),
    outreachCopy(),
    customersData(
      typeof search.page === 'string' ? search.page : undefined,
      typeof search.q === 'string' ? search.q : undefined,
      typeof search.segment === 'string' ? search.segment : undefined,
    ),
    oldPreviewsData(),
  ]);
  const labels = messages.AdminAnalytics.labels as Record<string, string>;
  // Reads Stripe, so only for the list it belongs to.
  const buyersWithoutAccount: BuyerWithoutAccount[] | null =
    data.filter === 'buyers' && !data.query ? await buyersWithoutAccountData() : [];
  const replies = await customerRepliesData([...data.customers, ...(buyersWithoutAccount ?? [])]);
  const displayLocale = isLocale(current) ? current : 'en';
  const { email: _templates, ...outreachLabels } = messages.BuyerOutreach;
  const money = (amounts: Record<string, number>) =>
    Object.entries(amounts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([currency, cents]) =>
        new Intl.NumberFormat(displayLocale, { style: 'currency', currency }).format(cents / 100),
      )
      .join(' + ') || '—';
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
      <h1 className="text-2xl font-semibold tracking-tight">{t('title')}</h1>
      <OldPreviewsControl
        state={oldPreviews}
        letters={{
          en: oldPreviewLetter('en'),
          es: oldPreviewLetter('es'),
          de: oldPreviewLetter('de'),
          fr: oldPreviewLetter('fr'),
          it: oldPreviewLetter('it'),
          pt: oldPreviewLetter('pt'),
        }}
      />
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
        <InfoTip label={labels.definition}>{t('segmentNote')}</InfoTip>
      </nav>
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
      <OutreachProvider
        copy={copy}
        displayLocale={displayLocale}
        labels={{ ...outreachLabels, giftCredits: labels.giftCredits }}
        from={outreachAvailable()?.from ?? null}
      >
        {data.customers.length ? (
          <Card className="min-w-0 py-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('email')}</TableHead>
                  <TableHead>{t('signedUp')}</TableHead>
                  <TableHead>{t('plan')}</TableHead>
                  <TableHead className="text-right">{t('paid')}</TableHead>
                  <TableHead className="text-right">{t('credits')}</TableHead>
                  <TableHead className="text-right">{t('used30d')}</TableHead>
                  <TableHead className="text-right">{t('renders')}</TableHead>
                  <TableHead>{t('lastActive')}</TableHead>
                  <TableHead>
                    <span className="inline-flex items-center gap-1">
                      {t('segmentColumn')}
                      <InfoTip label={labels.definition}>{t('segmentNote')}</InfoTip>
                    </span>
                  </TableHead>
                  <TableHead>{t('rating')}</TableHead>
                  <TableHead>
                    <span className="inline-flex items-center gap-1">
                      {t('marketing')}
                      <InfoTip label={labels.definition}>{t('marketingNote')}</InfoTip>
                    </span>
                  </TableHead>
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
                      <p className="max-w-64 truncate text-xs text-muted-foreground">
                        {[customer.name, customer.country, customerLocale(customer).toUpperCase()]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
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
                    <TableCell className="text-right tabular-nums">
                      {money(customer.paid)}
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
                    <TableCell className="max-w-64 whitespace-normal">
                      {customer.feedback ? (
                        <>
                          <p className="tabular-nums">{customer.feedback.worstRating}/5</p>
                          {customer.feedback.reasons.length > 0 && (
                            <p className="text-xs text-muted-foreground">
                              {reasonText(customer.feedback.reasons, copy[displayLocale].reasons)}
                            </p>
                          )}
                          {customer.feedback.comments.map((comment) => (
                            <p key={comment} className="line-clamp-2 text-xs text-muted-foreground">
                              “{comment}”
                            </p>
                          ))}
                        </>
                      ) : (
                        '—'
                      )}
                      {customer.piece && (
                        <p className="truncate text-xs text-muted-foreground">{customer.piece}</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={customer.marketing === 'subscribed' ? 'secondary' : 'outline'}
                      >
                        {t(`consent.${customer.marketing}`)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <RepliesDialog email={customer.email} replies={replies.get(customer.id)} />
                        <ContactDialog customer={customer} />
                        {customer.outreach && (
                          <WriteEmailDialog
                            buyer={{
                              id: customer.id,
                              email: customer.email,
                              greeting: greetingName(customer.name),
                              locale: customerLocale(customer),
                              piece: customer.piece,
                              reasons: customer.feedback?.reasons ?? [],
                              segment: customer.outreach,
                            }}
                          />
                        )}
                      </div>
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
        {(!buyersWithoutAccount || buyersWithoutAccount.length > 0) && (
          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>{t('noAccount')}</CardTitle>
              <CardDescription role={buyersWithoutAccount ? undefined : 'alert'}>
                {t(buyersWithoutAccount ? 'noAccountNote' : 'noAccountError')}
              </CardDescription>
            </CardHeader>
            {buyersWithoutAccount && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('email')}</TableHead>
                    <TableHead>{t('lastPaid')}</TableHead>
                    <TableHead className="text-right">{t('paid')}</TableHead>
                    <TableHead>{t('contact')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {buyersWithoutAccount.map((buyer) => (
                    <TableRow key={buyer.id}>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="select-all truncate">{buyer.email}</span>
                          <CopyEmailButton email={buyer.email} />
                        </div>
                        <p className="max-w-64 truncate text-xs text-muted-foreground">
                          {[buyer.name, buyer.country, customerLocale(buyer).toUpperCase()]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </TableCell>
                      <TableCell className="tabular-nums">
                        <time dateTime={buyer.lastPaidAt}>{buyer.lastPaidAt.slice(0, 10)}</time>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{money(buyer.paid)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <RepliesDialog email={buyer.email} replies={replies.get(buyer.id)} />
                          <WriteEmailDialog
                            buyer={{
                              id: buyer.id,
                              isStripeOnly: true,
                              email: buyer.email,
                              greeting: greetingName(buyer.name),
                              locale: customerLocale(buyer),
                              piece: null,
                              reasons: [],
                              segment: 'noSignal',
                            }}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        )}
      </OutreachProvider>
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
