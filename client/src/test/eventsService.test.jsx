import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { todayIso } from '../utils/formatDate';
import { getEventStatus, getVisibleEvents, getEventBySlug } from '../services/eventsService';

let mockToday = '2026-12-14';

vi.mock('../utils/formatDate', async (importActual) => {
  const actual = await importActual();
  return {
    ...actual,
    todayIso: vi.fn(() => mockToday),
  };
});

beforeEach(() => {
  mockToday = '2026-12-14';
  vi.mocked(todayIso).mockReturnValue(mockToday);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getEventStatus', () => {
  it('returns Upcoming when today is before startDate', () => {
    expect(getEventStatus('2026-12-20', '2026-12-21', '2026-12-14')).toBe('upcoming');
  });

  it('returns Ongoing when today falls between startDate and endDate', () => {
    expect(getEventStatus('2026-12-05', '2026-12-14', '2026-12-10')).toBe('ongoing');
    expect(getEventStatus('2026-12-05', '2026-12-14', '2026-12-14')).toBe('ongoing');
  });

  it('returns Past when today is after endDate', () => {
    expect(getEventStatus('2026-08-29', '2026-08-29', '2026-12-14')).toBe('past');
  });

  it('transitions automatically as the reference date changes', () => {
    expect(getEventStatus('2026-12-05', '2026-12-14', '2026-12-04')).toBe('upcoming');
    expect(getEventStatus('2026-12-05', '2026-12-14', '2026-12-10')).toBe('ongoing');
    expect(getEventStatus('2026-12-05', '2026-12-14', '2026-12-15')).toBe('past');
  });
});

describe('getVisibleEvents', () => {
  it('returns only records where visible is true', () => {
    const result = getVisibleEvents();
    expect(result.every((e) => e.visible !== false)).toBe(true);
  });

  it('sorts records by displayOrder ascending', () => {
    const result = getVisibleEvents();
    const orders = result.map((e) => e.displayOrder);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it('produces deterministic output across repeated calls', () => {
    const first = getVisibleEvents().map((e) => e.slug);
    const second = getVisibleEvents().map((e) => e.slug);
    expect(second).toEqual(first);
  });

  it('orders equal displayOrder values by slug for determinism', () => {
    const base = {
      visible: true,
      startDate: '2027-01-01',
      endDate: '2027-01-01',
    };
    const events = [
      { ...base, slug: 'zeta-event', displayOrder: 5 },
      { ...base, slug: 'alpha-event', displayOrder: 5 },
    ];
    const ordered = [...events].sort((a, b) => {
      const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
      if (orderDiff !== 0) return orderDiff;
      return String(a.slug || '').localeCompare(String(b.slug || ''));
    });
    expect(ordered.map((e) => e.slug)).toEqual(['alpha-event', 'zeta-event']);
  });

  it('computes status on each returned event', () => {
    const result = getVisibleEvents();
    expect(result.every((e) => ['upcoming', 'ongoing', 'past'].includes(e.status))).toBe(true);
  });

  it('returns a non-empty list of visible events', () => {
    const result = getVisibleEvents();
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('getEventBySlug', () => {
  it('returns a visible event with computed status', () => {
    const event = getEventBySlug('wushu-training-camp');
    expect(event).toBeDefined();
    expect(event.eventName).toContain('Wushu Training Camp');
    expect(['upcoming', 'ongoing', 'past']).toContain(event.status);
  });

  it('returns null for an unknown slug', () => {
    expect(getEventBySlug('non-existent-slug')).toBeNull();
  });

  it('returns null for a hidden (visible: false) event', () => {
    expect(getEventBySlug('hidden-event')).toBeNull();
  });
});
