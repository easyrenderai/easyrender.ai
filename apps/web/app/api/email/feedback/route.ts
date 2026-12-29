import { AppError, optOutOfFeedback } from '@easyrender/core';
import { mailingResponse, unsubscribeToken } from '@/lib/mailing-http';

// POST only: mail scanners open every link, so a GET must never opt anyone out.
export const POST = (request: Request) =>
  mailingResponse(async () => {
    if (!(await optOutOfFeedback(await unsubscribeToken(request))))
      throw new AppError('This link is invalid', 400, 'invalid_token');
    return Response.json({ unsubscribed: true });
  });
