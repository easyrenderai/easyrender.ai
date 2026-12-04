import { Coins } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// The balance in the app top bar, next to the language switch. It links to Credits. The label is
// already translated and spelled out for screen readers; the pill itself is the coin and the number.
export function CreditsPill({ label, value }: { label: string; value: string }) {
  return (
    <Button
      variant="secondary"
      size="sm"
      className="rounded-full px-2.5"
      data-slot="credits-pill"
      asChild
    >
      <Link href="/credits" aria-label={label} title={label}>
        <Coins aria-hidden />
        <span className="font-mono tabular-nums">{value}</span>
      </Link>
    </Button>
  );
}
