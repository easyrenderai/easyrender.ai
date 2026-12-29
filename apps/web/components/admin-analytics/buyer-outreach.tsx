'use client';
import type { OutreachResult } from '@easyrender/core/admin-analytics';
import { Copy, Gift, Mail, Send } from 'lucide-react';
import Link from 'next/link';
import { createContext, type ReactNode, use, useId, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { isLocale, LOCALES, type Locale } from '@/i18n/config';
import { sendOutreach } from '@/lib/admin-analytics/customer-actions';
import {
  composeOutreachEmail,
  OUTREACH_TEMPLATES,
  type OutreachEmailCopy,
  type OutreachTemplate,
  reasonText,
} from '@/lib/admin-analytics/outreach-email';

// Per language: the email templates and the feedback reasons as the buyer saw them.
export type OutreachCopy = Record<
  Locale,
  { email: OutreachEmailCopy; reasons: Record<string, string> }
>;
type Outreach = {
  copy: OutreachCopy;
  labels: Record<string, string>;
  displayLocale: Locale;
  /** The sender address, or null where the app cannot send (previews, local, not configured). */
  from: string | null;
};
const OutreachContext = createContext<Outreach | null>(null);

/** Holds the templates of every language once per page, for every row's Write dialog. */
export function OutreachProvider({ children, ...value }: Outreach & { children: ReactNode }) {
  return <OutreachContext value={value}>{children}</OutreachContext>;
}

type Buyer = {
  id: string;
  /** Set when `id` is a Stripe customer with no account here, so there is nobody to mark. */
  isStripeOnly?: boolean;
  email: string;
  greeting: string;
  locale: Locale;
  piece: string | null;
  reasons: string[];
  segment: OutreachTemplate;
};

/** Drafts a personal email from a template in the buyer's language and sends it from the admin. */
export function WriteEmailDialog({ buyer }: { buyer: Buyer }) {
  const outreach = use(OutreachContext);
  if (!outreach) throw new Error('WriteEmailDialog needs an OutreachProvider');
  const { copy, labels, displayLocale, from } = outreach;
  const id = useId();
  const [template, setTemplate] = useState<OutreachTemplate>(buyer.segment);
  const [locale, setLocale] = useState<Locale>(buyer.locale);
  const [draft, setDraft] = useState(() => compose(buyer.segment, buyer.locale));
  const [isCopied, setIsCopied] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [result, setResult] = useState<OutreachResult | null>(null);
  const [isSending, startSending] = useTransition();
  const languageName = new Intl.DisplayNames([displayLocale], { type: 'language' });

  function compose(nextTemplate: OutreachTemplate, nextLocale: Locale) {
    const reason = reasonText(buyer.reasons, copy[nextLocale].reasons).toLocaleLowerCase(
      nextLocale,
    );
    return composeOutreachEmail(copy[nextLocale].email, nextLocale, nextTemplate, {
      greeting: buyer.greeting,
      piece: buyer.piece,
      reason,
    });
  }
  // Opening the dialog always starts from the template that fits the buyer.
  function choose(nextTemplate: OutreachTemplate, nextLocale: Locale) {
    setTemplate(nextTemplate);
    setLocale(nextLocale);
    setDraft(compose(nextTemplate, nextLocale));
    setIsCopied(false);
    setResult(null);
  }
  async function copyBody() {
    await navigator.clipboard.writeText(draft.body);
    setIsCopied(true);
  }
  function send() {
    startSending(async () => {
      const to = buyer.isStripeOnly ? { stripeCustomerId: buyer.id } : { userId: buyer.id };
      setResult(await sendOutreach(to, draft.subject, draft.body));
    });
  }
  const isSent = result === 'sent';

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) choose(buyer.segment, buyer.locale);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Mail />
          {labels.write}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="break-all">{buyer.email}</DialogTitle>
          <DialogDescription className="break-all">
            {from ? `${labels.from}: ${from}` : labels.error_unconfigured}
          </DialogDescription>
        </DialogHeader>
        <RadioGroup
          aria-label={labels.template}
          value={template}
          className="grid-cols-2 sm:grid-cols-4"
          onValueChange={(value) => {
            const next = OUTREACH_TEMPLATES.find((item) => item === value);
            if (next) choose(next, locale);
          }}
        >
          {OUTREACH_TEMPLATES.map((item) => (
            <RadioGroupItem key={item} value={item}>
              {labels[item]}
            </RadioGroupItem>
          ))}
        </RadioGroup>
        <RadioGroup
          aria-label={labels.language}
          value={locale}
          className="grid-cols-3 sm:grid-cols-6"
          onValueChange={(value) => {
            if (isLocale(value)) choose(template, value);
          }}
        >
          {LOCALES.map((item) => (
            <RadioGroupItem key={item} value={item}>
              {languageName.of(item) ?? item}
            </RadioGroupItem>
          ))}
        </RadioGroup>
        <div className="space-y-2">
          <Label htmlFor={`${id}-subject`}>{labels.subject}</Label>
          <Input
            id={`${id}-subject`}
            value={draft.subject}
            onChange={(event) => {
              setResult(null);
              setDraft({ ...draft, subject: event.target.value });
            }}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${id}-body`}>{labels.message}</Label>
          <Textarea
            id={`${id}-body`}
            rows={14}
            value={draft.body}
            onChange={(event) => {
              setIsCopied(false);
              setResult(null);
              setDraft({ ...draft, body: event.target.value });
            }}
          />
        </div>
        {isSent && (
          <p role="status" className="text-sm text-muted-foreground">
            {buyer.isStripeOnly ? labels.sentNoAccount : labels.sent}
          </p>
        )}
        {result && !isSent && (
          <p role="alert" className="text-sm text-destructive">
            {labels[`error_${result}`] ?? labels.error_failed}
          </p>
        )}
        <DialogFooter className="gap-2 sm:justify-between">
          <Button variant="ghost" asChild>
            <Link href="/admin/gift-credits">
              <Gift />
              {labels.giftCredits}
            </Link>
          </Button>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={copyBody}>
              <Copy />
              {isCopied ? labels.copied : labels.copy}
            </Button>
            <Button onClick={send} disabled={!from || isSending || isSent}>
              <Send />
              {isSent ? labels.sentShort : isSending ? labels.sending : labels.send}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
