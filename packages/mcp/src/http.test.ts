import { beforeEach, expect, it, vi } from 'vitest';

vi.mock('@easyrender/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/core')>()),
  config: { appUrl: () => 'https://easyrender.ai' },
  reportError: vi.fn(),
  resourceMetadataUrl: () => 'https://easyrender.ai/.well-known/oauth-protected-resource/api/mcp',
}));
const { serveMcpRequest } = await import('./http');
const { reportError } = await import('@easyrender/core');
beforeEach(() => vi.clearAllMocks());
const actor = async () => ({ userId: 'u1' });
it('allows bearer-only browser preflights and exposes OAuth challenges', async () => {
  const preflight = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', {
      method: 'OPTIONS',
      headers: { origin: 'https://client.example' },
    }),
    actor,
  );
  expect(preflight.status).toBe(204);
  expect(preflight.headers.get('access-control-allow-headers')).toContain('authorization');
  expect(preflight.headers.get('access-control-allow-credentials')).toBeNull();
  const unauthorized = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp'),
    async () => null,
  );
  expect(unauthorized.status).toBe(401);
  expect(unauthorized.headers.get('www-authenticate')).toContain('resource_metadata');
  expect(unauthorized.headers.get('access-control-expose-headers')).toContain('www-authenticate');
});
it.each(['null', 'http://untrusted.example', 'https://client.example/path'])(
  'rejects invalid origin %s',
  async (origin) => {
    const resolve = vi.fn(actor);
    const response = await serveMcpRequest(
      new Request('https://easyrender.ai/api/mcp', { method: 'OPTIONS', headers: { origin } }),
      resolve,
    );
    expect(response.status).toBe(403);
    expect(resolve).not.toHaveBeenCalled();
  },
);
it('serves a complete JSON-RPC initialize response before cleanup', async () => {
  const response = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2025-11-25',
          capabilities: {},
          clientInfo: { name: 'test', version: '1' },
        },
      }),
    }),
    actor,
  );
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    id: 1,
    result: { serverInfo: { name: 'easyrender' } },
  });
});
it('declines standalone SSE connections for a stateless JSON server', async () => {
  const response = await serveMcpRequest(new Request('https://easyrender.ai/api/mcp'), actor);
  expect(response.status).toBe(405);
});
it('catches authentication infrastructure failures without leaking details', async () => {
  const response = await serveMcpRequest(new Request('https://easyrender.ai/api/mcp'), async () => {
    throw Error('sensitive db info');
  });
  expect(response.status).toBe(500);
  expect(await response.text()).not.toContain('sensitive');
});

it('returns rate-limit retry information and a generated request identifier', async () => {
  const { ApiRateLimitError } = await import('@easyrender/core');
  const response = await serveMcpRequest(new Request('https://easyrender.ai/api/mcp'), async () => {
    throw new ApiRateLimitError(37);
  });
  expect(response.status).toBe(429);
  expect(response.headers.get('retry-after')).toBe('37');
  expect(response.headers.get('x-request-id')).toMatch(/^[0-9a-f-]{36}$/);
  expect(await response.json()).toMatchObject({
    error: { data: { code: 'rate_limit', status: 429, retryable: true } },
  });
});

it('enforces the HTTP JSON limit before processing oversized input', async () => {
  const response = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: {
          name: 'create_render',
          arguments: { image_base64: 'a'.repeat(4 * 1024 * 1024), content_type: 'image/jpeg' },
        },
      }),
    }),
    actor,
  );
  expect(response.status).toBe(413);
  expect(response.headers.get('x-request-id')).toBeTruthy();
});

it('serves all tools on independent stateless HTTP requests', async () => {
  const response = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        'mcp-protocol-version': '2025-11-25',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} }),
    }),
    actor,
  );
  expect(response.status).toBe(200);
  const body = await response.json();
  expect(body.result.tools).toHaveLength(18);
  expect(body.result.tools).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ name: 'polish_product_view', outputSchema: expect.any(Object) }),
    ]),
  );
});

const postHeaders = {
  'content-type': 'application/json',
  accept: 'application/json, text/event-stream',
};
const post = (body: string, headers: Record<string, string> = postHeaders) =>
  serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', { method: 'POST', headers, body }),
    actor,
  );
it('answers an initialize with no params as invalid params for the same request id', async () => {
  const response = await post(
    JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'initialize', params: {} }),
  );
  const body = await response.json();
  expect(body).toMatchObject({ id: 7, error: { code: -32602, message: 'Invalid params' } });
  expect(JSON.stringify(body.error.data.issues)).toContain('protocolVersion');
  expect(response.headers.get('x-request-id')).toBeTruthy();
  expect(reportError).not.toHaveBeenCalled();
});
it('answers invalid JSON with the parse error as a 400', async () => {
  const response = await post('{bad json');
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({ id: null, error: { code: -32700 } });
  expect(reportError).not.toHaveBeenCalled();
});
it('answers an unsupported content type with 415', async () => {
  const response = await post('{}', { ...postHeaders, 'content-type': 'text/plain' });
  expect(response.status).toBe(415);
  expect(await response.json()).toMatchObject({
    error: { message: expect.stringContaining('Unsupported Media Type') },
  });
  expect(reportError).not.toHaveBeenCalled();
});
it('keeps reporting a genuine internal failure', async () => {
  const response = await serveMcpRequest(new Request('https://easyrender.ai/api/mcp'), async () => {
    throw Error('db down');
  });
  expect(response.status).toBe(500);
  expect(reportError).toHaveBeenCalled();
});

it('answers a retryable 503 and one alert when the database is over its limit', async () => {
  const quota = Object.assign(
    new Error('Database error. Code: `53000`. Message: `exceeded the quota`'),
    { code: 'P2039', meta: { driverAdapterError: { cause: { originalCode: '53000' } } } },
  );
  const response = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', { method: 'POST' }),
    vi.fn().mockRejectedValue(quota),
  );
  expect(response.status).toBe(503);
  expect(response.headers.get('retry-after')).toBe('300');
  expect((await response.json()).error.data).toMatchObject({
    code: 'database_unavailable',
    retryable: true,
  });
  expect(reportError).toHaveBeenCalledTimes(1);
});

it('allows a retry only for a disconnect before MCP dispatch', async () => {
  const resolve = vi.fn().mockRejectedValue(new Error('Connection terminated unexpectedly'));
  const response = await serveMcpRequest(
    new Request('https://easyrender.ai/api/mcp', { method: 'POST' }),
    resolve,
  );
  expect(response.status).toBe(503);
  expect(response.headers.get('retry-after')).toBe('1');
  expect((await response.json()).error.data.retryable).toBe(true);
  expect(resolve).toHaveBeenCalledTimes(1);
});
