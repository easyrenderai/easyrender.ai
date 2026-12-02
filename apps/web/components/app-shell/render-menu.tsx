'use client';

import {
  Archive,
  ArchiveRestore,
  ExternalLink,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ComponentType, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { RenderActions } from './renders-panel';
import { displayName, type ShellRender } from './types';

// The same entries in the "..." menu and the right-click menu: both are shadcn menus with the
// same item and separator parts, so one list feeds both.
type MenuKit = {
  Item: ComponentType<{
    children: ReactNode;
    variant?: 'default' | 'destructive';
    onSelect?: () => void;
  }>;
  Separator: ComponentType;
};

const DROPDOWN: MenuKit = { Item: DropdownMenuItem, Separator: DropdownMenuSeparator };
const CONTEXT: MenuKit = { Item: ContextMenuItem, Separator: ContextMenuSeparator };

function MenuEntries({
  kit: { Item, Separator },
  render,
  isArchived,
  isBusy,
  actions,
}: {
  kit: MenuKit;
  render: ShellRender;
  isArchived: boolean;
  isBusy: boolean;
  actions: RenderActions;
}) {
  const t = useTranslations('AppShell.panel.actions');
  return (
    <>
      <Item onSelect={() => window.open(`/r/${render.id}`, '_blank', 'noopener')}>
        <ExternalLink />
        {t('openNewTab')}
      </Item>
      <Separator />
      <Item onSelect={() => actions.onRename(render)}>
        <Pencil />
        {t('rename')}
      </Item>
      {isBusy ? null : (
        <Item onSelect={() => actions.onArchive(render, !isArchived)}>
          {isArchived ? <ArchiveRestore /> : <Archive />}
          {isArchived ? t('unarchive') : t('archive')}
        </Item>
      )}
      {isBusy ? null : (
        <>
          <Separator />
          <Item variant="destructive" onSelect={() => actions.onDelete(render)}>
            <Trash2 />
            {t('delete')}
          </Item>
        </>
      )}
    </>
  );
}

// A render row with its "..." button (shown on hover, focus, or while open) and a right-click
// menu. A render still being drawn can be renamed or opened but not archived or deleted.
export function RenderMenu({
  render,
  isArchived,
  isBusy,
  actions,
  children,
}: {
  render: ShellRender;
  isArchived: boolean;
  isBusy: boolean;
  actions: RenderActions;
  children: ReactNode;
}) {
  const t = useTranslations('AppShell.panel.actions');
  const entries = { render, isArchived, isBusy, actions };
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="group/row relative">
          {children}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={t('more', { name: displayName(render) || t('untitled') })}
                className={cn(
                  'absolute top-1/2 right-0 -translate-y-1/2 bg-accent opacity-0 transition-opacity duration-150',
                  'group-hover/row:opacity-100 group-focus-within/row:opacity-100 data-[state=open]:opacity-100 pointer-coarse:opacity-100',
                )}
              >
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <MenuEntries kit={DROPDOWN} {...entries} />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <MenuEntries kit={CONTEXT} {...entries} />
      </ContextMenuContent>
    </ContextMenu>
  );
}
