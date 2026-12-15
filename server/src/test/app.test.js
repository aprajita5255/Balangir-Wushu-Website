import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { errorHandler } from '../app.js';

describe('Error handler', () => {
  it('does not expose thrown message for 500 errors', async () => {
    const testApp = express();
    testApp.get('/__test-throw', () => {
      throw new Error('secret database connection string');
    });
    testApp.use(errorHandler);

    const res = await request(testApp).get('/__test-throw');

    expect(res.status).toBe(500);
    expect(res.body.status).toBe('error');
    expect(res.body.error).toBe('Internal server error');
    expect(JSON.stringify(res.body)).not.toContain('secret database connection string');
  });

  it('returns err.message for 4xx errors', async () => {
    const testApp = express();
    testApp.get('/__test-client-error', (_req, _res, next) => {
      const err = new Error('Not found');
      err.status = 404;
      next(err);
    });
    testApp.use(errorHandler);

    const res = await request(testApp).get('/__test-client-error');

    expect(res.status).toBe(404);
    expect(res.body.status).toBe('error');
    expect(res.body.error).toBe('Not found');
  });
});
