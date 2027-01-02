import type { Prisma } from '@easyrender/db';
import { type ResendConfig, resendConfig } from './transport';

export type ServiceMailConfig = ResendConfig & { secret: string };

export const normalizedEmail = (email: string) => email.trim().toLowerCase();

/** Fail closed: no service email leaves unless the sender, the flag and the stable secret are set. */
export function serviceConfig(): ServiceMailConfig | null {
  const base = resendConfig();
  const secret = process.env.SERVICE_EMAIL_ENCRYPTION_SECRET ?? '';
  return base && process.env.SERVICE_EMAIL_ENABLED === 'true' && secret.length >= 32
    ? { ...base, secret }
    : null;
}

/** The addresses among these that bounced, complained or were suppressed by the provider. */
export async function suppressedAmong(
  tx: Prisma.TransactionClient,
  emails: string[],
): Promise<Set<string>> {
  const suppressions = await tx.serviceEmailSuppression.findMany({
    where: { email: { in: emails.map(normalizedEmail) } },
    select: { email: true },
  });
  const subscriptions = await tx.emailSubscription.findMany({
    where: { email: { in: emails }, status: 'suppressed' },
    select: { email: true },
  });
  const normalized = new Set(suppressions.map((row) => row.email));
  const exact = new Set(subscriptions.map((row) => row.email));
  return new Set(
    emails.filter((email) => exact.has(email) || normalized.has(normalizedEmail(email))),
  );
}

export const isSuppressed = async (tx: Prisma.TransactionClient, email: string) =>
  (await suppressedAmong(tx, [email])).size > 0;

/** Every change to what an account may be sent takes this lock first, then the delivery rows. */
export async function lockUser(tx: Prisma.TransactionClient, id: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM "user" WHERE id = ${id} FOR UPDATE`;
}
