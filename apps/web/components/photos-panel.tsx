'use client';

import { ImagePlus, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormatter, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useActivationError } from '@/lib/activation-errors';

// The render's Photos tab: nine product images from the photo this render was made from. The button
// carries what it spends, read on the server from the price list, and the finished set is a tile in
// the Library, so a click sends the person there to watch it draw.
export function PhotosPanel({
  renderId,
  credits,
  balance,
}: {
  renderId: string;
  credits: number;
  balance: number;
}) {
  const t = useTranslations('ProductViews');
  const localizedError = useActivationError();
  const format = useFormatter();
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function create() {
    setIsBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/renders/${renderId}/product-views`, { method: 'POST' });
      if (response.ok) {
        router.push('/library');
        return;
      }
      setError(localizedError(await response.json().catch(() => ({})), t('errors.create')));
    } catch {
      setError(t('errors.create'));
    }
    setIsBusy(false);
  }

  return (
    <Card className="gap-4 py-4">
      <CardHeader className="px-4">
        <CardTitle className="text-sm">{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-4">
        {balance >= credits ? (
          <Button className="w-full" onClick={create} disabled={isBusy}>
            {isBusy ? <Loader2 className="animate-spin" /> : <ImagePlus />}
            {t('create', { credits: format.number(credits) })}
          </Button>
        ) : (
          <Button className="w-full" asChild>
            <Link href={`/credits?next=/r/${renderId}`}>{t('buyCredits')}</Link>
          </Button>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
