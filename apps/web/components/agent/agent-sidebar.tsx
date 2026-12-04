'use client';

import type { AgentChatSummary } from '@easyrender/core';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { History, Loader2, Plus, Sparkles, TriangleAlert, X } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { agentErrorCode, readEvents, type StoredMessage, toRows } from '@/lib/agent-model';
import { AGENT_SUGGESTIONS, type AgentPage } from '@/lib/agent-page';
import { AgentChatList } from './agent-chat-list';
import { AgentComposer } from './agent-composer';
import { readAgentChatId, setAgentChatId, useIsClient } from './agent-store';
import { AgentRow, type Approval, ApprovalCard, LiveRow, type LiveTool } from './agent-thread';

type StoredChat = { messages: StoredMessage[]; approvals: Approval[] };
type Live = { text: string; tools: LiveTool[] };

const CHATS_KEY = ['agent-chats'] as const;

async function fetchChats(): Promise<AgentChatSummary[]> {
  const response = await fetch('/api/agent/chats', { cache: 'no-store' });
  if (!response.ok) throw new Error('chats');
  return ((await response.json()) as { chats: AgentChatSummary[] }).chats;
}

async function fetchChat(id: string): Promise<StoredChat> {
  const response = await fetch(`/api/agent/chats/${id}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('chat');
  return (await response.json()) as StoredChat;
}

// The Agent: a chat over Easy Render's own tools, in a sidebar that sits beside whichever page is
// open. It is told which page that is (a kind, and a render's id), names it in a chip and suggests
// things that fit it. Every turn is stored and charged on the server; this sends the person's words,
// draws the stream and asks for approvals. The caller draws it inside a landmark that names it.
export function AgentSidebar({
  page,
  pageName,
  requestedChatId,
  onShown,
  onClose,
}: {
  page: AgentPage;
  // Called once the sidebar is on screen, so one the address opened is remembered like any other.
  onShown?: () => void;
  // A render's name, when the shell knows it, for the chip.
  pageName: string | null;
  // A chat the address asked for (the old /agent/{id} links).
  requestedChatId: string | null;
  onClose: () => void;
}) {
  const isClient = useIsClient();
  return (
    <div
      className="flex h-full min-h-0 flex-col bg-background"
      ref={(node) => {
        if (node) onShown?.();
      }}
    >
      {isClient ? (
        <AgentBody
          page={page}
          pageName={pageName}
          requestedChatId={requestedChatId}
          onClose={onClose}
        />
      ) : (
        <Loading />
      )}
    </div>
  );
}

function Loading() {
  const t = useTranslations('Agent');
  return (
    <div className="grid flex-1 place-items-center" role="status" aria-label={t('loading')}>
      <Loader2 className="size-5 animate-spin text-muted-foreground" />
    </div>
  );
}

function AgentBody({
  page,
  pageName,
  requestedChatId,
  onClose,
}: {
  page: AgentPage;
  pageName: string | null;
  requestedChatId: string | null;
  onClose: () => void;
}) {
  const t = useTranslations('Agent');
  const queryClient = useQueryClient();
  // Which chat the conversation shows. It changes only when the person picks a chat or starts a new
  // one (the epoch restarts the conversation); a chat created by the first message does not.
  const [target, setTarget] = useState(() => ({
    epoch: 0,
    id: requestedChatId ?? readAgentChatId(),
  }));
  const [isListOpen, setIsListOpen] = useState(false);
  const chats = useQuery({ queryKey: CHATS_KEY, queryFn: fetchChats });
  const chat = useQuery({
    queryKey: ['agent-chat', target.id, target.epoch],
    queryFn: () => fetchChat(target.id as string),
    enabled: target.id !== null,
    gcTime: 0,
  });

  function open(id: string | null) {
    setAgentChatId(id);
    setTarget((current) => ({ epoch: current.epoch + 1, id }));
    setIsListOpen(false);
  }

  // Resolves true once the chat is gone, so the dialog knows whether to close.
  async function remove(id: string) {
    const response = await fetch(`/api/agent/chats/${id}`, { method: 'DELETE' }).catch(() => null);
    if (!response?.ok) return false;
    await queryClient.invalidateQueries({ queryKey: CHATS_KEY });
    if (id === target.id) open(null);
    return true;
  }

  const isLoading = target.id !== null && chat.isPending;
  // A chat that cannot be read (deleted elsewhere) starts a fresh one instead of a dead end.
  const stored = target.id !== null && chat.data ? chat.data : null;

  const label =
    page.kind === 'render' && pageName
      ? t('page.renderNamed', { name: pageName })
      : t(`page.${page.kind}`);

  return (
    <>
      <div className="flex h-12 shrink-0 items-center gap-1 border-b px-3">
        <Sparkles className="size-4 shrink-0" />
        <h2 className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">{t('title')}</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('newChat')}
          title={t('newChat')}
          onClick={() => open(null)}
        >
          <Plus />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('chats')}
          title={t('chats')}
          onClick={() => setIsListOpen(true)}
        >
          <History />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('close')}
          title={t('close')}
          onClick={onClose}
        >
          <X />
        </Button>
      </div>
      <Dialog open={isListOpen} onOpenChange={setIsListOpen}>
        <DialogContent aria-describedby={undefined} className="h-[70svh] max-w-sm gap-0 p-0">
          {/* The title row keeps the close button clear of the first chat's delete button. */}
          <DialogHeader className="px-4 pt-4 pb-1">
            <DialogTitle className="text-base">{t('chats')}</DialogTitle>
          </DialogHeader>
          <AgentChatList
            chats={chats.data ?? []}
            activeId={target.id}
            onSelect={(id) => open(id)}
            onDelete={remove}
          />
        </DialogContent>
      </Dialog>
      {isLoading ? (
        <Loading />
      ) : (
        <Conversation
          key={target.epoch}
          chatId={stored ? target.id : null}
          stored={stored}
          page={page}
          label={label}
        />
      )}
    </>
  );
}

function Conversation({
  chatId: initialChatId,
  stored,
  page,
  label,
}: {
  chatId: string | null;
  stored: StoredChat | null;
  page: AgentPage;
  label: string;
}) {
  const t = useTranslations('Agent');
  const queryClient = useQueryClient();
  const [chatId, setChatId] = useState(initialChatId);
  const [messages, setMessages] = useState<StoredMessage[]>(stored?.messages ?? []);
  const [approvals, setApprovals] = useState<Approval[]>(stored?.approvals ?? []);
  const [live, setLive] = useState<Live | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const isRunning = live !== null;

  async function reload(id: string) {
    try {
      const chat = await fetchChat(id);
      setMessages(chat.messages);
      setApprovals(chat.approvals);
    } catch {
      // The stored chat is read again on the next turn or reload.
    }
    await queryClient.invalidateQueries({ queryKey: CHATS_KEY });
  }

  async function runTurn(id: string, path: 'messages' | 'approvals', body: unknown) {
    setErrorCode(null);
    setApprovals([]);
    setLive({ text: '', tools: [] });
    try {
      const response = await fetch(`/api/agent/chats/${id}/${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { code?: string } | null;
        setErrorCode(data?.code ?? 'internal');
        return;
      }
      await readEvents(response, (event) => {
        if (event.type === 'text') {
          setLive((current) => current && { ...current, text: current.text + event.delta });
        } else if (event.type === 'tool') {
          setLive(
            (current) =>
              current && {
                ...current,
                tools: [
                  ...current.tools.filter((tool) => tool.id !== event.id),
                  { id: event.id, name: event.name, status: event.status },
                ],
              },
          );
        } else if (event.type === 'error') {
          setErrorCode(event.code);
        }
      });
    } catch {
      setErrorCode('internal');
    } finally {
      await reload(id);
      setLive(null);
    }
  }

  async function send(text: string, uploadId?: string) {
    let id = chatId;
    if (!id) {
      try {
        const response = await fetch('/api/agent/chats', { method: 'POST' });
        if (!response.ok) throw new Error('create');
        id = ((await response.json()) as AgentChatSummary).id;
      } catch {
        setErrorCode('internal');
        return;
      }
      setChatId(id);
      setAgentChatId(id);
    }
    setMessages((current) => [
      ...current,
      {
        id: `pending-${current.length}`,
        role: 'user',
        credits: 0,
        content: [
          ...(uploadId ? [{ type: 'text', text: `Photo attached, upload_id: ${uploadId}` }] : []),
          ...(text ? [{ type: 'text', text }] : []),
        ],
      },
    ]);
    await runTurn(id, 'messages', { text, uploadId, page });
  }

  async function decide(approval: Approval, decision: 'approve' | 'decline') {
    if (chatId) await runTurn(chatId, 'approvals', { toolUseId: approval.toolUseId, decision });
  }

  const rows = toRows(messages);

  return (
    <>
      <div className="shrink-0 px-3 pt-3">
        <Badge variant="secondary" className="h-6 max-w-full">
          <span className="truncate">{label}</span>
        </Badge>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-3">
        {rows.length === 0 && !isRunning ? (
          <div className="flex flex-col items-start gap-2">
            {AGENT_SUGGESTIONS[page.kind].map((key) => (
              <Button
                key={key}
                variant="outline"
                size="sm"
                className="h-auto min-h-8 max-w-full justify-start py-1.5 text-left whitespace-normal"
                onClick={() => void send(t(`suggestions.${key}`))}
              >
                {t(`suggestions.${key}`)}
              </Button>
            ))}
          </div>
        ) : (
          <>
            {rows.map((row) => (
              <AgentRow key={row.id} row={row} />
            ))}
            {live && <LiveRow text={live.text} tools={live.tools} />}
            {!live &&
              approvals.map((approval) => (
                <ApprovalCard
                  key={approval.toolUseId}
                  approval={approval}
                  isBusy={isRunning}
                  onDecide={(decision) => void decide(approval, decision)}
                />
              ))}
          </>
        )}
        {errorCode && (
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>{t(`errors.${agentErrorCode(errorCode)}.title`)}</AlertTitle>
            <AlertDescription>
              <p>{t(`errors.${agentErrorCode(errorCode)}.body`)}</p>
              {errorCode === 'insufficient_credits' && (
                <Button size="sm" className="mt-3" asChild>
                  <Link href="/credits">{t('addCredits')}</Link>
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}
        {/* Scrolls the newest line into view each time the conversation changes. */}
        <div
          className="scroll-mb-4"
          ref={(node) => {
            node?.scrollIntoView({ block: 'end' });
          }}
        />
      </div>
      <div className="shrink-0 p-3 pt-0">
        <AgentComposer
          isBusy={isRunning}
          onSend={(text, uploadId) => void send(text, uploadId)}
          onUploadError={() => setErrorCode('upload_failed')}
        />
      </div>
    </>
  );
}
