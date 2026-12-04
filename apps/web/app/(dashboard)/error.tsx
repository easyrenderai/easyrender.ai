'use client';

import { TriangleAlert } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

// A page of the signed-in app whose data could not be read. Nothing was spent by reading it, so
// the page only names the failure and offers the retry.
export default function AppError({ retry }: { retry: () => void }) {
  const t = useTranslations('AppState');
  return (
    <Alert variant="destructive" className="mx-auto max-w-xl">
      <TriangleAlert />
      <AlertTitle className="line-clamp-none">{t('loadError')}</AlertTitle>
      <AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={() => retry()}>
          {t('retry')}
        </Button>
      </AlertDescription>
    </Alert>
  );
}
