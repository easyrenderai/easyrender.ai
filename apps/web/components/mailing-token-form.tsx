'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Locale } from '@/i18n/config';

type TokenFormCopy = Record<
  'title' | 'description' | 'button' | 'busy' | 'done' | 'invalidLink' | 'tokenFailed' | 'account',
  string
>;

/** The page behind a link in an email: nothing happens until its button is pressed. */
export function MailingTokenForm({
  intent,
  token,
  copy,
  uiLocale,
}: {
  intent: 'confirm' | 'unsubscribe' | 'feedback';
  token: string;
  uiLocale: Locale;
  copy: TokenFormCopy;
}) {
  const [isBusy, setIsBusy] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/email/${intent}`, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      if (!response.ok) {
        setError(response.status === 400 ? copy.invalidLink : copy.tokenFailed);
        return;
      }
      setIsComplete(true);
      window.history.replaceState(null, '', `/email/${intent}`);
    } catch {
      setError(copy.tokenFailed);
    } finally {
      setIsBusy(false);
    }
  }
  return (
    <main lang={uiLocale} className="mx-auto w-full max-w-xl px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>{copy.title}</CardTitle>
          <CardDescription>{copy.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          {isComplete ? (
            <p role="status">{copy.done}</p>
          ) : token ? (
            <form onSubmit={submit}>
              <Button
                type="submit"
                disabled={isBusy}
                className="h-auto min-h-9 max-w-full whitespace-normal"
              >
                {isBusy ? copy.busy : copy.button}
              </Button>
            </form>
          ) : (
            <p role="alert">{copy.invalidLink}</p>
          )}
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <Link href="/account" className="underline underline-offset-4">
            {copy.account}
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
