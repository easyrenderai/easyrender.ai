'use client';
import type { AdminCustomer } from '@easyrender/core/admin-analytics';
import { NotebookPen } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { type ContactFormState, saveCustomerContact } from '@/lib/admin-analytics/customer-actions';

const STATUSES = ['none', 'to_contact', 'contacted', 'snoozed'] as const;

/** Flag a customer to contact and keep a private note; admin-only, saved on the server. */
export function ContactDialog({ customer }: { customer: AdminCustomer }) {
  const t = useTranslations('AdminCustomers');
  const [isOpen, setOpen] = useState(false);
  const [state, action, isPending] = useActionState<ContactFormState, FormData>(
    async (previous, form) => {
      const next = await saveCustomerContact(previous, form);
      if (next.result === 'saved') setOpen(false);
      return next;
    },
    { result: 'idle', at: 0 },
  );
  const status = customer.contact?.status ?? 'none';
  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={customer.contact ? 'secondary' : 'ghost'} size="sm">
          <NotebookPen />
          {t(`contactStatus.${status}`)}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('contactTitle')}</DialogTitle>
          <DialogDescription className="break-all">{customer.email}</DialogDescription>
        </DialogHeader>
        <form action={action} className="space-y-4">
          <Input type="hidden" name="userId" value={customer.id} />
          <RadioGroup name="status" defaultValue={status} aria-label={t('contactStatusLabel')}>
            {STATUSES.map((value) => (
              <RadioGroupItem key={value} value={value}>
                {t(`contactStatus.${value}`)}
              </RadioGroupItem>
            ))}
          </RadioGroup>
          <div className="space-y-2">
            <Label htmlFor={`note-${customer.id}`}>{t('privateNote')}</Label>
            <Textarea
              id={`note-${customer.id}`}
              name="note"
              defaultValue={customer.contact?.note ?? ''}
              maxLength={2000}
              rows={4}
            />
          </div>
          {customer.contact?.lastContactedAt && (
            <p className="text-xs tabular-nums text-muted-foreground">
              {t('lastContacted', { date: customer.contact.lastContactedAt.slice(0, 10) })}
            </p>
          )}
          {state.result === 'error' && (
            <p role="alert" className="text-sm text-destructive">
              {t('saveError')}
            </p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {t('save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
