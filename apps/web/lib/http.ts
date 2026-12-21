import 'server-only';
import { AppError, asCapacityError, DatabaseCapacityError, reportError } from '@easyrender/core';
import { NextResponse } from 'next/server';

export function errorResponse(thrown: unknown, requestId?: string) {
  const context: Record<string, string> = requestId ? { request_id: requestId } : {};
  // A database over its limit answers 503 with Retry-After, so a webhook sender keeps the event and
  // sends it again instead of reading a 500 as our bug (issue #540).
  const error = asCapacityError(thrown);
  if (error instanceof AppError) {
    // 4xx is the caller's doing. A 502 'upstream' was already reported where it was caught.
    if (error.status >= 500 && error.code !== 'upstream') reportError(error, context);
    const response = NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.status },
    );
    if (error instanceof DatabaseCapacityError)
      response.headers.set('retry-after', String(error.retryAfter));
    return response;
  }
  reportError(error, context);
  return NextResponse.json({ error: 'Something went wrong', code: 'internal' }, { status: 500 });
}

export async function handle(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (error) {
    return errorResponse(error);
  }
}
