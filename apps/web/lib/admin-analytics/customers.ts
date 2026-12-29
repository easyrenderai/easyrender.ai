import 'server-only';
import { loadAdminCustomers, loadBuyersWithoutAccount } from '@easyrender/core/admin-analytics';
import { requireAdmin } from './auth';

export async function customersData(page?: string, query?: string, filter?: string) {
  await requireAdmin();
  return loadAdminCustomers(page, query, filter);
}

/** People who paid in Stripe and have no account here. Null when Stripe cannot be read. */
export async function buyersWithoutAccountData() {
  await requireAdmin();
  return loadBuyersWithoutAccount();
}
