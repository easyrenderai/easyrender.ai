import { createTranslator } from 'next-intl';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import ConfirmPage from '@/app/email/confirm/page';
import FeedbackPage from '@/app/email/feedback/page';
import { MailingPreferencesForm } from '@/components/mailing-preferences-form';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import italian from '@/messages/it.json';
import pt from '@/messages/pt.json';

const messages = { en, es, de, fr, it: italian, pt };
vi.mock('next-intl/server', () => ({
  getTranslations: async ({
    locale,
    namespace,
  }: {
    locale: keyof typeof messages;
    namespace: 'FeedbackOptOut';
  }) => createTranslator({ locale, messages: messages[locale], namespace }),
}));

function preferences(
  status: string,
  isAvailable = true,
  expiresAt: string | null = '2099-01-01T00:00:00Z',
) {
  return renderToStaticMarkup(
    createElement(MailingPreferencesForm, {
      initial: {
        status,
        isAvailable,
        expiresAt,
        confirmExpiresAt: null,
        locale: status === 'pending' ? 'es' : null,
      },
      copy: en.MailingUI,
      uiLocale: 'en',
    }),
  );
}
describe('mailing consent UI', () => {
  it('does not invent a program expiry before first confirmation', () => {
    const html = preferences('none', true, null);
    expect(html).not.toContain('1970');
    expect(html).not.toContain('Invalid Date');
    expect(html).toContain('first confirmation');
    expect(preferences('pending', true, null)).toContain('Resend confirmation email');
  });
  it('requires an explicit language and separate unchecked consent before requesting mail', () => {
    const html = preferences('none');
    expect(html).toContain('aria-checked="false"');
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(2);
    expect(html).not.toContain('aria-pressed="true"');
    expect(html).toContain('type="submit" disabled=""');
    expect(html).toContain(en.MailingUI.scope);
  });
  it('offers a pending subscriber an explicit resend without requiring unsubscribe first', () => {
    const html = preferences('pending');
    expect(html).toContain('Resend confirmation email');
    expect(html).toContain('Español');
    expect(html).toContain(en.MailingUI.stop);
  });
  it('does not offer consent after the registration window or while unavailable', () => {
    expect(preferences('none', true, '2020-01-01T00:00:00Z')).not.toContain('role="switch"');
    expect(preferences('none', false)).not.toContain('role="switch"');
    expect(preferences('active', false)).toContain(en.MailingUI.stop);
  });
  it('renders confirmation as a voluntary action and does not put tokens in links or visible copy', async () => {
    const html = renderToStaticMarkup(
      await ConfirmPage({
        searchParams: Promise.resolve({ token: 'private-token', locale: 'en' }),
      }),
    );
    expect(html).toContain('lang="en"');
    expect(html).toContain(en.MailingUI.confirmButton);
    expect(html).not.toContain('private-token');
    expect(html).not.toContain(en.MailingUI.confirmed);
  });
});

describe('feedback opt-out page', () => {
  const page = async (searchParams: { token?: string; locale?: string }) =>
    renderToStaticMarkup(await FeedbackPage({ searchParams: Promise.resolve(searchParams) }));

  it.each(Object.entries(messages))(
    'asks for one click in %s',
    async (locale, { FeedbackOptOut }) => {
      const html = await page({ token: 'private-token', locale });
      expect(html).toContain(`lang="${locale}"`);
      expect(html).toContain(FeedbackOptOut.button);
      expect(html).toContain('type="submit"');
      expect(html).not.toContain('private-token');
      expect(html).not.toContain(FeedbackOptOut.done);
    },
  );
  it('explains a link without its token and falls back to English', async () => {
    const html = await page({ locale: 'xx' });
    expect(html).toContain('lang="en"');
    expect(html).toContain(en.FeedbackOptOut.invalidLink);
    expect(html).not.toContain('type="submit"');
  });
});
