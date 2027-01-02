'use client';

import {
  type BuildQuality,
  type PricingVariant,
  packFor,
  rendersFor,
  topupAmountCents,
  type topupPricing,
} from '@easyrender/harness/pricing';
import { Box, ChevronDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { BuyButton } from '@/components/buy-button';
import { PaygPicker } from '@/components/payg-picker';
import { Button } from '@/components/ui/button';
import { paygCheckoutBody } from '@/lib/payg-checkout';
import { formatCount, formatMoney } from '@/lib/price-format';
import { cn } from '@/lib/utils';

/**
 * The build button of an owner who is short of credits: one press opens checkout for the smallest
 * pack that covers this model, at the price on the button. The other packs stay one press away.
 */
export function BuildCheckout({
  renderId,
  quality,
  creditsPerModel,
  owed,
  balance,
  packs,
  onBlocked,
}: {
  renderId: string;
  quality: BuildQuality;
  /** What a whole model costs at this quality; `owed` is less when part of this one is paid. */
  creditsPerModel: number;
  owed: number;
  balance: number;
  packs: { variant: PricingVariant; rate: ReturnType<typeof topupPricing> };
  /** The owner asked for the model, or for other packs, without the credits for it. */
  onBlocked: () => void;
}) {
  const t = useTranslations('Render.buildCheckout');
  const locale = useLocale();
  const [isPacksOpen, setIsPacksOpen] = useState(false);
  const { variant, rate } = packs;
  const credits = packFor(owed - balance, variant);
  const cents = topupAmountCents(credits, rate);
  const price = formatMoney(locale, cents / 100, rate.currency, {
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  });
  const next = `/r/${renderId}`;
  return (
    <>
      <p className="text-sm text-pretty text-muted-foreground">
        {t('pack', {
          price,
          credits: formatCount(locale, credits),
          // Models of this quality left to make once this one is paid for.
          more: rendersFor(balance + credits - owed, creditsPerModel),
        })}
      </p>
      <div className="space-y-1">
        <BuyButton
          size="lg"
          icon={<Box />}
          label={t('buy', { price })}
          body={paygCheckoutBody({
            credits,
            rate,
            next,
            inlineQuality: quality,
            isBuilding: true,
          })}
          pricingVariant={variant}
          onStart={onBlocked}
        />
        <Button
          variant="ghost"
          className="w-full text-muted-foreground"
          aria-expanded={isPacksOpen}
          aria-controls="build-packs"
          onClick={() => {
            if (!isPacksOpen) onBlocked();
            setIsPacksOpen(!isPacksOpen);
          }}
        >
          {t('otherAmounts')}
          <ChevronDown
            className={cn(
              'transition-transform motion-reduce:transition-none',
              isPacksOpen && 'rotate-180',
            )}
          />
        </Button>
      </div>
      {isPacksOpen && (
        <div id="build-packs" className="rounded-lg border p-3">
          <PaygPicker
            next={next}
            inlineQuality={quality}
            pricingVariant={variant}
            currency={rate.currency}
            rate={rate}
            buttonVariant="outline"
          />
        </div>
      )}
    </>
  );
}
