'use client';
import type { BrowserDropoff, DropoffSegment, DropoffStep } from '@easyrender/core/admin-analytics';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LOCALE_NAMES } from '@/i18n/config';
import { useNumberFormat } from './use-number-format';

type Labels = Record<string, string>;

function StepsCard({
  title,
  description,
  steps,
  error,
  labels,
}: {
  title: string;
  description: string;
  steps: DropoffStep[] | null;
  error: string;
  labels: Labels;
}) {
  const formatNumber = useNumberFormat();
  const label = (key: string) => labels[key] ?? key;
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription role={steps ? undefined : 'alert'}>
          {steps ? description : label(error)}
        </CardDescription>
      </CardHeader>
      {steps && (
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{label('step')}</TableHead>
                <TableHead className="text-right">{label('count')}</TableHead>
                <TableHead className="text-right">{label('dropoff')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {steps.map(({ step, base, count, lost }, index) => (
                <TableRow key={step}>
                  <TableCell className="whitespace-normal">
                    {label(step)}
                    {index > 0 && (
                      <span className="block text-xs text-muted-foreground">
                        {base ? `${label('dropVersus')} ${label(base)}` : label('dropNoBase')}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{formatNumber(count)}</TableCell>
                  <TableCell
                    className="text-right tabular-nums"
                    title={lost === null ? label('dropNotComparable') : undefined}
                  >
                    {formatNumber(lost, 'percent')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      )}
    </Card>
  );
}

function SplitCard({
  title,
  description,
  segments,
  labels,
}: {
  title: string;
  description: string;
  segments: DropoffSegment[];
  labels: Labels;
}) {
  const formatNumber = useNumberFormat();
  const label = (key: string) => labels[key] ?? key;
  const names: Record<string, string> = LOCALE_NAMES;
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {segments.length === 0 ? (
          <p className="text-sm text-muted-foreground">{label('empty')}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{label('step')}</TableHead>
                {segments.map(({ value }) => (
                  <TableHead key={value} className="text-right">
                    {names[value] ?? label(value)}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {segments[0].steps.map(({ step }, index) => (
                <TableRow key={step}>
                  <TableCell className="min-w-32 whitespace-normal">{label(step)}</TableCell>
                  {segments.map(({ value, steps }) => (
                    <TableCell key={value} className="text-right tabular-nums">
                      {formatNumber(steps[index].count)}
                      <span className="block text-xs text-muted-foreground">
                        {formatNumber(steps[index].lost, 'percent')}
                      </span>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * Where people leave between landing and paying. Two blocks, because the browser cannot recognise
 * a visitor once they have an account: visitors up to the sign-up panel, then people from their
 * photo to the payment. No percentage crosses from one block to the other.
 */
export function Dropoff({
  browser,
  upload,
  labels,
}: {
  browser: BrowserDropoff;
  upload: DropoffStep[] | null;
  labels: Labels;
}) {
  const label = (key: string) => labels[key] ?? key;
  const visitorNote = `${label('posthog')} · ${label('proxy')} · ${label('dropBrowserScope')}`;
  const splitNote = `${label('posthog')} · ${label('proxy')} · ${label('dropSplitScope')}`;
  return (
    <div className="space-y-4" data-testid="admin-dropoff">
      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <StepsCard
          title={label('dropBrowser')}
          description={visitorNote}
          steps={browser.all}
          error="posthogUnavailable"
          labels={labels}
        />
        <StepsCard
          title={label('dropUpload')}
          description={`${label('mixed')} · ${label('proxy')} · ${label('dropUploadScope')}`}
          steps={upload}
          error="postgresUnavailable"
          labels={labels}
        />
      </div>
      {browser.all && (
        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          <SplitCard
            title={label('dropDevice')}
            description={splitNote}
            segments={browser.device}
            labels={labels}
          />
          <SplitCard
            title={label('dropLanguage')}
            description={splitNote}
            segments={browser.language}
            labels={labels}
          />
          <SplitCard
            title={label('dropUploader')}
            description={splitNote}
            segments={browser.uploader}
            labels={labels}
          />
        </div>
      )}
    </div>
  );
}
