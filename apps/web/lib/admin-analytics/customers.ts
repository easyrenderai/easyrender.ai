import 'server-only';
import { loadAdminCustomers } from '@easyrender/core/admin-analytics';
import { requireAdmin } from './auth';

export async function customersData(page?: string, query?: string, filter?: string) {
  await requireAdmin();
  return loadAdminCustomers(page, query, filter);
}
