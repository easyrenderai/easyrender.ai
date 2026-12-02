'use server';

import {
  CONTACT_STATUSES,
  markCustomerContacted,
  setCustomerContact,
} from '@easyrender/core/admin-analytics';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from './auth';

export type ContactFormState = { result: 'idle' | 'saved' | 'error'; at: number };

/** Admin-only: flag a customer to contact, or record that they were contacted. */
export async function saveCustomerContact(
  _previous: ContactFormState,
  form: FormData,
): Promise<ContactFormState> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Admin session unavailable');
  const userId = form.get('userId');
  const status = form.get('status');
  const note = form.get('note');
  if (
    typeof userId !== 'string' ||
    typeof note !== 'string' ||
    (status !== 'none' && !CONTACT_STATUSES.some((value) => value === status))
  )
    return { result: 'error', at: Date.now() };
  const result = await setCustomerContact({
    userId,
    adminId: admin.id,
    status: status as (typeof CONTACT_STATUSES)[number] | 'none',
    note,
  });
  if (result !== 'saved') return { result: 'error', at: Date.now() };
  revalidatePath('/admin/customers');
  return { result: 'saved', at: Date.now() };
}

/** Admin-only: an email was opened in Gmail from the buyers list, so the customer is contacted. */
export async function markContacted(userId: string): Promise<boolean> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Admin session unavailable');
  if (typeof userId !== 'string' || !userId) return false;
  const result = await markCustomerContacted(userId, admin.id);
  if (result === 'saved') revalidatePath('/admin/customers');
  return result === 'saved';
}
