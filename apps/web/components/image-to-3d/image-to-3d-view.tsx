import { RENDER_CREDITS } from '@easyrender/harness';
import {
  ArrowRight,
  Box,
  Frame,
  Globe,
  type LucideIcon,
  Rotate3d,
  Smartphone,
  Sun,
  Wallpaper,
} from 'lucide-react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { BlogModel } from '@/components/blog/blog-model';
import { FaqSection } from '@/components/faq-section';
import { Section } from '@/components/landing';
import { PromptBar } from '@/components/prompt-bar';
import { SiteLink as Link } from '@/components/site-link';
import { StudioClosing } from '@/components/studio/proof';
import { StudioShell } from '@/components/studio/shell';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableRow } from '@/components/ui/table';
import type { Locale } from '@/i18n/config';
import { postsByGroups } from '@/lib/blog/posts';
import { MODEL_EXAMPLE } from '@/lib/marketing-examples';
import { formatCount, formatMoney } from '@/lib/price-format';
import { versionedPublicModel } from '@/lib/public-models';
import { isPublished, ROUTES } from '@/lib/seo/routes';
import { cn } from '@/lib/utils';

// One real result, start to finish: the photo, the angle sheet drawn from it and the model built
// from both (see public/showcase/README.md).
const TABLE = {
  src: versionedPublicModel('/blog/models/table.glb'),
  poster: { src: '/blog/models/table.webp', width: 960, height: 960 },
  orbit: '30deg 75deg auto',
};
const PHOTO_TIPS: readonly { key: 'whole' | 'angle' | 'light' | 'background'; icon: LucideIcon }[] =
  [
    { key: 'whole', icon: Frame },
    { key: 'angle', icon: Rotate3d },
    { key: 'light', icon: Sun },
    { key: 'background', icon: Wallpaper },
  ];
const FILES: readonly { key: 'glb' | 'usdz' | 'ar'; icon: LucideIcon }[] = [
  { key: 'glb', icon: Globe },
  { key: 'usdz', icon: Box },
  { key: 'ar', icon: Smartphone },
];
const FACTS = ['need', 'free', 'price', 'minimum', 'files', 'audience'] as const;
const FAQ_KEYS = ['free', 'one', 'what', 'blender', 'print', 'private'] as const;

/** What a finished model and the smallest credit pack cost, in the currency of the page's pricing key. */
async function pagePrices(locale: Locale) {
  const { currentPricing } = await import('@/lib/pricing');
  const { creditPrice, currency, payg } = await currentPricing();
  return {
    credits: formatCount(locale, RENDER_CREDITS),
    price: formatMoney(locale, RENDER_CREDITS * creditPrice, currency),
    pack: formatMoney(locale, payg.min * creditPrice, currency),
  };
}

export async function imageTo3dFaqItems(locale: Locale) {
  const [t, { credits, price }] = await Promise.all([
    getTranslations({ locale, namespace: 'ImageTo3d.faq.items' }),
    pagePrices(locale),
  ]);
  return FAQ_KEYS.map((key) => ({
    question: t(`${key}.q`),
    answer: t(`${key}.a`, { credits, price }),
  }));
}

const PHOTO = 'aspect-square w-full rounded-lg border object-cover';

/** The image-to-3D tool page: the uploader first, then what it does, on a page the edge can cache. */
export async function ImageTo3dView({ locale }: { locale: Locale }) {
  const [t, blog, items, prices] = await Promise.all([
    getTranslations({ locale, namespace: 'ImageTo3d' }),
    getTranslations({ locale, namespace: 'Blog.post' }),
    imageTo3dFaqItems(locale),
    pagePrices(locale),
  ]);
  const path = ROUTES.imageTo3d.paths[locale];
  const tools = (['viewer', 'converter'] as const).filter((key) => isPublished(key, locale));
  const [guide] = postsByGroups(locale, ['furniture-model-from-photo']);

  const steps = [
    {
      key: 'upload',
      media: (
        <Image
          src="/showcase/table.jpg"
          alt={t('steps.upload.alt')}
          width={1000}
          height={1000}
          sizes="(min-width: 768px) 360px, 100vw"
          className={PHOTO}
        />
      ),
    },
    {
      key: 'check',
      media: (
        <Image
          src="/showcase/table-angles.png"
          alt={t('steps.check.alt')}
          width={2048}
          height={2048}
          sizes="(min-width: 768px) 360px, 100vw"
          className={PHOTO}
        />
      ),
    },
    {
      key: 'build',
      media: <BlogModel {...TABLE} alt={t('steps.build.alt')} hint={blog('modelHint')} />,
    },
  ] as const;

  return (
    <StudioShell className="[&>section]:mx-auto [&>section]:max-w-6xl [&>section]:px-6 lg:[&>section]:px-10">
      <section id="upload" className="flex flex-col items-center gap-8 pt-10 sm:pt-20">
        <header className="space-y-4 text-center">
          <h1 className="text-balance text-4xl font-normal leading-none tracking-tight sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('hero.subtitle')}
          </p>
        </header>
        <PromptBar
          source="image_to_3d"
          className="max-w-2xl rounded-2xl border border-dashed border-muted-foreground/40 bg-card p-5 sm:p-8"
        />
      </section>

      <Section id="how-it-works" title={t('steps.title')}>
        <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map(({ key, media }, index) => (
            <li key={key} className="min-w-0 space-y-4">
              {media}
              <div className="space-y-1.5">
                <h3 className="flex items-baseline gap-2 text-lg font-medium">
                  <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                    {index + 1}
                  </span>
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(`steps.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="facts" title={t('facts.title')}>
        <Table className="text-base">
          <TableBody>
            {FACTS.map((key) => (
              <TableRow key={key} className="grid py-3 sm:table-row">
                <TableHead
                  scope="row"
                  className="h-auto whitespace-normal px-0 py-1 align-top text-muted-foreground sm:w-56 sm:py-4"
                >
                  {t(`facts.${key}.label`)}
                </TableHead>
                <TableCell className="whitespace-normal px-0 py-1 align-top sm:py-4 sm:pl-4">
                  {t(`facts.${key}.value`, prices)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section id="photo" title={t('photo.title')} description={t('photo.description')}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            <Image
              src={MODEL_EXAMPLE.photo}
              alt={t('photo.photoAlt')}
              width={720}
              height={720}
              sizes="(min-width: 1024px) 270px, 50vw"
              className={PHOTO}
            />
            <Image
              src="/blog/models/coffee-table.webp"
              alt={t('photo.modelAlt')}
              width={960}
              height={960}
              sizes="(min-width: 1024px) 270px, 50vw"
              className={cn(PHOTO, 'bg-muted')}
            />
          </div>
          <div className="space-y-6">
            <ul className="space-y-5">
              {PHOTO_TIPS.map(({ key, icon: Icon }) => (
                <li key={key} className="flex gap-4">
                  <Icon
                    className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="font-medium">{t(`photo.tips.${key}.title`)}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t(`photo.tips.${key}.body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            {guide && (
              <Link className="link" href={guide.path}>
                {guide.title} <ArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </Section>

      <Section id="files" title={t('files.title')} description={t('files.description')}>
        <ul className="grid gap-4 md:grid-cols-3">
          {FILES.map(({ key, icon: Icon }) => (
            <li key={key} className="space-y-3 rounded-xl border bg-card p-5">
              <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
              <h3 className="text-lg font-medium">{t(`files.${key}.title`)}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(`files.${key}.body`)}
              </p>
            </li>
          ))}
        </ul>
        {tools.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {tools.map((key) => (
              <Button key={key} variant="outline" asChild>
                <Link href={ROUTES[key].paths[locale]}>{t(`files.${key}`)}</Link>
              </Button>
            ))}
          </div>
        )}
      </Section>

      <Section id="price" title={t('price.title')}>
        <div className="flex flex-col gap-6 rounded-xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-2">
            <p className="text-4xl font-medium tracking-tight tabular-nums">{prices.price}</p>
            <p className="text-sm font-medium">{t('price.unit', { credits: prices.credits })}</p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {t('price.body', { pack: prices.pack })}
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href={ROUTES.pricing.paths[locale]}>{t('price.link')}</Link>
          </Button>
        </div>
      </Section>

      <FaqSection title={t('faq.title')} items={items} />
      <StudioClosing title={t('closing.title')} label={t('closing.cta')} href={`${path}#upload`} />
    </StudioShell>
  );
}
