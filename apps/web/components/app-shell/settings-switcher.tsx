'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { SETTINGS_NAV } from './nav';

// The settings list for phones, where the drawers are hidden: one segmented row instead of a
// stack of tiles, so the page starts at the top of the screen. The desktop drawer keeps its list.
export function SettingsSwitcher({ className }: { className?: string }) {
  const t = useTranslations('AppShell');
  const nav = useTranslations('DashboardNav');
  const pathname = usePathname();
  return (
    <nav
      aria-label={t('settings.title')}
      className={cn('grid grid-cols-3 gap-1 rounded-lg bg-muted p-1', className)}
    >
      {SETTINGS_NAV.map((item) => {
        const isCurrent = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isCurrent ? 'page' : undefined}
            className={cn(
              'flex min-h-10 min-w-0 items-center justify-center rounded-md px-2 text-sm font-medium text-muted-foreground outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50',
              isCurrent && 'bg-background text-foreground shadow-sm',
            )}
          >
            <span className="truncate">{nav(item.key)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
