import { describe, it, expect } from 'vitest';
import { formatDate, parseIsoDate, isValidIsoDate, todayIso } from '../utils/formatDate';

describe('formatDate utility', () => {
  it('formats a YYYY-MM-DD date to long form', () => {
    expect(formatDate('2026-11-18')).toBe('November 18, 2026');
    expect(formatDate('2026-12-20')).toBe('December 20, 2026');
    expect(formatDate('2027-01-10')).toBe('January 10, 2027');
  });

  it('formats a YYYY-MM-DD date to short form', () => {
    expect(formatDate('2026-11-18', { long: false })).toBe('Nov 18, 2026');
    expect(formatDate('2026-12-05', { long: false })).toBe('Dec 5, 2026');
  });

  it('returns empty string for missing date', () => {
    expect(formatDate('')).toBe('');
    expect(formatDate(null)).toBe('');
    expect(formatDate(undefined)).toBe('');
  });

  it('returns the input unchanged for non-ISO strings', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date');
  });

  it('parses a valid ISO date', () => {
    expect(parseIsoDate('2026-11-18')).toEqual({ year: 2026, month: 11, day: 18 });
  });

  it('rejects invalid ISO dates', () => {
    expect(parseIsoDate('2026-13-01')).toBeNull();
    expect(parseIsoDate('2026-11-32')).toBeNull();
    expect(parseIsoDate('not-a-date')).toBeNull();
    expect(parseIsoDate('')).toBeNull();
    expect(parseIsoDate(null)).toBeNull();
  });

  it('validates ISO dates', () => {
    expect(isValidIsoDate('2026-11-18')).toBe(true);
    expect(isValidIsoDate('2026-02-30')).toBe(false);
    expect(isValidIsoDate('')).toBe(false);
  });

  it('todayIso returns a local YYYY-MM-DD string with no timezone shift', () => {
    const result = todayIso();
    expect(/^\d{4}-\d{2}-\d{2}$/.test(result)).toBe(true);
    const now = new Date();
    const expected = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    expect(result).toBe(expected);
  });
});
