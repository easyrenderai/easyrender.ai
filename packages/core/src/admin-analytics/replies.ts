import { db } from '@easyrender/db';

/** Newest replies read for one page of customers. */
const REPLY_LIMIT = 200;

export type CustomerReplyView = {
  id: string;
  receivedAt: string;
  subject: string;
  /** Null when only the mailbox has the text. */
  body: string | null;
};

/**
 * Admin-only read: what these people wrote to us, newest first, by the id they are listed with. A
 * reply from a buyer without an account belongs to whoever has that address now.
 */
export async function loadCustomerReplies(
  people: { id: string; email: string }[],
): Promise<Map<string, CustomerReplyView[]>> {
  if (!people.length) return new Map();
  const emailOf = (person: { email: string }) => person.email.trim().toLowerCase();
  const rows = await db().customerReply.findMany({
    where: {
      OR: [
        { userId: { in: people.map(({ id }) => id) } },
        { userId: null, email: { in: people.map(emailOf) } },
      ],
    },
    orderBy: { receivedAt: 'desc' },
    take: REPLY_LIMIT,
  });
  return new Map(
    people.map((person) => [
      person.id,
      rows
        .filter((row) => (row.userId ? row.userId === person.id : row.email === emailOf(person)))
        .map(({ id, receivedAt, subject, body }) => ({
          id,
          receivedAt: receivedAt.toISOString(),
          subject,
          body,
        })),
    ]),
  );
}
