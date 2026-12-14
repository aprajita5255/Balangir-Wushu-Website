import { describe, expect, it } from 'vitest';
import {
  toIsoDate,
  eventSpansDate,
  getMonthCells,
  getWeekCells,
  getActiveDateEvents,
  shiftPeriod,
  WEEKDAYS,
  MONTH_NAMES,
} from '../utils/calendarDates';

describe('calendarDates utils', () => {
  const baseEvent = {
    slug: 'test-event',
    startDate: '2026-12-15',
    endDate: '2026-12-17',
    eventName: 'Test Wushu Championship',
  };

  const singleDayEvent = {
    slug: 'single-day',
    startDate: '2026-12-20',
    eventName: 'Single Day Event',
  };

  describe('toIsoDate', () => {
    it('formats a date as YYYY-MM-DD', () => {
      expect(toIsoDate(new Date(2026, 11, 15))).toBe('2026-12-15');
      expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
    });
  });

  describe('eventSpansDate', () => {
    it('returns true when isoDate is within event range', () => {
      expect(eventSpansDate(baseEvent, '2026-12-15')).toBe(true);
      expect(eventSpansDate(baseEvent, '2026-12-16')).toBe(true);
      expect(eventSpansDate(baseEvent, '2026-12-17')).toBe(true);
    });

    it('returns false when isoDate is outside event range', () => {
      expect(eventSpansDate(baseEvent, '2026-12-14')).toBe(false);
      expect(eventSpansDate(baseEvent, '2026-12-18')).toBe(false);
    });

    it('uses startDate as end when endDate is missing', () => {
      expect(eventSpansDate(singleDayEvent, '2026-12-20')).toBe(true);
      expect(eventSpansDate(singleDayEvent, '2026-12-19')).toBe(false);
    });

    it('returns false when event has no startDate', () => {
      expect(eventSpansDate({}, '2026-12-20')).toBe(false);
    });
  });

  describe('getMonthCells', () => {
    it('returns cells with empty leading days', () => {
      const cursor = new Date(2026, 11, 13); // Dec 2026, Dec 1 is a Tuesday
      const cells = getMonthCells(cursor, []);
      // Dec 1 2026 is Tuesday (day index 2), so 2 empty cells
      expect(cells[0].empty).toBe(true);
      expect(cells[1].empty).toBe(true);
      expect(cells[2].empty).toBe(false);
      expect(cells[2].day).toBe(1);
    });

    it('includes total days in month', () => {
      const cursor = new Date(2026, 11, 13); // Dec has 31 days
      const cells = getMonthCells(cursor, []);
      const nonEmpty = cells.filter((c) => !c.empty);
      expect(nonEmpty.length).toBe(31);
    });

    it('associates events to day cells', () => {
      const cursor = new Date(2026, 11, 13);
      const cells = getMonthCells(cursor, [baseEvent]);
      const dec15 = cells.find((c) => c.iso === '2026-12-15');
      expect(dec15.dayEvents.length).toBe(1);
      expect(dec15.dayEvents[0].slug).toBe('test-event');
    });
  });

  describe('getWeekCells', () => {
    it('returns 7 cells', () => {
      const cursor = new Date(2026, 11, 13);
      const cells = getWeekCells(cursor, []);
      expect(cells.length).toBe(7);
    });

    it('includes weekday names', () => {
      const cursor = new Date(2026, 11, 13); // Sunday
      const cells = getWeekCells(cursor, []);
      expect(cells[0].weekday).toBe('Sun');
    });

    it('associates events to week cells', () => {
      const cursor = new Date(2026, 11, 13);
      const cells = getWeekCells(cursor, [baseEvent]);
      const dec15 = cells.find((c) => c.iso === '2026-12-15');
      expect(dec15.dayEvents.length).toBe(1);
    });
  });

  describe('getActiveDateEvents', () => {
    it('returns events spanning the hovered date', () => {
      const events = [baseEvent, singleDayEvent];
      expect(getActiveDateEvents(events, '2026-12-15').length).toBe(1);
      expect(getActiveDateEvents(events, '2026-12-20').length).toBe(1);
      expect(getActiveDateEvents(events, '2026-12-19').length).toBe(0);
    });

    it('returns empty array when hoveredDate is null', () => {
      expect(getActiveDateEvents([baseEvent], null)).toEqual([]);
    });
  });

  describe('shiftPeriod', () => {
    it('moves month by one month', () => {
      const cursor = new Date(2026, 11, 13); // Dec 2026
      const next = shiftPeriod(1, 'Month', cursor);
      expect(next.getMonth()).toBe(0); // Jan
      expect(next.getFullYear()).toBe(2027);
      const prev = shiftPeriod(-1, 'Month', cursor);
      expect(prev.getMonth()).toBe(10); // Nov
    });

    it('moves week by one week', () => {
      const cursor = new Date(2026, 11, 13);
      const next = shiftPeriod(1, 'Week', cursor);
      expect(next.getDate()).toBe(20);
      const prev = shiftPeriod(-1, 'Week', cursor);
      expect(prev.getDate()).toBe(6);
    });
  });

  describe('constants', () => {
    it('exports weekday names', () => {
      expect(WEEKDAYS).toEqual([
        'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat',
      ]);
    });

    it('exports month names', () => {
      expect(MONTH_NAMES).toHaveLength(12);
      expect(MONTH_NAMES[0]).toBe('January');
    });
  });
});
