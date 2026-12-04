import { SECTIONS } from '@easyrender/core/admin-analytics/helpers';
import { describe, expect, it } from 'vitest';
import { ADMIN_BAR_KEYS, ADMIN_NAV, isActiveAdminPath } from '@/components/admin-shell/nav';

const item = (key: string) => {
  const found = ADMIN_NAV.find((entry) => entry.key === key);
  if (!found) throw new Error(`no admin nav item ${key}`);
  return found;
};

describe('admin navigation', () => {
  it('lists every analytics report, then the other admin pages', () => {
    expect(ADMIN_NAV.map((entry) => entry.key)).toEqual([
      ...SECTIONS,
      'renderGallery',
      'customers',
      'giftCredits',
      'experiments',
    ]);
  });

  it('puts only destinations from the list on the phone bar', () => {
    for (const key of ADMIN_BAR_KEYS) expect(() => item(key)).not.toThrow();
  });

  it('marks one item for a report page, and Overview only on its own path', () => {
    const active = (path: string) =>
      ADMIN_NAV.filter((entry) => isActiveAdminPath(path, entry)).map((entry) => entry.key);
    expect(active('/admin/analytics')).toEqual(['overview']);
    expect(active('/admin/analytics/revenue')).toEqual(['revenue']);
    expect(active('/admin/customers')).toEqual(['customers']);
    expect(active('/admin/experiments')).toEqual(['experiments']);
    expect(active('/admin/renders')).toEqual(['renderGallery']);
  });
});
