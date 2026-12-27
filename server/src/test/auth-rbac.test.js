import { describe, it, expect, beforeAll, beforeEach, afterEach } from 'vitest';
import { createServer } from 'node:http';
import jwt from 'jsonwebtoken';
import { generateToken, getJwtSecret, verifyToken } from '../middleware/auth.middleware.js';
import { requirePermission, requirePlatformAdmin } from '../middleware/rbac.middleware.js';
import { crudFactory } from '../controllers/crud.factory.js';

let app;
let server;
let baseUrl;

beforeAll(async () => {
  process.env.CLIENT_URL = 'http://localhost:5173';
  process.env.JWT_SECRET = 'test-only-jwt-secret-key-at-least-32-chars';
  const mod = await import('../app.js');
  app = mod.default;
});

beforeEach(async () => {
  server = createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

afterEach(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function req(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  return { status: res.status, json: async () => res.json() };
}

describe('Authentication & Password Recovery Security', () => {
  it('blocks public self-registration with 403', async () => {
    const res = await req('/api/admin/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name: 'Attacker', email: 'a@b.com', password: 'password123' }),
    });
    expect(res.status).toBe(403);
  });

  it('requires JWT_SECRET to be configured and signs/verifies tokens consistently', () => {
    const prev = process.env.JWT_SECRET;
    const token = generateToken('507f1f77bcf86cd799439011');
    const decoded = verifyToken(token);
    expect(decoded.userId).toBe('507f1f77bcf86cd799439011');

    delete process.env.JWT_SECRET;
    expect(() => getJwtSecret()).toThrow('JWT_SECRET');
    process.env.JWT_SECRET = prev;
  });

  it('rejects missing credentials on login and clears cookie on logout', async () => {
    const loginRes = await req('/api/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: '', password: '' }),
    });
    expect(loginRes.status).toBe(400);

    const logoutRes = await fetch(`${baseUrl}/api/admin/auth/logout`, { method: 'POST' });
    expect(logoutRes.status).toBe(200);
    const setCookie = logoutRes.headers.get('set-cookie') || '';
    expect(setCookie).toContain('bdwa_token=');
  });

  it('rejects unauthenticated requests to protected admin routes', async () => {
    for (const path of [
      '/api/admin/users',
      '/api/admin/roles',
      '/api/admin/news',
      '/api/admin/settings',
    ]) {
      const res = await req(path);
      expect(res.status).toBe(401);
    }
  });

  it('rejects invalid or expired JWT cookies', async () => {
    const expired = jwt.sign({ userId: '507f1f77bcf86cd799439011' }, process.env.JWT_SECRET, {
      expiresIn: -10,
    });
    const res = await req('/api/admin/users', {
      headers: { Cookie: `bdwa_token=${expired}` },
    });
    expect(res.status).toBe(401);
  });

  it('returns 503 on forgot-password when SMTP is not configured', async () => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    const res = await req('/api/admin/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@example.org' }),
    });
    expect(res.status).toBe(503);
  });

  it('rejects weak or mismatched passwords on reset-password', async () => {
    const shortRes = await req('/api/admin/auth/reset-password/some-token', {
      method: 'POST',
      body: JSON.stringify({ password: '123', confirmPassword: '123' }),
    });
    expect(shortRes.status).toBe(400);

    const mismatchRes = await req('/api/admin/auth/reset-password/some-token', {
      method: 'POST',
      body: JSON.stringify({ password: 'password123', confirmPassword: 'password456' }),
    });
    expect(mismatchRes.status).toBe(400);
  });
});

describe('RBAC & Permission Boundaries', () => {
  it('blocks non-Platform-Admin from look and Platform Admin routes', async () => {
    const assocUser = {
      isPlatformAdmin: false,
      role: { permissions: [{ page: 'news', actions: ['view', 'create'] }] },
    };
    const nextLook = [];
    await requirePermission('look', 'view')({ user: assocUser }, {}, (e) => nextLook.push(e));
    expect(nextLook[0]?.statusCode).toBe(403);

    const nextPlatform = [];
    requirePlatformAdmin({ user: assocUser }, {}, (e) => nextPlatform.push(e));
    expect(nextPlatform[0]?.statusCode).toBe(403);
  });

  it('enforces granular CRUD permissions and grants Platform Admin full access', async () => {
    const editorUser = {
      isPlatformAdmin: false,
      role: { permissions: [{ page: 'news', actions: ['view'] }] },
    };
    const nextDeny = [];
    await requirePermission('news', 'delete')({ user: editorUser }, {}, (e) => nextDeny.push(e));
    expect(nextDeny[0]?.statusCode).toBe(403);

    const platformUser = { isPlatformAdmin: true };
    const nextAllow = [];
    await requirePermission('look', 'edit')({ user: platformUser }, {}, (e) => nextAllow.push(e));
    expect(nextAllow[0]).toBeUndefined();
  });

  it('does not expose DELETE on Navbar/One entities or PATCH on visitor submissions', async () => {
    const { default: navbarRouter } = await import('../routes/admin/navbar.routes.js');
    const hasDelete = navbarRouter.stack.some(
      (layer) => layer.route && layer.route.methods && layer.route.methods.delete
    );
    expect(hasDelete).toBe(false);

    const { default: submissionsRouter } = await import('../routes/admin/submissions.routes.js');
    const hasPatch = submissionsRouter.stack.some(
      (layer) => layer.route && layer.route.methods && layer.route.methods.patch
    );
    expect(hasPatch).toBe(false);
  });
});

describe('CMS CRUD Factory Input Validation', () => {
  const FakeModel = {
    schema: { paths: { title: { instance: 'String' }, isVisible: { instance: 'Boolean' } } },
    create: async (doc) => doc,
  };
  const { create, getOne } = crudFactory(FakeModel);

  it('rejects unknown and protected fields on create', async () => {
    const errUnknown = [];
    await create({ body: { title: 'Ok', injectedField: true }, user: { _id: '1' } }, {}, (e) =>
      errUnknown.push(e)
    );
    expect(errUnknown[0]?.statusCode).toBe(400);

    const errProtected = [];
    await create({ body: { title: 'Ok', createdBy: 'attacker' }, user: { _id: '1' } }, {}, (e) =>
      errProtected.push(e)
    );
    expect(errProtected[0]?.statusCode).toBe(400);
  });

  it('rejects invalid MongoDB ObjectIds', async () => {
    const errId = [];
    await getOne({ params: { id: 'not-an-object-id' } }, {}, (e) => errId.push(e));
    expect(errId[0]?.statusCode).toBe(400);
  });
});
