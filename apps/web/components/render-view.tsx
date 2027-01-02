'use client';

import type {
  confirmedPurchase,
  FirstModelOffer,
  RenderEditView,
  RenderView as View,
} from '@easyrender/core';
import type { BuildQuality, PricingVariant, topupPricing } from '@easyrender/harness/pricing';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  Box,
  CircleCheck,
  Globe,
  Grid3x3,
  Laptop,
  Loader2,
  Lock,
  Maximize2,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { AngleSheet } from '@/components/angle-sheet';
import { BuildCheckout } from '@/components/build-checkout';
import { BuildQualityPicker } from '@/components/build-quality-picker';
import { ModelFeedback } from '@/components/model-feedback';
import { ModelView } from '@/components/model-view';
import { PurchaseConversion } from '@/components/purchase-conversion';
import { RenderActionsMenu } from '@/components/render-actions-menu';
import { DATE_FORMAT, RenderDetail } from '@/components/render-detail';
import { RenderHistory } from '@/components/render-history';
import { RenderJourneyStatus } from '@/components/render-journey-status';
import { SavePreviewDialog } from '@/components/save-preview-dialog';
import { SheetTileEditor } from '@/components/sheet-tile-editor';
import { SiteLink } from '@/components/site-link';
import { TrialBuildAction } from '@/components/trial-build-action';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { UpscaleAction } from '@/components/upscale/upscale-action';
import { latestUpscale, useUpscales } from '@/components/upscale/use-upscales';
import { useActivationError } from '@/lib/activation-errors';
import {
  attribution,
  attributionHeaders,
  captureBrowser,
  captureBuildStarted,
  observeGate,
  observeRender,
} from '@/lib/analytics/browser';
import { captureBuildBlocked, captureGateDialog, captureTryCta } from '@/lib/analytics/funnel';
import { localizedAuthPath } from '@/lib/app-locale';
import { newRenderHref } from '@/lib/new-render-href';
import { startRenderPolling } from '@/lib/render-polling';
import { renderTitle } from '@/lib/render-title';
import { isPublished, ROUTES } from '@/lib/seo/routes';
import { correctionNote, SHEET_ISSUES, type SheetIssue } from '@/lib/sheet-correction';
import { useIsMac } from '@/lib/use-is-mac';

const RUNNING = new Set(['drafting', 'rendering']);
// Mirrors MAX_NOTE_LENGTH in the harness, which a client component cannot import (it pulls in sharp).
const NOTE_MAX_LENGTH = 500;

type Confirmation = NonNullable<Awaited<ReturnType<typeof confirmedPurchase>>>;

export function RenderView({
  layout = 'page',
  initial,
  edits,
  now,
  signedIn,
  balance,
  owner,
  canExport = false,
  initialQuality = 'low',
  photosCredits,
  packs = null,
  checkout = null,
  hasFeedback = false,
}: {
  /** In the dialog over the Library or on the render's own page: the same layout, different chrome. */
  layout?: 'page' | 'modal';
  initial: View;
  hasFeedback?: boolean;
  // The owner's history of this render, read on the server. A new step refreshes it.
  edits: RenderEditView[];
  now: number;
  signedIn: boolean;
  balance: number;
  owner: boolean;
  /** The deployment can convert models to OBJ, FBX and BLEND. */
  canExport?: boolean;
  /** The quality picked in the prompt bar, shown selected on the build button. */
  initialQuality?: BuildQuality;
  /** What a set of product photos costs, from the price list. The Photos tab needs it. */
  photosCredits?: number;
  /** What the build button needs to sell the missing credits in place. Without it, it links to Credits. */
  packs?: { variant: PricingVariant; rate: ReturnType<typeof topupPricing> } | null;
  /** The owner's return from buying those packs: the result is read from the database on the server. */
  checkout?: {
    status: 'success' | 'canceled';
    sessionId: string | null;
    confirmed: Confirmation | null;
    /** The payment was for this model: the server starts it. */
    isForModel: boolean;
    /** That start is still on its way. */
    isStartingModel: boolean;
  } | null;
}) {
  const t = useTranslations('Render');
  const locale = useLocale();
  const localizedError = useActivationError();
  const trialText = useTranslations('FirstModel');
  const format = useFormatter();
  const router = useRouter();
  const isMac = useIsMac();
  const [render, setRender] = useState(initial);
  // The server can start a paid model between two polls, and a refresh then brings the news first.
  if (
    checkout?.isForModel &&
    render.status === 'preview_ready' &&
    ['rendering', 'ready', 'failed'].includes(initial.status)
  ) {
    setRender(initial);
  }
  const [hasConnectionError, setHasConnectionError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [quality, setQuality] = useState<BuildQuality>(initialQuality);
  const [saving, setSaving] = useState(false);
  const [redrawError, setRedrawError] = useState<string | null>(null);
  const [note, setNote] = useState(initial.sheetNote ?? '');
  const [issues, setIssues] = useState<SheetIssue[]>([]);
  const [isConfirmingCorrection, setIsConfirmingCorrection] = useState(false);
  const [isSavePanelOpen, setIsSavePanelOpen] = useState(false);
  // Asking to build without the credits is counted once per visit to the page.
  const hasReportedBlocked = useRef(false);
  const correction = correctionNote(
    issues.map((issue) => t(`correction.instructions.${issue}`)),
    note,
  );
  const isCorrectionValid = correction.length > 0 && correction.length <= NOTE_MAX_LENGTH;
  // Signed-in people start a new render in the app, visitors on the try page.
  const newHref = newRenderHref(signedIn);
  const isCorrecting = render.status === 'drafting' && render.hasSheet;
  // The model is paid for and the server is about to start it: the page waits for that start, and
  // offers nothing that would sell it again or change the sheet it is built from.
  const isAwaitingBuild = Boolean(checkout?.isStartingModel) && render.status === 'preview_ready';
  const isPurchaseConfirmed = Boolean(checkout?.confirmed);
  // Tiles of the sheet being drawn again keep the page polling, like a render in flight.
  const isDrawingTiles = render.sheetTilesDrawing.length > 0;
  const isPaidSheet = render.status === 'drafting' && !render.hasSheet && render.credits > 0;
  const statusLabel = t(
    isCorrecting
      ? 'status.correcting'
      : isPaidSheet
        ? 'status.paidSheet'
        : `status.${render.status}`,
  );
  // Signing up or buying credits comes back to this page with the chosen quality still selected.
  const returnPath = `/r/${render.id}${quality === 'low' ? '' : `?quality=${quality}`}`;
  const next = encodeURIComponent(returnPath);
  const signinHref = `${localizedAuthPath(locale, '/sign-in')}?next=${next}`;
  // The first-model offer is created once when the preview is ready. The POST is not repeated on
  // reconnect or on a later mount of the same page.
  const trial = useQuery({
    queryKey: ['trial', initial.id],
    enabled: owner && render.status === 'preview_ready' && !isAwaitingBuild,
    gcTime: 0,
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnReconnect: false,
    queryFn: async ({ signal }) => {
      const response = await fetch(`/api/renders/${render.id}/trial`, { method: 'POST', signal });
      if (!response.ok) throw new Error('Offer unavailable');
      return (await response.json()) as FirstModelOffer | null;
    },
  });
  const trialOffer = trial.isSuccess && !trial.isFetching ? trial.data : undefined;
  const hasTrialError = trial.isError && !trial.isFetching;
  const upscales = useUpscales({ renderId: initial.id }, owner && signedIn && render.canUpscale);

  // use-effect-audit: ignore polls the render through the abortable poller in lib/render-polling, which has its own tests
  useEffect(() => {
    if (!RUNNING.has(render.status) && !isDrawingTiles && !isAwaitingBuild) return;
    return startRenderPolling(
      render.id,
      (updated) => {
        setRender(updated);
        // While a paid model is starting, refresh once it has started (the balance moved) or, with
        // the credits already in, to ask the server whether there is still a start to wait for.
        const shouldRefresh = isAwaitingBuild
          ? updated.status !== 'preview_ready' || isPurchaseConfirmed
          : !RUNNING.has(updated.status) && updated.sheetTilesDrawing.length === 0;
        if (shouldRefresh) router.refresh();
      },
      setHasConnectionError,
    );
  }, [render.id, render.status, isDrawingTiles, isAwaitingBuild, isPurchaseConfirmed, router]);

  // A visitor without an account sees their sheet only after signing up: until then the server
  // sends a blurred, downscaled image, and this card asks for the account.
  const isGated = !signedIn && owner && render.status === 'preview_ready' && render.hasPreview;

  // use-effect-audit: ignore reports the render state to analytics, an external system
  useEffect(() => {
    if (owner) observeRender(render);
    if (isGated) observeGate(render.id);
  }, [render, owner, isGated]);

  // Saving and building a locked preview both need an account: either opens the sign-up panel.
  function openSavePanel(trigger: 'save' | 'build') {
    setIsSavePanelOpen(true);
    captureGateDialog(render.id, trigger);
  }

  async function build(isUsingFreeModel = false) {
    setStarting(true);
    setError(null);
    try {
      const response = await fetch(`/api/renders/${render.id}/render`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(
          isUsingFreeModel
            ? { useFreeModel: true, maxCredits: 0 }
            : { maxCredits: owed, ...(quality === 'low' ? {} : { quality }) },
        ),
      });
      const data = await response.json();
      if (response.ok) {
        setRender(data);
        router.refresh();
        captureBuildStarted(render.id, isUsingFreeModel ? 0 : owed);
      } else {
        setError(
          localizedError(
            data,
            t(data.code === 'upstream' ? 'errors.buildStartRefunded' : 'errors.start'),
          ),
        );
        if (isUsingFreeModel && ['trial_unavailable', 'trial_verify_email'].includes(data.code)) {
          void trial.refetch();
        }
      }
    } catch {
      setError(t('errors.start'));
    } finally {
      setStarting(false);
    }
  }

  // A failed render starts again from the photo it was made from, as a new render, like the
  // Library's Retry. The new page opens once the preview is on its way.
  async function retry() {
    setIsRetrying(true);
    setError(null);
    try {
      const source = await fetch(`${base}/source`);
      if (!source.ok) throw new Error('source');
      const body = new FormData();
      body.append('attribution', JSON.stringify(attribution()));
      body.append('image', await source.blob(), 'source.jpg');
      if (render.name) body.append('name', render.name);
      if (render.prompt) body.append('prompt', render.prompt);
      const response = await fetch('/api/renders', {
        method: 'POST',
        body,
        headers: attributionHeaders(),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(localizedError(data, t('errors.retryPhoto')));
        return;
      }
      captureBrowser('render_preview_created', {
        source: 'render_retry',
        has_prompt: Boolean(render.prompt),
      });
      // From the dialog the new render takes its place, so Back still returns to the Library.
      if (layout === 'modal') router.replace(`/library/${data.id}`);
      else router.push(`/r/${data.id}`);
    } catch {
      setError(t('errors.retryPhoto'));
    } finally {
      setIsRetrying(false);
    }
  }

  // A Medium or High model rebuilt in Standard, free: the credit difference comes back once.
  async function rebuild() {
    setStarting(true);
    setError(null);
    try {
      const response = await fetch(`/api/renders/${render.id}/rebuild`, { method: 'POST' });
      const data = await response.json();
      if (response.ok) {
        setRender(data);
        router.refresh();
        captureBrowser('render_rebuild_standard', {
          source: 'render_detail',
          credits_returned: render.rebuildRefundCredits,
        });
      } else {
        setError(localizedError(data, t('errors.rebuild')));
      }
    } catch {
      setError(t('errors.rebuild'));
    } finally {
      setStarting(false);
    }
  }

  async function makeSheet() {
    setStarting(true);
    setError(null);
    const response = await fetch(`/api/renders/${render.id}/sheet`, { method: 'POST' }).catch(
      () => null,
    );
    const data = (await response?.json().catch(() => null)) ?? {};
    if (response?.ok) {
      setRender(data);
      router.refresh();
      captureBrowser('render_sheet_generation_started', {
        source: 'render_detail',
        credits: render.sheetCredits,
      });
    } else {
      setError(
        localizedError(
          data,
          t(data.code === 'upstream' ? 'errors.sheetStartRefunded' : 'errors.sheet'),
        ),
      );
      if (data.code === 'upstream') router.refresh();
    }
    setStarting(false);
  }

  async function redrawSheet() {
    if (!isCorrectionValid || starting) return;
    setStarting(true);
    setRedrawError(null);
    const response = await fetch(`/api/renders/${render.id}/sheet/redraw`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ note: correction }),
    }).catch(() => null);
    const data = (await response?.json().catch(() => null)) ?? {};
    if (response?.ok) {
      setIsConfirmingCorrection(false);
      setRender(data);
      router.refresh();
      captureBrowser('render_sheet_redraw_started', {
        source: 'render_detail',
        credits: render.sheetCredits,
      });
    } else {
      setRedrawError(
        localizedError(
          data,
          t(data.code === 'upstream' ? 'errors.redrawStartRefunded' : 'errors.redraw'),
        ),
      );
      if (data.code === 'upstream') router.refresh();
    }
    setStarting(false);
  }

  async function setPublic(isPublic: boolean) {
    setSaving(true);
    const response = await fetch(`/api/renders/${render.id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ isPublic }),
    });
    if (response.ok) {
      setRender(await response.json());
      captureBrowser('render_visibility_changed', { is_public: isPublic });
    }
    setSaving(false);
  }

  // An angle sheet bought earlier already counts toward the price.
  const owed = Math.max(0, render.qualityCredits[quality] - render.credits);
  const base = `/api/renders/${render.id}`;
  const title = renderTitle(render) || t('untitled');

  // Why it failed, then whether credits came back. The sheet guards already say they were refunded.
  const failureText =
    render.status === 'failed'
      ? [
          render.failureReason === 'repeated_views'
            ? t('repeatedViewsFailure')
            : render.failureReason === 'inconsistent_structure'
              ? t('inconsistentStructureFailure')
              : render.failureReason === 'safety_refusal'
                ? t('safetyRefusalFailure')
                : t(
                    render.failedStep === 'preview'
                      ? 'errors.previewFailed'
                      : render.failedStep === 'model'
                        ? 'errors.modelFailed'
                        : 'errors.generationFailed',
                  ),
          render.refundedCredits && !render.failureReason
            ? t('errors.creditsReturned', { credits: render.refundedCredits })
            : '',
        ]
          .filter(Boolean)
          .join(' ')
      : undefined;

  const viewer =
    render.status === 'ready' ? (
      <ModelView
        src={`${base}/model?view=1&v=${render.modelVersion}`}
        name={render.id}
        downloadUrl={owner ? `${base}/model?download=1` : null}
        exportsUrl={owner && signedIn && canExport ? `${base}/exports` : null}
        editableRenderId={owner ? render.id : undefined}
        nextStepsHref={owner ? newHref : undefined}
        photos={
          owner && signedIn && photosCredits !== undefined
            ? { credits: photosCredits, balance }
            : undefined
        }
        feedback={
          owner && signedIn && !hasFeedback ? (
            <ModelFeedback key={render.id} renderId={render.id} />
          ) : undefined
        }
      />
    ) : owner && (RUNNING.has(render.status) || render.status === 'failed') ? null : (
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl border bg-muted/40 p-6 text-center text-muted-foreground sm:aspect-[4/3]">
        {render.status === 'failed' ? (
          <p className="text-sm">{failureText}</p>
        ) : RUNNING.has(render.status) ? (
          <>
            <Loader2 className="size-6 animate-spin" />
            <p className="text-sm">
              {render.status === 'drafting' ? t('drafting') : t('rendering')}
            </p>
          </>
        ) : (
          <>
            <Box className="size-8" />
            <p className="max-w-sm text-sm">
              {t(render.hasSheet ? 'previewReady' : 'noAngleSheet')}
            </p>
          </>
        )}
      </div>
    );

  // A model built on the owner's computer never had an angle sheet or a preview to review.
  const isFromStudio = render.source === 'studio';
  const isFixable =
    owner && signedIn && render.status === 'preview_ready' && render.hasSheet && !isAwaitingBuild;
  const sheet = render.hasPreview ? (
    <div className="relative">
      <AngleSheet
        src={`${base}/preview?w=1536&v=${render.modelVersion}${signedIn ? '&u=1' : ''}`}
        isEager={render.status !== 'ready'}
      />
      {isDrawingTiles && (
        <Badge variant="secondary" className="absolute top-2 left-2 gap-1.5 px-2.5 py-1">
          <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" />
          {t('tiles.drawingCount', { count: render.sheetTilesDrawing.length })}
        </Badge>
      )}
      {isGated && (
        <div className="absolute inset-0 grid place-items-center rounded-lg bg-black/30">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 text-sm">
            <Lock className="size-3.5" />
            {t('gate.locked')}
          </Badge>
        </div>
      )}
    </div>
  ) : (
    <div className="flex aspect-square w-full items-center justify-center rounded-lg border bg-muted/40 text-muted-foreground">
      {render.status === 'failed' ? (
        <span className="text-sm">{t('noPreview')}</span>
      ) : (
        <Loader2 className="size-5 animate-spin" />
      )}
    </div>
  );

  const isRefunded = owner && Boolean(render.refundedCorrectionCredits);
  const isReviewable =
    owner && render.status === 'preview_ready' && render.hasSheet && !isAwaitingBuild;
  const isUpscalable = owner && signedIn && render.canUpscale;
  const angleTools = (isFixable || isRefunded || isReviewable || isUpscalable) && (
    <>
      {isFixable && (
        <SheetTileEditor
          render={render}
          balance={balance}
          src={`${base}/preview?w=1536&v=${render.modelVersion}&u=1`}
          buyHref={`/credits?next=${next}`}
          onChange={(updated) => {
            setRender(updated);
            router.refresh();
          }}
        />
      )}
      {isRefunded && (
        <Alert variant="destructive">
          <AlertDescription>
            {t('correction.refunded', { credits: render.refundedCorrectionCredits ?? 0 })}
          </AlertDescription>
        </Alert>
      )}
      {isReviewable && (
        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer">{t('review.title')}</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {(['shape', 'parts', 'openings', 'material'] as const).map((key) => (
              <li key={key}>{t(`review.${key}`)}</li>
            ))}
          </ul>
        </details>
      )}
      {isUpscalable && (
        <div className="space-y-2">
          <UpscaleAction
            row={latestUpscale(upscales.rows, (row) => row.kind === 'sheet')}
            credits={render.upscaleCredits}
            balance={balance}
            isBusy={upscales.busyKey === 'sheet'}
            buyHref={`/credits?next=${next}`}
            onStart={() =>
              upscales.start({ kind: 'sheet', renderId: render.id }, 'sheet', t('errors.upscale'))
            }
          />
          {upscales.error && (
            <Alert variant="destructive">
              <AlertDescription>{upscales.error}</AlertDescription>
            </Alert>
          )}
        </div>
      )}
      {isFixable && (
        <details className="text-sm">
          <summary className="cursor-pointer font-medium">{t('fixSheetLabel')}</summary>
          <div className="mt-4 space-y-2">
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">{t('correction.title')}</legend>
              <p className="text-xs text-muted-foreground">{t('correction.multiple')}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {SHEET_ISSUES.map((issue) => (
                  <Label key={issue} className="min-h-11 cursor-pointer gap-2">
                    <Checkbox
                      checked={issues.includes(issue)}
                      disabled={starting}
                      onCheckedChange={(checked) =>
                        setIssues((current) =>
                          checked === true
                            ? [...current.filter((key) => key !== issue), issue]
                            : current.filter((key) => key !== issue),
                        )
                      }
                    />
                    {t(`correction.labels.${issue}`)}
                  </Label>
                ))}
              </div>
            </fieldset>
            <Label htmlFor="sheet-note">{t('correction.note')}</Label>
            <Textarea
              id="sheet-note"
              value={note}
              maxLength={NOTE_MAX_LENGTH}
              rows={3}
              placeholder={t('fixSheetPlaceholder')}
              onChange={(event) => setNote(event.target.value)}
            />
            <p className="text-xs text-muted-foreground">{t('fixSheetHint')}</p>
            {correction.length > NOTE_MAX_LENGTH && (
              <p role="alert" className="text-sm text-destructive">
                {t('correction.tooLong', { max: NOTE_MAX_LENGTH })}
              </p>
            )}
            {balance < render.sheetCredits ? (
              <Button variant="outline" className="w-full" asChild>
                <Link href={`/credits?next=${next}`}>{t('buyToRedraw')}</Link>
              </Button>
            ) : (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsConfirmingCorrection(true)}
                disabled={starting || !isCorrectionValid}
              >
                {starting ? <Loader2 className="animate-spin" /> : <RefreshCw />}
                {t('correction.review')}
              </Button>
            )}
            <Dialog open={isConfirmingCorrection} onOpenChange={setIsConfirmingCorrection}>
              <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{t('correction.confirmTitle')}</DialogTitle>
                  <DialogDescription>
                    {t('correction.confirmBody', { credits: render.sheetCredits })}
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm break-words whitespace-pre-wrap">{correction}</p>
                {redrawError && (
                  <p role="alert" className="text-sm text-destructive">
                    {redrawError}
                  </p>
                )}
                <DialogFooter>
                  <Button
                    variant="outline"
                    disabled={starting}
                    onClick={() => setIsConfirmingCorrection(false)}
                  >
                    {t('correction.back')}
                  </Button>
                  <Button disabled={starting || !isCorrectionValid} onClick={redrawSheet}>
                    {starting && <Loader2 className="animate-spin" />}
                    {t('redrawSheet', { credits: render.sheetCredits })}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            {redrawError && (
              <Alert variant="destructive">
                <AlertDescription>{redrawError}</AlertDescription>
              </Alert>
            )}
          </div>
        </details>
      )}
    </>
  );

  // The free way to build, under the paid one: the page offers the app and hands it this photo.
  const macBuild = isMac && owner && isPublished('mac', locale) && (
    <Button variant="outline" className="h-auto min-h-11 w-full whitespace-normal" asChild>
      <Link href={`${ROUTES.mac.paths[locale]}?photo=${encodeURIComponent(render.id)}`}>
        <Laptop />
        {t('buildOnMac')}
      </Link>
    </Button>
  );

  const buildAction = (
    <>
      <BuildQualityPicker
        id="build-quality"
        value={quality}
        onChange={setQuality}
        credits={render.qualityCredits}
        isDisabled={starting}
      />
      {(!signedIn || balance >= owed) && (
        <p className="text-sm text-muted-foreground">
          {t('journey.buildCost', { credits: format.number(owed) })}
        </p>
      )}
      {!signedIn ? (
        <Button
          size="lg"
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={() => openSavePanel('build')}
        >
          <Box />
          {t('render3d', { credits: format.number(owed) })}
        </Button>
      ) : balance < owed ? (
        packs ? (
          <BuildCheckout
            renderId={render.id}
            quality={quality}
            creditsPerModel={render.qualityCredits[quality]}
            owed={owed}
            balance={balance}
            packs={packs}
            onBlocked={() => {
              if (hasReportedBlocked.current) return;
              hasReportedBlocked.current = true;
              captureBuildBlocked(render.id, owed, balance);
            }}
          />
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {t('journey.creditBalance', {
                balance: format.number(balance),
                credits: format.number(owed),
              })}
            </p>
            <Button size="lg" className="h-auto min-h-11 w-full whitespace-normal" asChild>
              <Link
                href={`/credits?next=${next}`}
                onClick={() => captureBuildBlocked(render.id, owed, balance)}
              >
                {t('buyToRender')}
              </Link>
            </Button>
          </>
        )
      ) : (
        <Button
          size="lg"
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={() => build()}
          disabled={starting}
        >
          {starting ? <Loader2 className="animate-spin" /> : <Box />}
          {t('render3d', { credits: format.number(owed) })}
        </Button>
      )}
      {macBuild}
    </>
  );

  // A finished preview that nobody has claimed: seeing it is the primary action, at the top of the
  // page with the status. Building opens the same panel, since an account is needed either way.
  const gateLabel = t(render.hasSheet ? 'gate.see' : 'gate.save');
  const saveAction = (
    <Button
      size="lg"
      className="h-auto min-h-11 w-full whitespace-normal sm:w-auto"
      onClick={() => openSavePanel('save')}
    >
      {!render.hasSheet && <Save />}
      {gateLabel}
    </Button>
  );
  const gate = (
    <>
      <Button
        variant="outline"
        className="h-auto min-h-11 w-full whitespace-normal"
        onClick={() => openSavePanel('build')}
      >
        <Box />
        {t('render3d', { credits: format.number(owed) })}
      </Button>
      {macBuild}
    </>
  );

  const galleryToggle =
    signedIn && owner && !isGated && render.status !== 'failed' ? (
      <div className="flex items-center gap-2">
        <Label htmlFor="public" className="text-muted-foreground max-sm:sr-only">
          {t('showInGallery')}
        </Label>
        <Switch
          id="public"
          checked={render.isPublic}
          disabled={saving}
          onCheckedChange={setPublic}
          aria-describedby="public-hint"
        />
        <span id="public-hint" className="sr-only">
          {t('finishedOnly')}
        </span>
      </div>
    ) : undefined;

  // The model this payment started on the server, once its history says what it cost.
  const paidBuild =
    checkout?.isForModel && (render.status === 'rendering' || render.status === 'ready')
      ? edits.find((edit) => edit.kind === 'build')
      : undefined;
  const startedBuild = paidBuild ? { renderId: render.id, credits: paidBuild.credits } : undefined;

  // The header's ends. The dialog has the expand and close icons. The page has a way back to the
  // Library before the title. The owner can rename or delete from either.
  const isModal = layout === 'modal';
  const menu =
    signedIn && owner ? (
      <RenderActionsMenu
        renderId={render.id}
        name={renderTitle(render)}
        isBusy={RUNNING.has(render.status)}
        onRenamed={(name) => setRender((current) => ({ ...current, name: name || null }))}
        onDeleted={() => {
          router.replace('/library');
          router.refresh();
        }}
      />
    ) : null;
  const leading =
    !isModal && signedIn && owner ? (
      <Button variant="ghost" size="icon-sm" className="-ms-1" asChild>
        <Link href="/library" aria-label={t('backToLibrary')} title={t('backToLibrary')}>
          <ArrowLeft />
        </Link>
      </Button>
    ) : undefined;
  const trailing = (
    <>
      {menu}
      {isModal && (
        <>
          <Button variant="ghost" size="icon-sm" asChild>
            <Link href={`/r/${render.id}`} aria-label={t('openFullPage')} title={t('openFullPage')}>
              <Maximize2 />
            </Link>
          </Button>
          <DialogClose asChild>
            <Button variant="ghost" size="icon-sm" aria-label={t('close')} title={t('close')}>
              <X />
            </Button>
          </DialogClose>
        </>
      )}
    </>
  );

  // How the purchase went, above the render's own status: the model it paid for may already be
  // building, when there is no action left to show it beside. While that model is still starting,
  // the status itself says so.
  const purchaseNotice =
    checkout && (checkout.status === 'canceled' || (checkout.sessionId && !isAwaitingBuild)) ? (
      <Alert>
        {checkout.confirmed ? <CircleCheck /> : null}
        <AlertDescription>
          {checkout.status === 'canceled'
            ? t('purchase.canceled')
            : checkout.confirmed
              ? t('purchase.confirmed', {
                  credits: format.number(checkout.confirmed.issued_credits),
                })
              : t('purchase.pending')}
        </AlertDescription>
      </Alert>
    ) : null;

  // The owner's action card is only drawn when something in it shows: a finished model with nothing
  // to rebuild has no actions left, and an empty card would be a stray box.
  const hasActions =
    isGated ||
    !owner ||
    (render.status === 'preview_ready' && !isAwaitingBuild) ||
    render.status === 'failed' ||
    (render.status === 'ready' && render.buildQuality !== 'low') ||
    Boolean(error);
  const actions = isGated ? (
    gate
  ) : owner ? (
    <>
      {render.status === 'preview_ready' &&
        !isAwaitingBuild &&
        (hasTrialError ? (
          <div className="space-y-2">
            <p role="alert" className="text-sm text-muted-foreground">
              {trialText('loadError')}
            </p>
            <Button variant="outline" className="w-full" onClick={() => void trial.refetch()}>
              {trialText('retry')}
            </Button>
            <details className="space-y-3 text-sm">
              <summary className="cursor-pointer">{trialText('continuePaid')}</summary>
              {buildAction}
            </details>
          </div>
        ) : (
          <TrialBuildAction
            offer={trialOffer}
            isBusy={starting}
            next={next}
            onBuild={() => build(true)}
            onRefresh={() => void trial.refetch()}
            fallback={buildAction}
          />
        ))}
      {render.status === 'preview_ready' &&
        signedIn &&
        !isAwaitingBuild &&
        !render.hasSheet &&
        balance >= render.sheetCredits && (
          <Button variant="outline" className="w-full" onClick={makeSheet} disabled={starting}>
            {starting ? <Loader2 className="animate-spin" /> : <Grid3x3 />}
            {t('generateSheet', { credits: render.sheetCredits })}
          </Button>
        )}
      {render.status === 'ready' && render.buildQuality !== 'low' && (
        <div className="space-y-2">
          <Button variant="outline" className="w-full" onClick={rebuild} disabled={starting}>
            {starting ? <Loader2 className="animate-spin" /> : <RefreshCw />}
            {t('rebuildStandard', { credits: render.rebuildRefundCredits })}
          </Button>
          <p className="text-xs text-muted-foreground">{t('rebuildStandardHint')}</p>
        </div>
      )}
      {render.status === 'failed' && (
        <>
          <Button className="w-full" onClick={retry} disabled={isRetrying}>
            {isRetrying ? <Loader2 className="animate-spin" /> : <RotateCcw />}
            {isRetrying ? t('retrying') : t('retry')}
          </Button>
          <Button variant="outline" className="w-full" asChild>
            <SiteLink href={newHref}>{t('tryAnother')}</SiteLink>
          </Button>
        </>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </>
  ) : (
    <Button className="w-full" asChild>
      <SiteLink href={newHref} onClick={signedIn ? undefined : () => captureTryCta('render_page')}>
        <Sparkles />
        {t('makeYourOwn')}
      </SiteLink>
    </Button>
  );

  return (
    <>
      {owner && checkout?.sessionId && (
        <PurchaseConversion
          key={checkout.sessionId}
          sessionId={checkout.sessionId}
          initial={checkout.confirmed}
          startedBuild={startedBuild}
        />
      )}
      <RenderDetail
        isInApp={signedIn}
        isModal={isModal}
        leading={leading}
        trailing={trailing}
        // The angles stay in the middle until the model replaces them, so a build shows what it is made from.
        isReviewingAngles={
          render.status === 'preview_ready' || (owner && render.status === 'rendering')
        }
        activity={
          owner && !isFromStudio ? (
            <>
              {purchaseNotice}
              <RenderJourneyStatus
                status={render.status}
                hasPreview={render.hasPreview}
                isCorrecting={isCorrecting}
                isPaidSheet={isPaidSheet}
                isStarting={isAwaitingBuild}
                isPhotoOnly={render.status === 'preview_ready' && !render.hasSheet}
                isLocked={isGated}
                action={isGated ? saveAction : undefined}
                hasConnectionError={hasConnectionError}
                stageStartedAt={render.stageStartedAt}
                failureText={failureText}
              />
            </>
          ) : undefined
        }
        title={title}
        prompt={render.prompt}
        badges={[statusLabel]}
        viewer={viewer}
        isViewerFirst={render.status === 'ready'}
        input={`${base}/source`}
        angles={sheet}
        angleTools={angleTools}
        hasAngles={render.status !== 'failed' && !isFromStudio}
        anglesUrl={
          render.hasPreview && !isGated ? `${base}/preview?v=${render.modelVersion}` : null
        }
        meta={[
          {
            label: t('meta.status'),
            value: (
              <span className="inline-flex items-center gap-1.5">
                {RUNNING.has(render.status) && <Loader2 className="size-3.5 animate-spin" />}
                {statusLabel}
              </span>
            ),
          },
          ...(render.status === 'ready' ? [{ label: t('meta.formats'), value: 'GLB · USDZ' }] : []),
          ...(owner
            ? [{ label: t('meta.creditsUsed'), value: format.number(render.credits) }]
            : []),
          {
            label: t('meta.visibility'),
            value: (
              <span className="inline-flex items-center gap-1.5">
                {render.isPublic ? <Globe className="size-3.5" /> : <Lock className="size-3.5" />}
                {render.isPublic ? t('public') : t('private')}
              </span>
            ),
          },
          {
            label: t('meta.created'),
            value: format.dateTime(new Date(render.createdAt), DATE_FORMAT),
          },
        ]}
        actions={hasActions ? actions : undefined}
        toolbar={galleryToggle}
        history={signedIn && owner ? <RenderHistory edits={edits} now={now} /> : undefined}
        historyCount={edits.length}
      />
      {!signedIn && (
        <SavePreviewDialog
          title={gateLabel}
          isOpen={isSavePanelOpen}
          onOpenChange={setIsSavePanelOpen}
          next={returnPath}
          project={`/r/${render.id}`}
          signInHref={signinHref}
        />
      )}
    </>
  );
}
