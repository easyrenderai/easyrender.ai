import { describe, expect, it } from 'vitest';
import { isMeasuredPath } from './measured-path';

describe('measured paths', () => {
  it('does not measure the admin pages', () => {
    for (const path of [
      '/admin',
      '/admin/',
      '/admin/analytics',
      '/admin/renders',
      '/admin/experiments',
    ])
      expect(isMeasuredPath(path), path).toBe(false);
  });

  it('measures every public and app page, including ones that only start like admin', () => {
    for (const path of [
      '/',
      '/es',
      '/pricing',
      '/try',
      '/r/abc',
      '/administration',
      '/sign-in/admin-help',
    ])
      expect(isMeasuredPath(path), path).toBe(true);
    expect(isMeasuredPath(null)).toBe(true);
  });
});
