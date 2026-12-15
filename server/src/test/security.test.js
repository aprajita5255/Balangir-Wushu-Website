import { describe, it, expect, beforeEach, afterEach, beforeAll } from 'vitest';
import { createServer } from 'node:http';

let app;
let server;
let port;
let baseUrl;

beforeAll(async () => {
  process.env.CLIENT_URL = 'http://localhost:5173';
  const mod = await import('../app.js');
  app = mod.default;
});

beforeEach(async () => {
  server = createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  port = server.address().port;
  baseUrl = `http://localhost:${port}`;
});

afterEach(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  return {
    status: res.status,
    headers: res.headers,
    json: async () => res.json(),
    text: async () => res.text(),
  };
}

describe('Health endpoint', () => {
  it('returns status ok and database connection state', async () => {
    const res = await request('/api/health');
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.status).toBe('ok');
    expect(['connected', 'disconnected']).toContain(body.db);
  });
});

describe('CORS configuration', () => {
  it('allows requests from the configured frontend origin', async () => {
    const res = await request('/api/health', {
      headers: { Origin: 'http://localhost:5173' },
    });
    expect(res.headers.get('access-control-allow-origin')).toBe('http://localhost:5173');
  });

  it('does not grant CORS to unapproved origins', async () => {
    const res = await request('/api/health', {
      headers: { Origin: 'https://evil.example.com' },
    });
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
  });
});

describe('Request body size limit', () => {
  it('accepts valid JSON requests under 100 KB', async () => {
    const small = { message: 'hello' };
    const res = await request('/api/health', {
      method: 'POST',
      body: JSON.stringify(small),
    });
    expect(res.status).not.toBe(413);
  });

  it('rejects JSON requests exceeding 100 KB', async () => {
    const big = 'x'.repeat(150 * 1024);
    const res = await request('/api/health', {
      method: 'POST',
      body: JSON.stringify({ data: big }),
    });
    expect(res.status).toBe(413);
  });
});

describe('Error handling', () => {
  it('returns 404 for unknown routes without stack traces', async () => {
    const res = await request('/nonexistent');
    const body = await res.json();
    expect(res.status).toBe(404);
    expect(body.status).toBe('error');
    expect(body.stack).toBeUndefined();
  });

  it('does not expose internal stack traces in error responses', async () => {
    const res = await request('/nonexistent');
    const text = await res.text();
    expect(text).not.toContain('at ');
    expect(text).not.toContain('StackTrace');
  });
});
