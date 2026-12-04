import type { Range } from '@easyrender/core/admin-analytics/helpers';
import { getMessages } from 'next-intl/server';
import { AnalyticsTable } from '@/components/admin-analytics/table';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { emailStatsData } from '@/lib/admin-analytics/inventory';

/** What the app's own emails did in the range: delivery per kind, and the follow-up's outcome. */
export async function EmailStats({
  range,
  labels,
}: {
  range: Range;
  labels: Record<string, string>;
}) {
  const emailLabels = (await getMessages()).AdminEmails as Record<string, string>;
  const merged = { ...labels, ...emailLabels };
  const data = await emailStatsData(range)
    .then((tables) => ({ tables, error: null }))
    .catch((error: unknown) => ({
      tables: null,
      error:
        error instanceof Error && error.message === 'analyticsRowLimit'
          ? 'analyticsRowLimit'
          : 'postgresUnavailable',
    }));
  if (!data.tables)
    return (
      <Card>
        <CardHeader>
          <CardTitle>{merged.emailDeliveries}</CardTitle>
          <CardDescription role="alert">
            {merged[data.error ?? 'postgresUnavailable']}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  return (
    <div className="space-y-6" data-testid="admin-emails">
      <AnalyticsTable
        labels={merged}
        table={data.tables.deliveries}
        initialSort={{ key: 'emailTotal', direction: -1 }}
      />
      <AnalyticsTable
        labels={merged}
        table={data.tables.followup}
        initialSort={{ key: 'emailGroup', direction: -1 }}
      />
    </div>
  );
}
