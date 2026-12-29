import { AppError, unsubscribeMailing } from '@easyrender/core';
import { mailingResponse, unsubscribeToken } from '@/lib/mailing-http';

export const POST = (request: Request) =>
  mailingResponse(async () => {
    if (!(await unsubscribeMailing(await unsubscribeToken(request))))
      throw new AppError('This link is invalid', 400, 'invalid_token');
    return Response.json({ unsubscribed: true });
  });
