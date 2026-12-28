import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildFeedbackMailPayload } from './feedback-template';

const config = {
  appUrl: 'https://example.com',
  apiKey: 'test',
  from: 'Team <hello@example.com>',
  replyTo: 'help@example.com',
  identity: 'Example & Co, postal address',
};
const sender = { from: 'Jorge <jorge@example.com>', replyTo: 'jorge@example.com' };
const mail = {
  to: 'reader@example.com',
  copy: {
    subject: 'A question',
    preheader: 'Just one',
    body: 'Hi.\n\nFirst line\nsecond line',
    ps: 'P.S. Here:',
    action: 'go back',
    lang: 'es',
  },
  footer: { reason: 'You have an account.', unsubscribe: 'No more questions' },
  actionUrl: 'https://example.com/credits?locale=es',
  unsubscribeUrl: 'https://example.com/email/feedback?token=t&locale=es',
  oneClickUrl: 'https://example.com/api/email/feedback?token=t',
};

describe('personal email', () => {
  it('reads like a letter: paragraphs, two links and nothing that looks like a newsletter', () => {
    const built = buildFeedbackMailPayload(mail, config, sender);
    expect(built).toMatchObject({
      from: sender.from,
      reply_to: sender.replyTo,
      to: ['reader@example.com'],
      headers: {
        'List-Unsubscribe': '<https://example.com/api/email/feedback?token=t>',
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      },
    });
    expect(built.html).toContain('<html lang="es">');
    expect(built.html).toContain('First line<br>second line');
    expect([...built.html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'https://example.com/credits?locale=es',
      'https://example.com/email/feedback?token=t&amp;locale=es',
    ]);
    expect(built.html).not.toMatch(/<(?:img|table|button)\b/);
    expect(built.html).toContain('Example &amp; Co, postal address');
    expect(built.text).toBe(
      'Hi.\n\nFirst line\nsecond line\n\nP.S. Here:\nhttps://example.com/credits?locale=es\n\nYou have an account.\nNo more questions: https://example.com/email/feedback?token=t&locale=es\nExample & Co, postal address',
    );
  });

  it('has only the unsubscribe link when the letter has no postscript', () => {
    const { ps: _ps, action: _action, ...copy } = mail.copy;
    const built = buildFeedbackMailPayload({ ...mail, copy }, config, sender);
    expect(built.html.match(/<a /g)).toHaveLength(1);
    expect(built.text).not.toContain('/credits');
  });

  it('escapes every text and refuses header injection and links to other sites', () => {
    const nasty = '<img src=x onerror="bad">';
    const built = buildFeedbackMailPayload(
      {
        ...mail,
        copy: {
          subject: nasty,
          preheader: nasty,
          body: nasty,
          ps: nasty,
          action: nasty,
          lang: '"><script>',
        },
        footer: { reason: nasty, unsubscribe: nasty },
      },
      { ...config, identity: nasty },
      sender,
    );
    expect(built.html).not.toMatch(/<img|<script/);
    expect(built.html).toContain('<html lang="en">');
    const build = (change: Partial<typeof mail>) => () =>
      buildFeedbackMailPayload({ ...mail, ...change }, config, sender);
    expect(build({ copy: { ...mail.copy, subject: 'A\nBcc: x@example.com' } })).toThrow();
    expect(build({ to: 'a@example.com\r\nBcc: x@example.com' })).toThrow();
    for (const url of ['https://evil.example/x', 'javascript:alert(1)', 'http://example.com/x']) {
      expect(build({ actionUrl: url })).toThrow();
      expect(build({ unsubscribeUrl: url })).toThrow();
      expect(build({ oneClickUrl: url })).toThrow();
    }
  });

  it.each(['en', 'es', 'de', 'fr', 'it', 'pt'])('has every slot and text in %s', (lang) => {
    const { ServiceEmails: texts } = JSON.parse(
      readFileSync(new URL(`../../../../apps/web/messages/${lang}.json`, import.meta.url), 'utf8'),
    );
    expect(texts.preview_followup.body).toContain('{seen}');
    expect(texts.preview_followup.seenPiece).toContain('{piece}');
    expect(texts.first_model_question.body).toContain('{made}');
    expect(texts.first_model_question.madePiece).toContain('{piece}');
    for (const purpose of [
      'preview_followup',
      'checkout_question',
      'first_model_question',
      'recommend_question',
      'preview_second',
      'checkout_second',
      'first_model_second',
    ]) {
      const built = buildFeedbackMailPayload(
        { ...mail, copy: texts[purpose], footer: texts.footer },
        config,
        sender,
      );
      expect(built.html).toContain(`<html lang="${lang === 'pt' ? 'pt-PT' : lang}">`);
      expect(built.html).not.toMatch(/undefined|\[object Object\]/);
      expect(built.text).toContain(texts[purpose].body);
    }
  });
});
