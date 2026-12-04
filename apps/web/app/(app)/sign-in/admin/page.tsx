import { adminDecision } from '@easyrender/core/admin-analytics/helpers';
import { db } from '@easyrender/db';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getLocale, getMessages } from 'next-intl/server';
import { AdminVerification } from '@/components/admin-verification';
import { isRoutableLocale, type RoutableLocale } from '@/i18n/config';
import { ADMIN_DENIED_PATH, adminReturnPath } from '@/lib/admin-analytics/navigation';
import { adminSession } from '@/lib/admin-analytics/session';
import type en from '@/messages/en.json';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Admin · Easy Render',
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{
    next?: string | string[];
    error?: string | string[];
    locale?: string | string[];
  }>;
};

export default async function AdminVerificationPage({ searchParams }: Props) {
  const params = await searchParams;
  const next = adminReturnPath(params.next);
  const session = await adminSession(await headers());
  const decision = adminDecision(session?.user ?? null, process.env.ADMIN_EMAILS ?? '', true);
  if (!session || decision === 'signin') redirect(`/sign-in?next=${encodeURIComponent(next)}`);
  if (decision === 'forbidden') redirect(ADMIN_DENIED_PATH);
  if (decision === 'allow') redirect(next);
  const hasGoogleAccount = Boolean(
    await db().account.findFirst({
      where: { userId: session.user.id, providerId: 'google' },
      select: { id: true },
    }),
  );
  const chosen = Array.isArray(params.locale) ? params.locale[0] : params.locale;
  const locale = isRoutableLocale(chosen) ? chosen : ((await getLocale()) as RoutableLocale);
  const messages = await getMessages({ locale });
  return (
    <AdminVerification
      email={session.user.email}
      next={next}
      locale={locale}
      hasGoogleAccount={hasGoogleAccount}
      isGoogleAvailable={Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)}
      hasOAuthError={Boolean(params.error)}
      copy={messages.AuthService.adminAccess as unknown as typeof en.AuthService.adminAccess}
    />
  );
}
