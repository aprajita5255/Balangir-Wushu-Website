const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export { WEEKDAYS, MONTH_NAMES };

export function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function eventSpansDate(event, isoDate) {
  if (!event.startDate) return false;
  const end = event.endDate || event.startDate;
  return isoDate >= event.startDate && isoDate <= end;
}

export function getMonthCells(cursorDate, filteredEvents) {
  const year = cursorDate.getFullYear();
  const month = cursorDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) {
    cells.push({ empty: true, key: `empty-${i}` });
  }
  for (let d = 1; d <= totalDays; d += 1) {
    const dateObj = new Date(year, month, d);
    const iso = toIsoDate(dateObj);
    const dayEvents = filteredEvents.filter((ev) => eventSpansDate(ev, iso));
    cells.push({
      empty: false,
      key: iso,
      day: d,
      iso,
      dayEvents,
    });
  }
  return cells;
}

export function getWeekCells(cursorDate, filteredEvents) {
  const start = new Date(cursorDate);
  start.setDate(cursorDate.getDate() - cursorDate.getDay());
  return Array.from({ length: 7 }, (_, idx) => {
    const dateObj = new Date(start);
    dateObj.setDate(start.getDate() + idx);
    const iso = toIsoDate(dateObj);
    return {
      key: iso,
      day: dateObj.getDate(),
      weekday: WEEKDAYS[dateObj.getDay()],
      monthShort: MONTH_NAMES[dateObj.getMonth()].slice(0, 3),
      iso,
      dayEvents: filteredEvents.filter((ev) => eventSpansDate(ev, iso)),
    };
  });
}

export function getActiveDateEvents(filteredEvents, hoveredDate) {
  if (!hoveredDate) return [];
  return filteredEvents.filter((ev) => eventSpansDate(ev, hoveredDate));
}

export function shiftPeriod(dir, viewMode, cursorDate) {
  if (viewMode === 'Week') {
    const next = new Date(cursorDate);
    next.setDate(cursorDate.getDate() + dir * 7);
    return next;
  }
  return new Date(cursorDate.getFullYear(), cursorDate.getMonth() + dir, 1);
}
