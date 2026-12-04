'use client';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import { InfoTip } from '@/components/admin-analytics/info-tip';
import { Button } from '@/components/ui/button';
import { intlLocale } from '@/i18n/config';
import type en from '@/messages/en.json';

export function FirstModelControls({
  campaign,
  unitCostUsd,
  copy,
  definition,
}: {
  campaign: {
    isActive: boolean;
    maxOffers: number;
    hasEnded: boolean;
    canExtend: boolean;
  } | null;
  unitCostUsd: number;
  copy: typeof en.FirstModelAdmin;
  definition: string;
}) {
  const router = useRouter();
  const locale = intlLocale(useLocale());
  const [cap, setCap] = useState(String(campaign?.maxOffers ?? 250));
  const [isBusy, setIsBusy] = useState(false);
  const [hasError, setHasError] = useState(false);
  async function send(body: object) {
    setIsBusy(true);
    setHasError(false);
    try {
      const response = await fetch('/api/admin/experiments/first-model', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        setHasError(true);
        return;
      }
      router.refresh();
    } catch {
      setHasError(true);
    } finally {
      setIsBusy(false);
    }
  }
  return (
    <div className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="flex items-center gap-1 text-sm font-medium">
          {copy.cap}
          <InfoTip label={definition}>{copy.rule}</InfoTip>
        </legend>
        <div className="flex flex-wrap gap-2">
          {[100, 250, 500].map((value) => (
            <Button
              key={value}
              type="button"
              variant={cap === String(value) ? 'default' : 'outline'}
              aria-pressed={cap === String(value)}
              disabled={Boolean(campaign) || isBusy}
              onClick={() => setCap(String(value))}
            >
              {value}
            </Button>
          ))}
        </div>
      </fieldset>
      <p className="text-sm text-muted-foreground">
        {copy.cost.replace(
          '{amount}',
          new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'USD',
            currencyDisplay: 'code',
          }).format(Number(cap) * unitCostUsd),
        )}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => send({ isActive: !campaign?.isActive, maxOffers: Number(cap) })}
          disabled={isBusy || campaign?.hasEnded}
        >
          {isBusy
            ? copy.busy
            : !campaign
              ? copy.start
              : campaign.isActive
                ? copy.pause
                : copy.resume}
        </Button>
        {campaign?.canExtend && (
          <Button variant="outline" onClick={() => send({ extendDays: 7 })} disabled={isBusy}>
            {copy.extend}
          </Button>
        )}
      </div>
      {hasError && (
        <p role="alert" className="text-sm text-destructive">
          {copy.error}
        </p>
      )}
    </div>
  );
}
