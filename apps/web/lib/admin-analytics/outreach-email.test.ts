import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/i18n/config';
import { composeOutreachEmail, OUTREACH_TEMPLATES } from '@/lib/admin-analytics/outreach-email';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };

// The buyers page fills these in the browser; every language has to come out as finished text.
describe('buyer outreach emails', () => {
  it.each(LOCALES)('%s fills every template with and without the optional parts', (locale) => {
    const copy = MESSAGES[locale].BuyerOutreach.email;
    for (const template of OUTREACH_TEMPLATES) {
      for (const isFull of [true, false]) {
        const { subject, body } = composeOutreachEmail(copy, locale, template, {
          greeting: isFull ? 'Ana' : '',
          piece: isFull ? 'silla de roble' : null,
          reason: isFull ? 'forma' : '',
        });
        for (const text of [subject, body]) expect(text).not.toMatch(/[{}]|undefined|Email\./);
        expect(body).toContain('Jorge');
        expect(body.includes('Ana')).toBe(isFull);
        if (template !== 'noModel')
          expect(`${subject} ${body}`.includes('silla de roble')).toBe(isFull);
        if (template === 'unhappy') expect(body.includes('forma')).toBe(isFull);
      }
    }
  });

  it('reads as the Spanish draft for an unhappy buyer', () => {
    const email = composeOutreachEmail(es.BuyerOutreach.email, 'es', 'unhappy', {
      greeting: 'Ana',
      piece: 'silla de roble',
      reason: 'forma',
    });
    expect(email.subject).toBe('tu modelo de «silla de roble»');
    expect(email.body.split('\n\n').slice(0, 2)).toEqual([
      'Hola, Ana:',
      'Soy Jorge, de easyrender. He visto tu modelo de «silla de roble» y que no te convenció (forma). Tienes razón, no quedó como debería, y quería escribirte yo.',
    ]);
  });
});
