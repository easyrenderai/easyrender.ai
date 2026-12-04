import { describe, expect, it, vi } from 'vitest';

// `redirect` throws in Next; here it throws its target so a test can read where a page leads.
vi.mock('next/navigation', () => ({
  redirect: (target: string) => {
    throw new Error(`redirect:${target}`);
  },
}));

import DashboardRedirect from '@/app/(dashboard)/dashboard/page';
import LibraryRender from '@/app/(dashboard)/library/[id]/page';
import OverviewRedirect from '@/app/(dashboard)/overview/page';
import ViewsRedirect from '@/app/(dashboard)/views/page';

async function leadsTo(page: () => unknown) {
  try {
    await page();
  } catch (error) {
    return (error as Error).message.replace('redirect:', '');
  }
  return null;
}

describe('the Library is home', () => {
  it('sends the old Overview addresses to the Library', async () => {
    expect(await leadsTo(() => DashboardRedirect())).toBe('/library');
    expect(await leadsTo(() => OverviewRedirect())).toBe('/library');
    expect(await leadsTo(() => ViewsRedirect())).toBe('/library');
  });

  it('shows a render opened by its dialog address as the full page', async () => {
    const params = Promise.resolve({ id: 'cmx82ye7m0000abc' });
    expect(await leadsTo(() => LibraryRender({ params } as never))).toBe('/r/cmx82ye7m0000abc');
  });
});
