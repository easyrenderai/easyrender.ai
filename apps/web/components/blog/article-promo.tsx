import { ArrowRight } from 'lucide-react';
import { PromoVideo } from '@/components/blog/promo-video';
import { SiteLink } from '@/components/site-link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TRY_HREF } from '@/lib/site-navigation';

export type PromoCopy = {
  title: string;
  solution: string;
  visual: string;
  play: string;
  pause: string;
  button: string;
  disclosure: string;
};

/** Photo limitation → a model revealed in a room → one action. Copy stays readable in every frame and locale. */
export function ArticlePromo({
  copy,
  href,
  position = 'sidebar',
}: {
  copy: PromoCopy;
  href?: string;
  position?: 'mobile' | 'sidebar';
}) {
  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-none" data-article-promo="">
      <p className="px-4 py-4 text-xl leading-tight font-semibold tracking-tight text-balance">
        {copy.title}
      </p>
      <PromoVideo label={copy.visual} play={copy.play} pause={copy.pause} />
      <div className="space-y-3 p-4">
        <p className="text-sm leading-snug font-medium">{copy.solution}</p>
        <Button
          asChild
          variant="outline"
          className="h-auto min-h-9 w-full whitespace-normal text-center"
        >
          <SiteLink href={href ?? TRY_HREF} data-cta="article-sidebar" data-article-cta={position}>
            {copy.button}
            <ArrowRight className="shrink-0" aria-hidden />
          </SiteLink>
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">{copy.disclosure}</p>
      </div>
    </Card>
  );
}
