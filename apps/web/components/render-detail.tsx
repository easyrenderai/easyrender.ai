import { ChevronRight, Download } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export type DetailMeta = { label: string; value: ReactNode };

// Shared layout of a generation's page: the result, then what it was made from.
export function RenderDetail({
  title,
  prompt,
  badges,
  viewer,
  input,
  angles,
  anglesUrl = null,
  meta,
  actions,
  isInApp = false,
  isViewerFirst = true,
  hasAngles = true,
  isReviewingAngles = false,
  angleTools,
  activity,
  toolbar,
  history,
  historyCount = 0,
  isModal = false,
  leading,
  trailing,
}: {
  activity?: ReactNode;
  // Sits beside the title, for the one control the owner reaches for most (gallery visibility).
  toolbar?: ReactNode;
  // The owner's history of edits, under the render's photo and views. Without it there is no card.
  history?: ReactNode;
  historyCount?: number;
  // In the dialog the header stays put and only the body scrolls. On the page the page scrolls.
  isModal?: boolean;
  // The header's two ends: a way back (the page) before the title, and the icons after it
  // (expand and close in the dialog).
  leading?: ReactNode;
  trailing?: ReactNode;
  isReviewingAngles?: boolean;
  // What can be done to the angle sheet: correct it, redraw a tile, enlarge it. It sits under the
  // sheet, and in the app the action card comes between the two while the angles are reviewed.
  angleTools?: ReactNode;
  title: string;
  prompt: string | null;
  badges?: string[];
  viewer: ReactNode;
  input: string | null;
  angles: ReactNode;
  // Where the angle sheet can be downloaded from, once it exists.
  anglesUrl?: string | null;
  meta: DetailMeta[];
  actions?: ReactNode;
  // Inside the signed-in app the render is one layout, the same in the dialog and on the page: a
  // header, then the result and what you can do to it beside the photo, the views and the history.
  isInApp?: boolean;
  // A finished model leads the page. Until there is one, the photo and its angles come first and
  // the viewer waits below them.
  isViewerFirst?: boolean;
  // False when there are no angle views to show (a failed render), so no empty card is drawn.
  hasAngles?: boolean;
}) {
  const t = useTranslations('Render');

  const inputCard = (
    <Card className="gap-3 py-4">
      <CardHeader className="px-4">
        <CardTitle className="text-sm">{t('inputPhoto')}</CardTitle>
        {input && (
          <CardAction>
            <Button variant="ghost" size="icon-sm" asChild>
              <a href={input} download aria-label={t('downloadPhoto')} title={t('downloadPhoto')}>
                <Download />
              </a>
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="px-4">
        {input ? (
          // biome-ignore lint/performance/noImgElement: served by our own API or /public
          <img
            src={input}
            alt={t('sourceAlt', { title })}
            className="aspect-square w-full rounded-lg border bg-white object-contain"
          />
        ) : (
          <div className="aspect-square w-full rounded-lg border bg-muted" />
        )}
      </CardContent>
    </Card>
  );
  const toolsBesideSheet = isInApp && isReviewingAngles;
  const anglesCard = !hasAngles ? null : (
    <Card className="gap-3 py-4">
      <CardHeader className="px-4">
        <CardTitle className="text-sm">{t('everyAngle')}</CardTitle>
        {anglesUrl && (
          <CardAction>
            <Button variant="ghost" size="icon-sm" asChild>
              <a
                href={anglesUrl}
                download
                aria-label={t('downloadAngles')}
                title={t('downloadAngles')}
              >
                <Download />
              </a>
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="space-y-4 px-4">
        {angles}
        {!toolsBesideSheet && angleTools}
      </CardContent>
    </Card>
  );
  const actionsCard = actions && (
    <Card>
      <CardContent className="space-y-3">{actions}</CardContent>
    </Card>
  );
  const metaList = (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
      {meta.map((row) => (
        <div key={row.label} className="contents">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="text-right">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
  const promptBlock = (
    <div className="space-y-1.5">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {t('prompt')}
      </p>
      <p className="rounded-lg border bg-muted/40 p-3 text-sm">
        {prompt || <span className="text-muted-foreground">{t('noPrompt')}</span>}
      </p>
    </div>
  );
  const badgeRow = badges && badges.length > 0 && (
    <div className="flex flex-wrap gap-1.5">
      {badges.map((badge) => (
        <Badge key={badge} variant="secondary">
          {badge}
        </Badge>
      ))}
    </div>
  );

  // Inside the app the render is a header and two columns: the result and what you can do to it,
  // and beside it what it is made of (photo, views, history, details). On a narrow screen the
  // columns stack, the result first.
  if (isInApp) {
    const recordCards = (
      <>
        {history && (
          <Card className="gap-3 py-4">
            <CardHeader className="px-4">
              <CardTitle className="text-sm">
                {t('tabs.history')}
                {historyCount > 0 && (
                  <span className="ms-1.5 font-normal text-muted-foreground tabular-nums">
                    {historyCount}
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4">{history}</CardContent>
          </Card>
        )}
        <Card className="gap-3 py-4">
          <CardHeader className="px-4">
            <CardTitle className="text-sm">{t('details')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-4">
            {metaList}
            {promptBlock}
          </CardContent>
        </Card>
      </>
    );
    return (
      <div className={cn('flex min-w-0 flex-col', isModal && 'min-h-0 flex-1')}>
        <header className="flex shrink-0 items-center gap-2 border-b px-4 py-2.5">
          {leading}
          <h1 className="min-w-0 truncate text-lg leading-tight font-semibold">{title}</h1>
          {badgeRow}
          <div className="ms-auto flex shrink-0 items-center gap-1">
            {toolbar}
            {trailing}
          </div>
        </header>
        <div className={cn(isModal && 'min-h-0 flex-1 overflow-y-auto')}>
          {isReviewingAngles ? (
            // The next step is on screen on arrival: beside the sheet, or right after it on a narrow
            // screen. One order in the page for both: sheet, action, sheet tools, the rest. On a wide
            // screen the first row is exactly as tall as the action, so the rest follows it closely.
            <div className="grid gap-5 p-4 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[minmax(min-content,0)_auto_auto_1fr]">
              <div className="min-w-0 space-y-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
                {activity}
                {anglesCard}
              </div>
              {actionsCard && (
                <div className="min-w-0 lg:col-start-2 lg:row-start-1">{actionsCard}</div>
              )}
              {angleTools && (
                <Card className="min-w-0 self-start py-4 lg:col-start-1 lg:row-start-3">
                  <CardContent className="space-y-4 px-4">{angleTools}</CardContent>
                </Card>
              )}
              <div
                className={cn(
                  'min-w-0 space-y-4 lg:col-start-2',
                  actionsCard ? 'lg:row-span-3 lg:row-start-2' : 'lg:row-span-4 lg:row-start-1',
                )}
              >
                {inputCard}
                {recordCards}
              </div>
            </div>
          ) : (
            <div className="grid gap-5 p-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
              <div className="min-w-0 space-y-5">
                {activity}
                {isViewerFirst && viewer}
                {actionsCard}
                {!isViewerFirst && viewer}
              </div>
              <div className="min-w-0 space-y-4">
                {inputCard}
                {anglesCard}
                {recordCards}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {activity}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/explore" className="hover:text-foreground">
          {t('gallery')}
        </Link>
        <ChevronRight className="size-4" />
        <span className="truncate text-foreground">{title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-6">
          {isViewerFirst && viewer}
          <div className="grid items-start gap-4 sm:grid-cols-[1fr_2fr]">
            {inputCard}
            {/* On a phone the finished views come before the photo they were drawn from. */}
            <div className={cn('min-w-0', isReviewingAngles && 'max-sm:order-first')}>
              {anglesCard}
            </div>
          </div>
          {!isViewerFirst && !isReviewingAngles && viewer}
        </div>

        <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <Card>
            <CardHeader className="gap-3">
              {badgeRow}
              <CardTitle className="text-xl leading-tight">{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {promptBlock}
              <Separator />
              {metaList}
              {actions && (
                <>
                  <Separator />
                  <div className="space-y-3">{actions}</div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export const DATE_FORMAT = { month: 'short', day: 'numeric', year: 'numeric' } as const;
