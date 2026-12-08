import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import { pricingFor } from '@easyrender/harness/pricing';
import { afterAll, describe, expect, it } from 'vitest';
import { loadAdminCustomers, markCustomerContacted, setCustomerContact } from './customers';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Admin integration requires a local scratch database');
  process.env.DATABASE_URL = url;
}
const run = randomUUID();
const ids: string[] = [];
const account = async (label: string, geo_country?: string) => {
  const id = `outreach-${label}-${run}`;
  ids.push(id);
  return db().user.create({
    data: { id, name: 'Ana López', email: `${id}@example.invalid`, geo_country, credits: 40 },
  });
};
const pay = (userId: string, currency = 'eur') =>
  db().purchase.create({
    data: {
      userId,
      stripeSessionId: `cs_${randomUUID()}`,
      packId: 'payg',
      credits: 100,
      amountCents: 1000,
      currency,
      status: 'paid',
      paidAt: new Date(),
    },
  });
const model = (userId: string, prompt: string, notificationLocale?: string) =>
  db().render.create({
    data: { userId, status: 'ready', sourceKey: 'x', prompt, notificationLocale },
  });

describe.skipIf(!url)('buyers in the customers list, against Postgres', () => {
  afterAll(async () => {
    if (!url) return;
    await db().render.deleteMany({ where: { userId: { in: ids } } });
    await db().user.deleteMany({ where: { id: { in: ids } } });
    await db().$disconnect();
  });

  it('reads what buyers paid, built and said, puts the unhappy first and leaves non-buyers out', async () => {
    const happy = await account('happy');
    await pay(happy.id, 'usd');
    const liked = await model(happy.id, 'lámpara');
    await db().modelFeedback.create({ data: { renderId: liked.id, rating: 5 } });
    const unhappy = await account('unhappy', 'MX');
    await pay(unhappy.id);
    await pay(unhappy.id);
    const bad = await model(unhappy.id, 'silla de roble');
    await db().modelFeedback.create({
      data: { renderId: bad.id, rating: 2, reasons: ['shape'], comment: ' las patas ' },
    });
    await model(unhappy.id, 'mesa', 'es');
    const visitor = await account('visitor');
    await model(visitor.id, 'jarrón');

    const listed = await loadAdminCustomers('1', run, 'buyers');
    expect(listed.counts.buyers).toBe(2);
    expect(listed.customers.map((row) => row.id)).toEqual([unhappy.id, happy.id]);
    expect(listed.customers[0]).toMatchObject({
      email: unhappy.email,
      country: 'MX',
      locale: 'es',
      paid: { EUR: 2000 },
      isBuyer: true,
      models: 2,
      feedback: { worstRating: 2, reasons: ['shape'], comments: ['las patas'] },
      piece: 'silla de roble',
      outreach: 'unhappy',
    });
    expect(listed.customers[1]).toMatchObject({ paid: { USD: 1000 }, outreach: 'happy' });
    const all = await loadAdminCustomers('1', run);
    expect(all.customers.find((row) => row.id === visitor.id)).toMatchObject({
      isBuyer: false,
      outreach: null,
      piece: 'jarrón',
    });
  });

  it('marks a buyer contacted when the email is opened, keeping the note', async () => {
    const buyer = await account('contact');
    await pay(buyer.id);
    await setCustomerContact({
      userId: buyer.id,
      adminId: 'admin',
      status: 'to_contact',
      note: 'pidió factura',
    });
    expect(await markCustomerContacted(buyer.id, 'admin')).toBe('saved');
    const [row] = (await loadAdminCustomers('1', buyer.id)).customers;
    expect(row.contact).toMatchObject({ status: 'contacted', note: 'pidió factura' });
    expect(row.contact?.lastContactedAt).not.toBeNull();
    expect(await markCustomerContacted('missing', 'admin')).toBe('not_found');
  });

  it('measures a subscriber on a price-experiment plan against the credits that invoice added', async () => {
    const variant = pricingFor('test').plans.pro.monthlyCredits;
    const subscriber = await account('variant');
    await db().user.update({
      where: { id: subscriber.id },
      data: { subscriptionPlan: 'pro', subscriptionStatus: 'active' },
    });
    await db().purchase.create({
      data: {
        userId: subscriber.id,
        stripeSessionId: `in_${randomUUID()}`,
        packId: 'pro:test',
        credits: variant,
        amountCents: 1000,
        status: 'paid',
        paidAt: new Date(),
      },
    });
    const [row] = (await loadAdminCustomers('1', subscriber.id)).customers;
    expect(row.planCredits).toBe(variant);
  });
});
