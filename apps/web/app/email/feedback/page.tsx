import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MailingTokenForm } from '@/components/mailing-token-form';
import { DEFAULT_LOCALE, isRoutableLocale } from '@/i18n/config';

type Props = { searchParams: Promise<{ token?: string; locale?: string }> };
export const dynamic = 'force-dynamic';

async function pageCopy({ searchParams }: Props) {
  const { token, locale: choice } = await searchParams;
  const locale = isRoutableLocale(choice) ? choice : DEFAULT_LOCALE;
  const t = await getTranslations({ locale, namespace: 'FeedbackOptOut' });
  return { token, locale, t };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { t } = await pageCopy(props);
  return {
    title: t('title'),
    robots: { index: false, follow: false },
    referrer: 'no-referrer',
  };
}

export default async function Page(props: Props) {
  const { token, locale, t } = await pageCopy(props);
  return (
    <MailingTokenForm
      intent="feedback"
      token={typeof token === 'string' && token.length <= 4096 ? token : ''}
      uiLocale={locale}
      copy={{
        title: t('title'),
        description: t('description'),
        button: t('button'),
        busy: t('busy'),
        done: t('done'),
        invalidLink: t('invalidLink'),
        tokenFailed: t('tokenFailed'),
        account: t('account'),
      }}
    />
  );
}
