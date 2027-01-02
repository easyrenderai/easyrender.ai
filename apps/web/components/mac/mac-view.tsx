import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { BlogModel } from '@/components/blog/blog-model';
import { MacActions } from '@/components/mac/mac-actions';
import type { Locale } from '@/i18n/config';
import { versionedPublicModel } from '@/lib/public-models';

// Built by the Mac app from the photo beside it (see public/showcase/README.md).
const MODEL = {
  src: versionedPublicModel('/showcase/bedside-table-mac.glb'),
  poster: { src: '/showcase/bedside-table-mac.webp', width: 960, height: 960 },
  orbit: '35deg 72deg auto',
};

/** The download page of the Mac app: one photo, the model the app built from it, one button. */
export async function MacView({ locale }: { locale: Locale }) {
  const [t, blog] = await Promise.all([
    getTranslations({ locale, namespace: 'Mac' }),
    getTranslations({ locale, namespace: 'Blog.post' }),
  ]);
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-24">
      <header className="space-y-6">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {t('title')}
        </h1>
        <p className="max-w-md text-lg text-muted-foreground text-pretty">{t('description')}</p>
        <MacActions
          copy={{
            download: t('download'),
            needs: t('needs'),
            openPhoto: t('openPhoto'),
            openFailed: t('openFailed'),
            notMac: t('notMac'),
            tryWeb: t('tryWeb'),
          }}
        />
      </header>
      <div className="grid grid-cols-4 items-end gap-3">
        <figure className="space-y-2">
          <Image
            src="/showcase/bedside-table.jpg"
            alt={t('photoAlt')}
            width={720}
            height={720}
            sizes="(min-width: 768px) 140px, 25vw"
            className="aspect-square w-full rounded-lg border object-cover"
          />
          <figcaption className="text-xs text-muted-foreground">{t('photo')}</figcaption>
        </figure>
        <figure className="col-span-3 space-y-2">
          <BlogModel {...MODEL} alt={t('modelAlt')} hint={blog('modelHint')} />
          <figcaption className="text-xs text-muted-foreground">{t('model')}</figcaption>
        </figure>
      </div>
    </section>
  );
}
