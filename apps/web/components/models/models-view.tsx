import { BUILD_MODEL, RENDER_CREDITS } from '@easyrender/harness';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { TopicGuides } from '@/components/blog/topic-guides';
import { QualityEvidence } from '@/components/quality-evidence';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Locale } from '@/i18n/config';
import { postsByGroups } from '@/lib/blog/posts';
import { formatCount, formatMoney } from '@/lib/price-format';
import { currentPricing } from '@/lib/pricing';
import { ROUTES } from '@/lib/seo/routes';
import { cn } from '@/lib/utils';

// Steps are named by what they do, never by engine or vendor (Vincent, 2026-12-02): the models
// change as better ones ship. The build settings still come from the harness.
/** The models page of one language: the two steps, their settings and what each costs. */
export async function ModelsView({ locale }: { locale: Locale }) {
  const t = await getTranslations('Models');
  const quality = await getTranslations('LandingIntent');
  const blog = await getTranslations({ locale, namespace: 'Blog' });
  const qualityCopy = {
    title: quality('qualityTitle'),
    body: quality('qualityBody'),
    upload: quality('upload'),
    sample: quality('sample'),
    evals: quality('evals'),
  };
  const { creditPrice, currency } = await currentPricing();
  const rows = [
    { key: 'sheet', credits: 0 },
    { key: 'build', credits: RENDER_CREDITS },
    { key: 'total', credits: RENDER_CREDITS, isTotal: true },
  ] as const;

  const steps = [
    {
      key: 'sheet',
      settings: [t('sheet.settings.output'), t('sheet.settings.prompt')],
    },
    {
      key: 'build',
      settings: [
        t('build.settings.texture', { texture: BUILD_MODEL.input.texture_size }),
        t('build.settings.simplify', { simplify: BUILD_MODEL.input.mesh_simplify }),
        t('build.settings.seed'),
      ],
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <Badge variant="outline">{t('eyebrow')}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t('title')}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground text-pretty">{t('description')}</p>
        <p className="text-sm text-muted-foreground">{t('provider')}</p>
      </header>
      <QualityEvidence locale={locale} copy={qualityCopy} showEvals />

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {steps.map((step, index) => (
          <Card key={step.key}>
            <CardHeader>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {t('stepLabel', { number: index + 1 })}
              </p>
              <CardTitle className="text-xl">{t(`${step.key}.title`)}</CardTitle>
              <CardDescription className="text-pretty">{t(`${step.key}.role`)}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">{t('settingsTitle')}</p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {step.settings.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-12 space-y-4" aria-labelledby="models-pricing">
        <h2 id="models-pricing" className="text-2xl font-semibold tracking-tight">
          {t('pricing.title')}
        </h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('pricing.step')}</TableHead>
              <TableHead className="text-right">{t('pricing.credits')}</TableHead>
              <TableHead className="text-right">{t('pricing.price')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key}>
                <TableCell className={cn('whitespace-normal', 'isTotal' in row && 'font-medium')}>
                  {t(`pricing.${row.key}`)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCount(locale, row.credits)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatMoney(locale, row.credits * creditPrice, currency)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-sm text-muted-foreground text-pretty">
          {t('pricing.note', { unit: formatMoney(locale, creditPrice, currency) })}
        </p>
      </section>

      <TopicGuides
        posts={postsByGroups(locale, [
          'best-ai-3d-model-generators',
          'how-to-make-a-3d-model-from-photos',
          'low-poly-vs-high-poly',
        ])}
        title={blog('topicGuides.title')}
        headingId="models-guides"
        className="mt-12 space-y-6"
      />

      <section className="mt-12 space-y-2" aria-labelledby="models-change">
        <h2 id="models-change" className="text-2xl font-semibold tracking-tight">
          {t('change.title')}
        </h2>
        <p className="max-w-2xl text-muted-foreground text-pretty">{t('change.body')}</p>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href={ROUTES.evals.paths[locale]}>
            {t('cta')}
            <ArrowRight />
          </Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href={ROUTES.home.paths[locale]}>{t('home')}</Link>
        </Button>
      </div>
    </div>
  );
}
