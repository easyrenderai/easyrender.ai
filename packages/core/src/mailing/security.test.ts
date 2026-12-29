import { expect, it } from 'vitest';
import {
  escapeMailHtml,
  makeFeedbackToken,
  makeMailToken,
  readFeedbackToken,
  readMailToken,
} from './security';

const secret = 'testing-secret-not-a-real-credential-123456789';
it('binds tokens to purpose and nonce, rejecting tampering', () => {
  const token = makeMailToken('subscriber', 'nonce', 'confirm', secret);
  expect(readMailToken(token, 'confirm', secret)).toEqual({ id: 'subscriber', nonce: 'nonce' });
  expect(readMailToken(token, 'unsubscribe', secret)).toBeNull();
  expect(readMailToken(`${token}x`, 'confirm', secret)).toBeNull();
  expect(readMailToken(token, 'confirm', `${secret}x`)).toBeNull();
  expect(readMailToken('a'.repeat(3000), 'confirm', secret)).toBeNull();
});
it('keeps feedback links and educational links apart, even with one shared secret', () => {
  const token = makeFeedbackToken('user', secret);
  expect(readFeedbackToken(token, secret)).toBe('user');
  expect(readFeedbackToken(`${token}x`, secret)).toBeNull();
  expect(readFeedbackToken(token, `${secret}x`)).toBeNull();
  for (const purpose of ['confirm', 'unsubscribe'] as const) {
    expect(readFeedbackToken(makeMailToken('user', 'nonce', purpose, secret), secret)).toBeNull();
    expect(readMailToken(token, purpose, secret)).toBeNull();
  }
  expect(readFeedbackToken(token, '')).toBeNull();
  expect(() => makeFeedbackToken('user', 'short')).toThrow();
});
it('escapes dynamic content in HTML email', () =>
  expect(escapeMailHtml('<img src=x onerror="bad">&')).toBe(
    '&lt;img src=x onerror=&quot;bad&quot;&gt;&amp;',
  ));
