import type { RenderView } from '@easyrender/core';
import { Check, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { useElapsed } from '@/lib/elapsed';
import { cn } from '@/lib/utils';

/**
 * Stage markers describe server state only: no fabricated percentage or inferred completion. The
 * one clock is the time since the running step started, measured from the server's start time.
 */
export function RenderJourneyStatus({
  status,
  hasPreview,
  isCorrecting = false,
  isPaidSheet = false,
  isStarting = false,
  isPhotoOnly = false,
  isLocked = false,
  hasConnectionError = false,
  stageStartedAt,
  failureText,
  action,
}: {
  status: RenderView['status'];
  hasPreview: boolean;
  isCorrecting?: boolean;
  isPaidSheet?: boolean;
  // The model is paid for and the server is about to start it.
  isStarting?: boolean;
  isPhotoOnly?: boolean;
  // The views are drawn, and the visitor needs an account to see them.
  isLocked?: boolean;
  hasConnectionError?: boolean;
  // When the running step started (RenderView.stageStartedAt).
  stageStartedAt?: string;
  // Why a failed render failed, and whether credits came back. It takes the place of the body.
  failureText?: string;
  // The one thing to do now. It sits right under the message, so it shows without scrolling.
  action?: ReactNode;
}) {
  const t = useTranslations('Render.journey');
  const isRunning = status === 'drafting' || status === 'rendering' || isStarting;
  const elapsed = useElapsed(isRunning ? stageStartedAt : null);
  const stage =
    status === 'drafting' && isCorrecting
      ? 'correcting'
      : status === 'drafting' && isPaidSheet
        ? 'paidSheet'
        : isStarting
          ? 'starting'
          : status === 'preview_ready' && isPhotoOnly
            ? 'photoOnly'
            : status === 'preview_ready' && isLocked
              ? 'locked'
              : status;
  const body = stage === 'failed' ? failureText : t(`${stage}Body`);
  const current = status === 'ready' || status === 'rendering' || isStarting ? 2 : 1;
  return (
    <section className="space-y-3" aria-label={t(`${stage}Title`)}>
      <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {(['photo', 'angles', 'model'] as const).map((key, index) => {
          const isDone =
            index === 0 ||
            (index === 1 && hasPreview && status !== 'drafting' && !isLocked) ||
            (index === 2 && status === 'ready');
          return (
            <li
              key={key}
              aria-current={index === current && status !== 'failed' ? 'step' : undefined}
              className={cn(
                'flex items-center gap-2',
                !isDone && index !== current && 'text-muted-foreground',
              )}
            >
              <span
                className={cn(
                  'grid size-4 shrink-0 place-items-center rounded-full border font-mono text-xs leading-none',
                  isDone ? 'border-foreground bg-foreground text-background' : 'border-border',
                  !isDone && index === current && 'border-foreground',
                )}
                aria-hidden
              >
                {isDone ? <Check className="size-3" /> : index + 1}
              </span>
              {t(key)}
            </li>
          );
        })}
      </ol>
      {/* A finished model needs no banner: the step row says it, and the viewer is the news. */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'flex items-start gap-3 rounded-xl bg-muted/40 p-4',
          status === 'ready' && !hasConnectionError && 'sr-only',
        )}
      >
        {isRunning && (
          <Loader2
            className="mt-0.5 size-4 shrink-0 animate-spin motion-reduce:animate-none"
            aria-hidden
          />
        )}
        <div>
          <h2 className="text-base font-medium">{t(`${stage}Title`)}</h2>
          {body && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>}
          {elapsed && (
            <p className="mt-2 font-mono text-xs text-muted-foreground tabular-nums">
              {t('elapsed', { time: elapsed })}
            </p>
          )}
          {hasConnectionError && (
            <p className="mt-2 text-sm text-muted-foreground">{t('connection')}</p>
          )}
        </div>
      </div>
      {action}
    </section>
  );
}
