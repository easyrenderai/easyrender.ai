'use client';
import { formatNumber } from '@easyrender/core/admin-analytics/helpers';
import { useLocale } from 'next-intl';
import { intlLocale } from '@/i18n/config';

/** `formatNumber` in the language the admin is read in, so 1,234.5 reads 1.234,5 in German. */
export function useNumberFormat() {
  const locale = intlLocale(useLocale());
  return (value: number | null, format?: string, currency?: string) =>
    formatNumber(value, format, currency, locale);
}
