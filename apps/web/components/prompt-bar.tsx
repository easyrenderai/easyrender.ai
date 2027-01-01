'use client';

import type { UploadSource } from '@easyrender/core/upload-pages';
import { Box, ImageOff, ImagePlus, Loader2, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { SiteLink as Link } from '@/components/site-link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useActivationError } from '@/lib/activation-errors';
import {
  attribution,
  attributionHeaders,
  captureBrowser,
  observeRender,
} from '@/lib/analytics/browser';
import { TRY_EXAMPLES } from '@/lib/marketing-examples';
import { prepare } from '@/lib/prepare-image';
import { captureUploadFailed, uploadFailureReason } from '@/lib/upload-failure';
import { cn } from '@/lib/utils';

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export { prepare };

type PhotoRequest = { body: BodyInit; headers?: Record<string, string> };

/**
 * The upload of the home, the try page and the image-to-3D page (`source`, sent with its events): one
 * button. Choosing, dropping or pasting a photo starts the free preview at once, and the result
 * page asks for an account before it shows the sheet. A photo
 * handed over by address (`imageUrl`, from the Chrome extension) is shown first and starts only on
 * a click, so a link from another site can never start a preview by itself.
 */
export function PromptBar({
  imageUrl = null,
  source = 'try',
  className,
}: {
  imageUrl?: string | null;
  source?: UploadSource;
  className?: string;
}) {
  const t = useTranslations('PromptBar');
  const localizedError = useActivationError();
  const showcase = useTranslations('Showcase');
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const isSubmitting = useRef(false);
  const [busy, setBusy] = useState<'file' | 'url' | null>(null);
  const isBusy = busy !== null;
  const [error, setError] = useState<string | null>(null);
  const [isSharedPhotoBroken, setSharedPhotoBroken] = useState(false);

  // One request at a time: the photo is either a file chosen here or an address handed to /try.
  async function submit(origin: 'file' | 'url', request: () => Promise<PhotoRequest | null>) {
    if (isSubmitting.current) return;
    isSubmitting.current = true;
    setBusy(origin);
    setError(null);
    captureBrowser('photo_selected', { source, photo_origin: origin });
    let isLeaving = false;
    try {
      const init = await request();
      if (!init) {
        setError(t('errors.unreadable'));
        captureUploadFailed(source, origin, 'unreadable');
      } else {
        const response = await fetch('/api/renders', {
          method: 'POST',
          body: init.body,
          headers: {
            ...attributionHeaders(),
            ...init.headers,
            'idempotency-key': crypto.randomUUID(),
          },
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || typeof data.id !== 'string') {
          setError(localizedError(data, t(origin === 'url' ? 'errors.remote' : 'errors.upload')));
          captureUploadFailed(source, origin, uploadFailureReason(data));
        } else {
          observeRender(data);
          captureBrowser('render_preview_created', {
            source,
            has_prompt: false,
            photo_origin: origin,
          });
          // The status and the sheet are on the render's page. A visitor without an account sees
          // the sheet blurred there, with the sign-up that unlocks it.
          isLeaving = true;
          router.push(`/r/${data.id}`);
        }
      }
    } catch {
      setError(t(origin === 'url' ? 'errors.remote' : 'errors.upload'));
      captureUploadFailed(source, origin, 'network');
    }
    if (input.current) input.current.value = '';
    if (isLeaving) return;
    isSubmitting.current = false;
    setBusy(null);
  }

  function start(file: File | null | undefined) {
    if (!file || isSubmitting.current) return;
    if (!TYPES.includes(file.type)) {
      setError(t('errors.type'));
      captureUploadFailed(source, 'file', 'file_type');
      return;
    }
    return submit('file', async () => {
      const photo = await prepare(file).catch(() => null);
      if (!photo) return null;
      const body = new FormData();
      body.append('attribution', JSON.stringify(attribution()));
      body.append('image', photo, 'source.jpg');
      body.append('prompt', '');
      body.append('isPublic', 'false');
      return { body };
    });
  }

  // The server fetches the address itself (public HTTPS only, same size and type limits), so the
  // photo never passes through this page and no other site can read it back.
  function startFromUrl(url: string) {
    return submit('url', async () => ({
      body: JSON.stringify({
        image_url: url,
        prompt: '',
        isPublic: false,
        attribution: attribution(),
      }),
      headers: { 'content-type': 'application/json' },
    }));
  }

  return (
    <fieldset
      aria-label={t('startPreview')}
      className={cn('m-0 w-full min-w-0 space-y-4 border-0 p-0', className)}
      aria-busy={isBusy}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        void start(event.dataTransfer.files[0]);
      }}
      onPaste={(event) => {
        const pasted = Array.from(event.clipboardData.files).find((item) =>
          item.type.startsWith('image/'),
        );
        if (pasted) {
          event.preventDefault();
          void start(pasted);
        }
      }}
    >
      <Input
        ref={input}
        type="file"
        accept={TYPES.join(',')}
        className="hidden"
        tabIndex={-1}
        aria-hidden
        disabled={isBusy}
        onChange={(event) => void start(event.target.files?.[0])}
      />
      {imageUrl && (
        <>
          <figure className="m-0 space-y-2">
            <div className="grid aspect-video w-full place-items-center overflow-hidden rounded-xl border bg-muted">
              {isSharedPhotoBroken ? (
                <ImageOff className="size-8 text-muted-foreground" />
              ) : (
                // biome-ignore lint/performance/noImgElement: a photo on another site, as the shopper picked it
                <img
                  src={imageUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="size-full object-contain"
                  onError={() => setSharedPhotoBroken(true)}
                />
              )}
            </div>
            <figcaption className="truncate text-center text-xs text-muted-foreground">
              {t('photoFrom', { host: new URL(imageUrl).hostname })}
            </figcaption>
          </figure>
          <Button
            type="button"
            size="lg"
            className="h-12 w-full text-base"
            disabled={isBusy}
            onClick={() => void startFromUrl(imageUrl)}
          >
            {busy === 'url' ? <Loader2 className="animate-spin" /> : <Box />}
            <span>{busy === 'url' ? t('uploadingReal') : t('generate')}</span>
          </Button>
        </>
      )}
      <Button
        type="button"
        size="lg"
        variant={imageUrl ? 'outline' : 'default'}
        className="h-12 w-full text-base"
        disabled={isBusy}
        onClick={() => input.current?.click()}
      >
        {busy === 'file' ? <Loader2 className="animate-spin" /> : <ImagePlus />}
        {/* A span, not a bare text node: browser translation replaces text nodes, and React then
            fails to insert the swapped icon before one that is gone (insertBefore NotFoundError). */}
        <span>
          {busy === 'file' ? t('uploadingReal') : t(imageUrl ? 'replacePhoto' : 'startPreview')}
        </span>
      </Button>
      <p className="text-center text-xs leading-relaxed text-muted-foreground">{t('tryNote')}</p>
      {isBusy && (
        <p role="status" className="text-center text-sm text-muted-foreground">
          {t('uploadingHint')}
        </p>
      )}
      {error && (
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle className="line-clamp-none">{t('errors.title')}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
        <span data-slot="examples-label" className="text-muted-foreground">
          {t('seeExample')}
        </span>
        {TRY_EXAMPLES.map((example) => (
          <Button key={example.id} variant="outline" size="sm" asChild>
            <Link href={`/r/${example.id}`}>
              <Image
                src={example.photo}
                alt=""
                width={20}
                height={20}
                sizes="20px"
                className="size-5 rounded-full object-cover"
              />
              {showcase(`items.${example.slug}.title`)}
            </Link>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}
