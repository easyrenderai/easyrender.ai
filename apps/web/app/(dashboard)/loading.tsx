import { getTranslations } from 'next-intl/server';
import { Card } from '@/components/ui/card';

// Shown inside the app shell while a page reads its data, so a click on the rail answers at once.
export default async function Loading() {
  const t = await getTranslations('AppState');
  return (
    <div className="space-y-6" aria-busy="true">
      <p role="status" className="sr-only">
        {t('loading')}
      </p>
      <div className="h-9 w-48 animate-pulse rounded-md bg-muted motion-reduce:animate-none" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Card
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of placeholders
            key={index}
            className="aspect-square animate-pulse motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}
