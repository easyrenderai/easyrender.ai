import { getTranslations } from 'next-intl/server';
import { PromptBar } from '@/components/prompt-bar';
import { HeroStack } from '@/components/studio/hero-stack';

// The top of the home: what the product does and the uploader, next to one object read five ways
// (photo, mesh, depth, normals, render) that turns and can be dragged. A photo chosen here starts
// the free preview at once, as on /try.
export async function HomeHero() {
  const t = await getTranslations('Home.motionHero');
  const hero = await getTranslations('Studio.hero');
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__copy">
        <h1 id="home-hero-title" className="home-hero__keyword">
          {hero('title')}
        </h1>
        <p className="home-hero__headline">{t('title')}</p>
        <p className="home-hero__lead">{t('description')}</p>
        <div id="try" className="home-hero__upload">
          <PromptBar
            source="home"
            className="rounded-2xl border border-dashed border-muted-foreground/40 bg-card p-5 sm:p-6 **:data-[slot=examples-label]:basis-full **:data-[slot=examples-label]:text-center"
          />
        </div>
      </div>
      <HeroStack />
    </section>
  );
}
