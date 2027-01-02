'use client';

import { Download, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { TryLink } from '@/components/try-link';
import { Button } from '@/components/ui/button';
import { MAC_DOWNLOAD_URL } from '@/lib/mac-app';
import { TRY_HREF } from '@/lib/site-navigation';
import { useIsMac } from '@/lib/use-is-mac';

type Copy = Record<'download' | 'needs' | 'openPhoto' | 'openFailed' | 'notMac' | 'tryWeb', string>;

/** The preview the visitor came from (`?photo=<render id>`). The page itself is the same for all. */
const usePhotoId = () =>
  useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get('photo'),
    () => null,
  );

/** Download on a Mac, and the web build as the way on from any other device. */
export function MacActions({ copy }: { copy: Copy }) {
  const isMac = useIsMac();
  const photoId = usePhotoId();
  const [isOpening, setIsOpening] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  async function openPhoto(id: string) {
    setIsOpening(true);
    setHasFailed(false);
    try {
      const response = await fetch(`/api/renders/${encodeURIComponent(id)}/app-link`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('app-link');
      const { url } = (await response.json()) as { url: string };
      window.location.assign(url);
    } catch {
      setHasFailed(true);
    } finally {
      setIsOpening(false);
    }
  }

  if (isMac === false) {
    return (
      <div className="space-y-4">
        <Button size="lg" asChild>
          <TryLink href={TRY_HREF} placement="mac">
            {copy.tryWeb}
          </TryLink>
        </Button>
        <p className="text-sm text-muted-foreground">{copy.notMac}</p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button size="lg" asChild>
          <a href={MAC_DOWNLOAD_URL}>
            <Download />
            {copy.download}
          </a>
        </Button>
        {photoId && (
          <Button
            size="lg"
            variant="outline"
            disabled={isOpening}
            onClick={() => openPhoto(photoId)}
          >
            {isOpening ? <Loader2 className="animate-spin" /> : <ImageIcon />}
            {copy.openPhoto}
          </Button>
        )}
      </div>
      {hasFailed && (
        <p role="alert" className="text-sm text-destructive">
          {copy.openFailed}
        </p>
      )}
      <p className="max-w-md text-sm text-muted-foreground text-pretty">{copy.needs}</p>
    </div>
  );
}
