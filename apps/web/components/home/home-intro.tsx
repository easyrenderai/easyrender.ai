import { RENDER_CREDITS } from '@easyrender/harness';
import { ArrowRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { SiteLink as Link } from '@/components/site-link';
import { TryLink } from '@/components/try-link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/price-format';
import { TRY_HREF } from '@/lib/site-navigation';

/**
 * The opening copy of the home, server rendered so it is in the HTML a crawler reads and an
 * assistant quotes: what Easy Render is and what it is for, then what is free, the price of a
 * Standard model in the currency of the page, and the files. What it can model is in the FAQ.
 */
export async function HomeIntro() {
  const { currentPricing } = await import('@/lib/pricing');
  const [t, locale, { creditPrice, currency }] = await Promise.all([
    getTranslations('Home.intro'),
    getLocale(),
    currentPricing(),
  ]);
  const price = formatMoney(locale, RENDER_CREDITS * creditPrice, currency);
  return (
    <section className="sec sec--center" id="what-it-does" aria-labelledby="what-it-does-title">
      <div className="sec__column space-y-5">
        <Badge variant="outline">{t('eyebrow')}</Badge>
        <h2 id="what-it-does-title" className="text-2xl font-semibold tracking-tight text-balance">
          {t('title')}
        </h2>
        <p className="text-lg leading-relaxed text-pretty">{t('body')}</p>
        <p className="leading-relaxed text-muted-foreground text-pretty">{t('facts', { price })}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button size="lg" asChild>
            <TryLink href={TRY_HREF} placement="intro">
              {t('primaryCta')}
              <ArrowRight />
            </TryLink>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/explore">{t('secondaryCta')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
