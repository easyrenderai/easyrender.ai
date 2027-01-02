'use server';

import { reportError } from '@easyrender/core';
import {
  CONTACT_STATUSES,
  type OutreachRecipient,
  type OutreachResult,
  queueOldPreviews,
  sendOutreachEmail,
  setCustomerContact,
} from '@easyrender/core/admin-analytics';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from './auth';

/** The browser sends an id, never an address. */
function parseRecipient(to: unknown): OutreachRecipient | null {
  if (typeof to !== 'object' || to === null) return null;
  if ('userId' in to && typeof to.userId === 'string') return { userId: to.userId };
  if ('stripeCustomerId' in to && typeof to.stripeCustomerId === 'string')
    return { stripeCustomerId: to.stripeCustomerId };
  return null;
}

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

/**
 * Admin-only: send a personal email from the outreach sender to a customer, who is then marked
 * contacted, or to a buyer who has no account here.
 */
export async function sendOutreach(
  to: OutreachRecipient,
  subject: string,
  body: string,
): Promise<OutreachResult> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Admin session unavailable');
  const recipient = parseRecipient(to);
  if (!recipient || typeof subject !== 'string' || typeof body !== 'string') return 'invalid';
  const result = await sendOutreachEmail({ ...recipient, adminId: admin.id, subject, body });
  if (result === 'sent') revalidatePath('/admin/customers');
  return result;
}

export type OldPreviewsResult =
  | { status: 'queued'; queued: number }
  | { status: 'unavailable' | 'failed' };

/**
 * Admin-only: queue the preview follow-up for everyone who saw a preview and never got it. Takes
 * nothing from the browser and answers with a count.
 */
export async function queueOldPreviewEmails(): Promise<OldPreviewsResult> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Admin session unavailable');
  let queued: number | null;
  try {
    queued = await queueOldPreviews();
  } catch {
    // The database error can quote the rows, and they hold addresses.
    reportError(new Error('Unable to queue the old preview emails'), { component: 'email' });
    return { status: 'failed' };
  }
  if (queued === null) return { status: 'unavailable' };
  revalidatePath('/admin/customers');
  return { status: 'queued', queued };
}
