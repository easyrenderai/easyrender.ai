import { customersCsv, loadAdminCustomerExport } from '@easyrender/core/admin-analytics';
import { requireAdmin } from '@/lib/admin-analytics/auth';

/** Admin-only CSV of customers. The guard runs before any query, and the file is never cached. */
export async function GET(request: Request) {
  await requireAdmin();
  const query = new URL(request.url).searchParams.get('q') ?? undefined;
  const { customers, isTruncated } = await loadAdminCustomerExport(query);
  return new Response(`﻿${customersCsv(customers)}`, {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Disposition': 'attachment; filename="customers.csv"',
      'Content-Type': 'text/csv; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Export-Truncated': isTruncated ? '1' : '0',
    },
  });
}
