import { getTranslations } from 'next-intl/server';
import { Card } from '@/components/ui/card';

export default async function LoadingCustomers() {
  const t = await getTranslations('AdminCustomers');
  return (
    <div className="space-y-4" aria-busy="true">
      <p role="status">{t('loading')}</p>
      <Card className="h-80 animate-pulse motion-reduce:animate-none" />
    </div>
  );
}
