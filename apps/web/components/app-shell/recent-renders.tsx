import { Box, ChevronRight, Plug } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { StatusDot } from './status-dot';
import { displayName, isKnownStatus, type ShellRender } from './types';

// Under the uploader on Overview: the latest renders (an agent's too, so someone who came from MCP
// sees what it made without opening the Library) and the one way to connect an agent.
export function RecentRenders({ renders }: { renders: ShellRender[] }) {
  const t = useTranslations('AppHome');
  const shell = useTranslations('AppShell');
  return (
    <div className="w-full max-w-xl space-y-3">
      {renders.length > 0 && (
        <section aria-labelledby="recent-renders" className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 id="recent-renders" className="text-sm font-medium">
              {t('recent')}
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/library">
                {t('viewAll')}
                <ChevronRight />
              </Link>
            </Button>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {renders.map((render) => {
              const hasPreview = render.status !== 'drafting' && render.status !== 'failed';
              return (
                <li key={render.id} className="min-w-0">
                  <Link
                    href={`/r/${render.id}`}
                    className="group block space-y-1.5 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <span className="grid aspect-square place-items-center overflow-hidden rounded-lg border bg-muted text-muted-foreground transition-colors duration-150 group-hover:border-foreground/40 motion-reduce:transition-none">
                      {hasPreview ? (
                        // biome-ignore lint/performance/noImgElement: private, auth-gated preview route
                        <img
                          src={`/api/renders/${render.id}/preview?w=512`}
                          alt=""
                          className="size-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <Box className="size-5" />
                      )}
                    </span>
                    <span className="block truncate text-xs font-medium">
                      {displayName(render) || shell('untitled')}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <StatusDot status={render.status} className="size-1.5" />
                      <span className="truncate">
                        {isKnownStatus(render.status)
                          ? shell(`status.${render.status}`)
                          : render.status}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <div className="flex justify-center">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/connectors">
            <Plug />
            {t('connectAgent')}
          </Link>
        </Button>
      </div>
    </div>
  );
}
