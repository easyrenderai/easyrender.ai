'use client';
import { Check, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

/** One click copies a customer's address; the label announces the result to screen readers. */
export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations('AdminCustomers');
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    timer.current = setTimeout(() => setStatus('idle'), 2000);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className="shrink-0"
      onClick={copy}
      aria-label={t(status === 'copied' ? 'copied' : status === 'error' ? 'copyFailed' : 'copy')}
      title={t(status === 'copied' ? 'copied' : status === 'error' ? 'copyFailed' : 'copy')}
    >
      {status === 'copied' ? <Check /> : <Copy />}
    </Button>
  );
}
