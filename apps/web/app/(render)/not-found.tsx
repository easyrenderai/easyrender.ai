import { getLocale, getTranslations } from 'next-intl/server';
import { SiteLink as Link } from '@/components/site-link';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/config';
import { ROUTES } from '@/lib/seo/routes';

// A render that does not exist, or that this viewer may not open (/r/{id}). The layout around it
// already draws the frame, the marketing header and footer for a visitor and the app shell for a
// signed-in person, and carries the translations. Without this file the root 404 answered, and it
// brings its own header and footer, so the page showed two of each.
export default async function RenderNotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: 'NotFound' });
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{t('title')}</h1>
      <p className="text-muted-foreground">{t('description')}</p>
      <Button asChild>
        <Link href={ROUTES.home.paths[locale]}>{t('home')}</Link>
      </Button>
    </div>
  );
}
