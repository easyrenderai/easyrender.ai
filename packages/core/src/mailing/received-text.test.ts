import { describe, expect, it } from 'vitest';
import { MAX_RECEIVED_TEXT, receivedText } from './received-text';

describe('the text kept of a received email', () => {
  it('prefers the text part and drops the quoted email at its end', () => {
    expect(
      receivedText(
        'Yes, please.\r\n\r\nOn Tue, Dec 30, 2026 wrote:\r\n> Hi,\r\n>\r\n> What stopped you?\r\n\r\n',
        '<p>ignored</p>',
      ),
    ).toBe('Yes, please.\n\nOn Tue, Dec 30, 2026 wrote:');
  });

  it('keeps answers written between the quoted lines, and an email that is only a quote', () => {
    const inline = '> What stopped you?\nThe price.\n> Anything else?\nNo.';
    expect(receivedText(inline, null)).toBe(inline);
    expect(receivedText('> What stopped you?', null)).toBe('> What stopped you?');
  });

  it('reads an email that has only HTML', () => {
    const html = `<!DOCTYPE html><html><head><title>No</title><style>p > a { color: red }</style></head>
      <body><!--[if mso]><p>hidden</p><![endif]--><script>alert("<b>no</b>")</script>
      <p class="a">Hi&nbsp;Jorge,</p><div>It is 5 &lt; 6 &amp; caf&#233;<br>second
      line</div><img src="cid:1"></body></html>`;
    expect(receivedText(null, html)).toBe('Hi Jorge,\n\nIt is 5 < 6 & café\nsecond line');
    expect(receivedText(' \n', '<p>&lt;script&gt; stays text')).toBe('<script> stays text');
  });

  it('is null without words, and never longer than the limit or unstorable', () => {
    for (const [text, html] of [
      [null, null],
      ['', '<img src="cid:1">'],
      [{}, []],
    ])
      expect(receivedText(text, html)).toBeNull();
    expect(receivedText('a\0b\u0007c \ud800', null)).toBe('abc \ufffd');
    expect(receivedText('a'.repeat(50_000), null)).toHaveLength(MAX_RECEIVED_TEXT);
  });

  it('takes no time on hostile HTML', () => {
    const start = performance.now();
    for (const piece of ['<style', '<!--', '<', '<b> </b>', '&#', '<br> '])
      receivedText(null, piece.repeat(200_000));
    expect(performance.now() - start).toBeLessThan(2000);
  });
});
