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

export async function isSuppressed(tx: Prisma.TransactionClient, email: string): Promise<boolean> {
  return (
    Boolean(
      await tx.serviceEmailSuppression.findUnique({ where: { email: normalizedEmail(email) } }),
    ) ||
    Boolean(
      await tx.emailSubscription.findFirst({
        where: { email, status: 'suppressed' },
        select: { id: true },
      }),
    )
  );
}

/** Every change to what an account may be sent takes this lock first, then the delivery rows. */
export async function lockUser(tx: Prisma.TransactionClient, id: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM "user" WHERE id = ${id} FOR UPDATE`;
}
