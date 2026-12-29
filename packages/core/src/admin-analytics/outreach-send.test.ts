import { describe, expect, it } from 'vitest';
import { outreachSender } from '../mailing/transport';
import { buildOutreachPayload } from './outreach-send';

describe('outreach sender', () => {
  it('needs both addresses and refuses header injection', () => {
    expect(
      outreachSender({
        OUTREACH_EMAIL_FROM: ' Jorge <jorge@send.example.test> ',
        OUTREACH_EMAIL_REPLY_TO: 'jorge@example.test',
      }),
    ).toEqual({ from: 'Jorge <jorge@send.example.test>', replyTo: 'jorge@example.test' });
    expect(outreachSender({ OUTREACH_EMAIL_FROM: 'jorge@send.example.test' })).toBeNull();
    expect(
      outreachSender({
        OUTREACH_EMAIL_FROM: 'jorge@send.example.test\nBcc: x@example.test',
        OUTREACH_EMAIL_REPLY_TO: 'jorge@example.test',
      }),
    ).toBeNull();
  });
});

describe('outreach payload', () => {
  it('sends the text as written, replies and a blind copy to the reply mailbox', () => {
    const payload = buildOutreachPayload(
      { from: 'Jorge <jorge@send.example.test>', replyTo: 'jorge@example.test' },
      'ana@example.test',
      'tu modelo de «silla»',
      'Hola, Ana:\n\nSoy Jorge <de easyrender> & co.\nGracias,\nJorge',
    );
    expect(payload).toMatchObject({
      from: 'Jorge <jorge@send.example.test>',
      to: ['ana@example.test'],
      bcc: ['jorge@example.test'],
      reply_to: 'jorge@example.test',
      subject: 'tu modelo de «silla»',
      text: 'Hola, Ana:\n\nSoy Jorge <de easyrender> & co.\nGracias,\nJorge',
      headers: {},
    });
    expect(payload.html).toContain('<p>Hola, Ana:</p>');
    expect(payload.html).toContain(
      '<p>Soy Jorge &lt;de easyrender&gt; &amp; co.<br>Gracias,<br>Jorge</p>',
    );
    expect(payload.html).not.toMatch(/<a |<img /);
  });
});
