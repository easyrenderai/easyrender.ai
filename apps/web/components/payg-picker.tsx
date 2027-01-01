'use client';

import {
  type BuildQuality,
  type ChargeCurrency,
  displayPricing,
  isValidPaygCredits,
  type PricingVariant,
  proOfferFor,
  rendersFor,
  topupAmountCents,
  topupPricing,
} from '@easyrender/harness/pricing';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { BuyButton } from '@/components/buy-button';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { intlLocale } from '@/i18n/config';
import { captureProOfferClick } from '@/lib/analytics/funnel';
import { cn } from '@/lib/utils';

export function PaygPicker({
  next,
  inlineQuality,
  pricingVariant = 'control',
  currency = 'usd',
  rate = topupPricing(null, pricingVariant, currency),
  buttonVariant = 'default',
}: {
  next?: string | null;
  /** Set when the packs sit above a build button: checkout then returns to `next` with this quality. */
  inlineQuality?: BuildQuality;
  pricingVariant?: PricingVariant;
  currency?: ChargeCurrency;
  rate?: ReturnType<typeof topupPricing>;
  /** Credits shows Pro as the one primary action, so its pay as you go button is secondary. */
  buttonVariant?: 'default' | 'outline';
}) {
  const { payg: PAYG } = displayPricing(pricingVariant, currency);
  const t = useTranslations('PaygPicker');
  const locale = intlLocale(useLocale());
  const format = (value: number, options?: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(locale, options).format(value);
  const usd = (credits: number) =>
    format(topupAmountCents(credits, rate) / 100, {
      style: 'currency',
      currency: rate.currency.toUpperCase(),
    });
  const [credits, setCredits] = useState(PAYG.min);
  const isValid = isValidPaygCredits(credits, pricingVariant);
  const pro = isValid ? proOfferFor(credits, rate) : null;
  return (
    <div className="w-full space-y-3">
      {rate.plan && (
        <p className="text-sm text-muted-foreground">
          {t('planRate', {
            plan: displayPricing(rate.variant, rate.currency).plans[rate.plan].label,
          })}
        </p>
      )}
      <div className="grid grid-cols-2 gap-2">
        {PAYG.presets.map((preset) => (
          <Button
            key={preset}
            type="button"
            variant="outline"
            aria-label={format(preset)}
            aria-describedby={`payg-price-${preset}`}
            aria-pressed={credits === preset}
            onClick={() => setCredits(preset)}
            className={cn(
              'h-auto flex-col gap-0.5 rounded-md border px-2 py-1.5 text-sm tabular-nums transition-colors hover:bg-muted',
              credits === preset && 'border-primary bg-muted font-medium',
            )}
          >
            <span>{format(preset)}</span>
            <span id={`payg-price-${preset}`} className="text-muted-foreground">
              {usd(preset)}
            </span>
          </Button>
        ))}
      </div>
      <div className="space-y-1 text-sm">
        <label htmlFor="payg-credits" className="text-muted-foreground">
          {t('custom')}
        </label>
        <Input
          id="payg-credits"
          type="number"
          inputMode="numeric"
          min={PAYG.min}
          max={PAYG.max}
          step={1}
          value={Number.isFinite(credits) ? credits : ''}
          onChange={(event) => setCredits(Number.parseInt(event.target.value, 10))}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {isValid
          ? t('estimate', { price: usd(credits), count: rendersFor(credits) })
          : t('range', { min: format(PAYG.min), max: format(PAYG.max) })}
      </p>
      {pro && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border bg-muted px-3 py-2 text-sm">
          <p>
            {t('proOffer', {
              plan: pro.label,
              credits: format(pro.monthlyCredits),
              price: format(pro.priceCents / 100, {
                style: 'currency',
                currency: rate.currency.toUpperCase(),
                minimumFractionDigits: pro.priceCents % 100 === 0 ? 0 : 2,
              }),
            })}
          </p>
          <Button variant="outline" size="sm" asChild>
            {/* A plain link: a router navigation does not set :target, which outlines the Pro card. */}
            <a
              href={`/credits${next ? `?next=${encodeURIComponent(next)}` : ''}#pro`}
              onClick={() => captureProOfferClick(credits)}
            >
              {t('proOfferCta', { plan: pro.label })}
            </a>
          </Button>
        </div>
      )}
      <BuyButton
        label={isValid ? t('buyAmount', { credits: format(credits) }) : t('buy')}
        body={{
          plan: 'payg',
          next,
          ...(inlineQuality ? { inline: true, quality: inlineQuality } : {}),
          credits,
          expectedAmountCents: topupAmountCents(credits, rate),
          expectedCurrency: rate.currency,
        }}
        pricingVariant={pricingVariant}
        variant={buttonVariant}
        disabled={!isValid}
      />
    </div>
  );
}
