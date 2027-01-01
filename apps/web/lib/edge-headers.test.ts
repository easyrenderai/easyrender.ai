import { describe, expect, it } from 'vitest';
import { visitorCountry, visitorIp } from './edge-headers';

const AWS = { DEPLOY_ENV: 'production' };
const VERCEL = { VERCEL: '1', VERCEL_ENV: 'production' };

describe('visitor headers', () => {
  it('reads the headers Vercel writes', () => {
    const headers = new Headers({
      'x-vercel-ip-country': 'FR',
      'x-forwarded-for': '203.0.113.7, 10.0.0.1',
    });
    expect(visitorCountry(headers, VERCEL)).toBe('FR');
    expect(visitorIp(headers, VERCEL)).toBe('203.0.113.7');
  });

  it('reads the headers CloudFront writes', () => {
    const headers = new Headers({
      'cloudfront-viewer-country': 'ES',
      'x-easyrender-client-ip': '2001:db8::1',
    });
    expect(visitorCountry(headers, AWS)).toBe('ES');
    expect(visitorIp(headers, AWS)).toBe('2001:db8::1');
  });

  it('ignores headers a visitor made up for the other host', () => {
    const forgedOnAws = new Headers({
      'x-vercel-ip-country': 'US',
      'x-forwarded-for': '198.51.100.1',
      'x-real-ip': '198.51.100.1',
    });
    expect(visitorCountry(forgedOnAws, AWS)).toBeNull();
    expect(visitorIp(forgedOnAws, AWS)).toBeNull();

    const forgedOnVercel = new Headers({
      'cloudfront-viewer-country': 'US',
      'x-easyrender-client-ip': '198.51.100.1',
    });
    expect(visitorCountry(forgedOnVercel, VERCEL)).toBeNull();
    expect(visitorIp(forgedOnVercel, VERCEL)).toBeNull();
  });
});
