import { createTranslator } from 'next-intl';
import type { Locale } from '@/i18n/config';

export const OUTREACH_TEMPLATES = ['unhappy', 'noModel', 'noSignal', 'happy'] as const;
export type OutreachTemplate = (typeof OUTREACH_TEMPLATES)[number];
export type OutreachEmailCopy = Record<OutreachTemplate, { subject: string; body: string }> & {
  greeting: string;
  greetingPlain: string;
  model: string;
  modelPlain: string;
  piece: string;
  noSignal: { subjectPlain: string };
};

/** Fills a buyer email template: greeting by first name, the piece, and why they rated it low. */
export function composeOutreachEmail(
  copy: OutreachEmailCopy,
  locale: Locale,
  template: OutreachTemplate,
  buyer: { greeting: string; piece: string | null; reason: string },
): { subject: string; body: string } {
  const t = createTranslator({ locale, messages: { Email: copy } });
  const { greeting, piece, reason } = buyer;
  const values = {
    greeting: greeting ? t('Email.greeting', { name: greeting }) : t('Email.greetingPlain'),
    model: piece ? t('Email.model', { piece }) : t('Email.modelPlain'),
    piece: piece ? t('Email.piece', { piece }) : t('Email.modelPlain'),
    hasReason: reason ? 'yes' : 'no',
    reason,
  };
  return {
    subject:
      template === 'noSignal' && !piece
        ? t('Email.noSignal.subjectPlain')
        : t(`Email.${template}.subject`, values),
    body: t(`Email.${template}.body`, values),
  };
}

/** The reasons a buyer ticked, in words, leaving out the catch-all. */
export function reasonText(reasons: string[], labels: Record<string, string>): string {
  return reasons
    .filter((reason) => reason !== 'other')
    .map((reason) => labels[reason] ?? reason)
    .join(', ');
}
