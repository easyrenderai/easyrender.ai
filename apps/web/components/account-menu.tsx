'use client';

import { ChevronDown, Coins, LogOut, Plus, UserRound } from 'lucide-react';
import Link from 'next/link';
import type { KeyboardEvent, ReactNode } from 'react';
import { MenuTrigger, useMenu } from '@/components/menu-trigger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Labels are already translated. The menu stays a client component for open and close, and the
// header does not pull the Header catalogue into the browser bundle.
export type AccountMenuCopy = {
  /** Full pluralized balance, for example "120 credits". Null when the read failed. */
  balanceLabel: string | null;
  /** Locale-formatted number only, for the marketing pill. Null when the read failed. */
  balanceNumber: string | null;
  accountLabel: string;
  /** Static credits link used when the balance itself could not be read. */
  creditsLinkLabel: string;
  /** Buy action in the app menu, where the account page is already in the left drawer. */
  buyCreditsLabel: string;
  menuLabel: string;
  /** Last line of the menu: a plain link to /logout. */
  signOutLabel: string;
};

export type AccountMenuPlacement = 'marketing' | 'app';

function MenuLink({
  href,
  label,
  onChoose,
  children,
}: {
  href: string;
  label: string;
  onChoose: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      role="menuitem"
      href={href}
      tabIndex={-1}
      aria-label={label}
      className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm whitespace-nowrap outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      onClick={onChoose}
    >
      {children}
    </Link>
  );
}

// The signed-in account control and a menu whose first line is the balance, linking to Credits.
// The next line buys more in the app and opens the account page in the marketing header. The
// marketing header also shows the balance on the button as a pill (hidden below sm, where the phone
// menu carries it; the number alone below md). The app top bar shows the balance as its own pill
// next to the language switch (CreditsPill, Vincent, 2026-12-04), so the app menu drops its balance
// line while that pill is there. A failed balance read leaves the pill out and keeps the Credits
// link in the menu, with no error.
export function AccountMenu({
  copy,
  placement,
}: {
  copy: AccountMenuCopy;
  placement: AccountMenuPlacement;
}) {
  const menu = useMenu();
  const { isOpen, setIsOpen, rootRef, listRef, listId, items, focusItem, close } = menu;
  const hasPill =
    placement === 'marketing' && copy.balanceLabel !== null && copy.balanceNumber !== null;
  const creditsLabel = copy.balanceLabel ?? copy.creditsLinkLabel;
  // In the app the balance pill links to Credits, so the menu line would only repeat it.
  const hasCreditsLine = placement === 'marketing' || copy.balanceLabel === null;

  const onButtonKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      const focus = event.key === 'ArrowUp' ? -1 : 0;
      requestAnimationFrame(() => focusItem(focus));
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      close(true);
    }
  };
  const onListKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items().indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'ArrowDown') focusItem(index + 1);
    else if (event.key === 'ArrowUp') focusItem(index - 1);
    else if (event.key === 'Home') focusItem(0);
    else if (event.key === 'End') focusItem(-1);
    else if (event.key === 'Escape') close(true);
    else if (event.key === 'Tab') {
      setIsOpen(false);
      return;
    } else return;
    event.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      data-slot="account-menu"
      data-placement={placement}
      className={cn('relative', placement === 'marketing' && 'max-sm:hidden')}
    >
      <MenuTrigger
        menu={menu}
        aria-label={hasPill ? `${copy.accountLabel}, ${copy.balanceLabel}` : copy.accountLabel}
        className="gap-1.5 px-2 has-[>svg]:px-2"
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={onButtonKey}
      >
        <UserRound aria-hidden />
        {hasPill ? (
          <Badge
            variant="secondary"
            aria-hidden
            className="rounded-full px-1.5 font-mono font-medium text-secondary-foreground tabular-nums"
          >
            <span className="inline-flex items-center gap-1 md:hidden">
              <Coins aria-hidden className="size-3" />
              {copy.balanceNumber}
            </span>
            <span className="hidden md:inline">{copy.balanceLabel}</span>
          </Badge>
        ) : null}
        <ChevronDown
          aria-hidden
          className={cn('size-3 opacity-70', placement === 'app' && 'max-sm:hidden')}
        />
      </MenuTrigger>
      <div
        ref={listRef}
        id={listId}
        role="menu"
        aria-label={copy.menuLabel}
        className={cn(
          'absolute top-full right-0 z-50 mt-1 min-w-44 rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
          isOpen ? 'block' : 'hidden',
        )}
        onKeyDown={onListKey}
      >
        {hasCreditsLine && (
          <MenuLink href="/credits" label={creditsLabel} onChoose={() => setIsOpen(false)}>
            <Coins aria-hidden className="size-4" />
            <span className="font-mono tabular-nums">{creditsLabel}</span>
          </MenuLink>
        )}
        {placement === 'app' ? (
          // Pay-as-you-go is the quickest way to add credits. The account page is one click away in
          // the left drawer, so the app menu spends its second line on buying.
          <MenuLink
            href="/credits#payg"
            label={copy.buyCreditsLabel}
            onChoose={() => setIsOpen(false)}
          >
            <Plus aria-hidden className="size-4" />
            {copy.buyCreditsLabel}
          </MenuLink>
        ) : (
          <MenuLink href="/account" label={copy.accountLabel} onChoose={() => setIsOpen(false)}>
            <UserRound aria-hidden className="size-4" />
            {copy.accountLabel}
          </MenuLink>
        )}
        {/* A plain anchor, not a Link: /logout is a route handler that clears the session cookie, so
            the router must never prefetch it or fetch it client side. */}
        <a
          role="menuitem"
          href="/logout"
          tabIndex={-1}
          aria-label={copy.signOutLabel}
          className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm whitespace-nowrap outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <LogOut aria-hidden className="size-4" />
          {copy.signOutLabel}
        </a>
      </div>
    </div>
  );
}

// The phone header menu (below sm) carries the balance, because the account pill is not in that row.
export function AccountCreditsLink({ label, className }: { label: string; className?: string }) {
  return (
    <Button
      variant="ghost"
      className={cn('justify-start', className)}
      data-slot="header-credits"
      asChild
    >
      <Link href="/credits" aria-label={label}>
        <Coins aria-hidden />
        <span className="font-mono tabular-nums">{label}</span>
      </Link>
    </Button>
  );
}
