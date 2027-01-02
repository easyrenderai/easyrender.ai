import { randomUUID } from 'node:crypto';
import {
  ApiRateLimitError,
  AppError,
  asCapacityError,
  bearerToken,
  isRetryable,
} from '@easyrender/core';
import { errorResponse } from './http';
import { requestOrigin } from './request-origin';

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
  'access-control-allow-headers': 'authorization, content-type, idempotency-key',
  'access-control-expose-headers': 'retry-after, x-request-id',
  'access-control-max-age': '86400',
};

export const apiOptions = () => new Response(null, { status: 204, headers: CORS });

export async function apiHandle(request: Request, action: () => Promise<Response>) {
  const requestId = randomUUID();
  let response: Response;
  try {
    const origin = request.headers.get('origin');
    if (
      origin &&
      origin !== requestOrigin(request) &&
      !['GET', 'HEAD'].includes(request.method) &&
      !bearerToken(request.headers)
    ) {
      throw new AppError('Cross-origin API calls require a bearer key', 403, 'unauthorized_origin');
    }
    response = await action();
  } catch (error) {
    const failed = errorResponse(error, requestId);
    const body = await failed.json();
    const retryable = isRetryable(asCapacityError(error));
    response = Response.json(
      { ...body, request_id: requestId, retryable },
      { status: failed.status },
    );
    const retryAfter = failed.headers.get('retry-after');
    if (retryAfter) response.headers.set('retry-after', retryAfter);
    else if (error instanceof ApiRateLimitError)
      response.headers.set('retry-after', String(error.retryAfter));
    else if (response.status === 429) response.headers.set('retry-after', '60');
  }
  for (const [key, value] of Object.entries(CORS)) response.headers.set(key, value);
  response.headers.set('x-request-id', requestId);
  if (!response.headers.has('cache-control')) response.headers.set('cache-control', 'no-store');
  return response;
}
