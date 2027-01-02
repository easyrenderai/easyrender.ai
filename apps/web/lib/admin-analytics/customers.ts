import 'server-only';
import {
  loadAdminCustomers,
  loadBuyersWithoutAccount,
  loadCustomerReplies,
  loadOldPreviews,
} from '@easyrender/core/admin-analytics';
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

/** What the people on the page wrote to us, by the id each is listed with. */
export async function customerRepliesData(people: { id: string; email: string }[]) {
  await requireAdmin();
  return loadCustomerReplies(people);
}

/** How many accounts saw a preview and never got the email that asks about it. */
export async function oldPreviewsData() {
  await requireAdmin();
  return loadOldPreviews();
}
