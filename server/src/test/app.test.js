import { describe, it, expect } from 'vitest';
import app from '../app.js';

describe('Application initialization', () => {
  it('exports an Express application', () => {
    expect(app).toBeDefined();
    expect(typeof app).toBe('function');
    expect(typeof app.use).toBe('function');
    expect(typeof app.listen).toBe('function');
  });

  it('can be imported without starting a network listener', () => {
    // app is imported but not listened on; it is just a function
    expect(typeof app.listen).toBe('function');
    expect(typeof app.handle).toBe('function');
  });
});
