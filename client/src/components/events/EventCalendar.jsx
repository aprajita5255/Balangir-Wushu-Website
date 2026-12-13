import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDAR_CONFIG } from '../../data/eventsData';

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

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function eventSpansDate(event, isoDate) {
  if (!event.startDate) return false;
  const end = event.endDate || event.startDate;
  return isoDate >= event.startDate && isoDate <= end;
}

export default function EventCalendar({ events = [] }) {
  const [viewMode, setViewMode] = useState(CALENDAR_CONFIG.startingView); // Month | Week | List
  const [statusFilter, setStatusFilter] = useState(CALENDAR_CONFIG.startingFilter); // All | Upcoming | Past
  const [cursorDate, setCursorDate] = useState(() => new Date(2026, 11, 13)); // Dec 2026
  const [hoveredDate, setHoveredDate] = useState('2026-12-20');

  const filteredEvents = useMemo(() => {
    if (statusFilter === 'Upcoming') {
      return events.filter((e) => e.status === 'upcoming' || e.status === 'present');
    }
    if (statusFilter === 'Past') {
      return events.filter((e) => e.status === 'past');
    }
    return events;
  }, [events, statusFilter]);

  const monthCells = useMemo(() => {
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
  }, [cursorDate, filteredEvents]);

  const weekCells = useMemo(() => {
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
  }, [cursorDate, filteredEvents]);

  const activeDateEvents = useMemo(() => {
    if (!hoveredDate) return [];
    return filteredEvents.filter((ev) => eventSpansDate(ev, hoveredDate));
  }, [filteredEvents, hoveredDate]);

  const primaryPreviewEvent = activeDateEvents[0] || filteredEvents[0] || null;

  const shiftPeriod = (dir) => {
    setCursorDate((prev) => {
      if (viewMode === 'Week') {
        const next = new Date(prev);
        next.setDate(prev.getDate() + dir * 7);
        return next;
      }
      return new Date(prev.getFullYear(), prev.getMonth() + dir, 1);
    });
  };

  if (!CALENDAR_CONFIG.showCalendar) return null;

  return (
    <section
      id="event-calendar"
      aria-labelledby="event-calendar-heading"
      className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            SCHEDULE &amp; DATES
          </span>
          <h2
            id="event-calendar-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide"
          >
            {CALENDAR_CONFIG.calendarHeading.toUpperCase()}
          </h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {CALENDAR_CONFIG.shortInstruction}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Calendar status filter"
          >
            {['All', 'Upcoming', 'Past'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                aria-pressed={statusFilter === f}
                className={`px-3.5 py-1.5 rounded-full border text-label-sm uppercase tracking-wider transition-colors ${
                  statusFilter === f
                    ? 'border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface'
                    : 'border-crimson-outline bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Calendar view mode">
            {['Month', 'Week', 'List'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                aria-pressed={viewMode === mode}
                className={`px-3.5 py-1.5 rounded-sm border text-label-sm uppercase tracking-wider transition-colors ${
                  viewMode === mode
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-primary'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Calendar Surface */}
        <div className="lg:col-span-7 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4">
          {viewMode !== 'List' && (
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => shiftPeriod(-1)}
                aria-label="Previous period"
                className="w-9 h-9 rounded-full border border-crimson-outline flex items-center justify-center hover:bg-primary/15"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {MONTH_NAMES[cursorDate.getMonth()]} {cursorDate.getFullYear()}
              </span>
              <button
                type="button"
                onClick={() => shiftPeriod(1)}
                aria-label="Next period"
                className="w-9 h-9 rounded-full border border-crimson-outline flex items-center justify-center hover:bg-primary/15"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          )}

          {viewMode === 'Month' && (
            <>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="py-1 text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {monthCells.map((cell) => {
                  if (cell.empty) {
                    return <div key={cell.key} className="h-12 sm:h-14" aria-hidden="true" />;
                  }
                  const hasEvents = cell.dayEvents.length > 0;
                  const isSelected = hoveredDate === cell.iso;
                  return (
                    <button
                      key={cell.key}
                      type="button"
                      data-calendar-date={cell.iso}
                      aria-label={`${cell.iso}${hasEvents ? ` — ${cell.dayEvents[0].eventName}` : ''}`}
                      onMouseEnter={() => {
                        if (hasEvents) setHoveredDate(cell.iso);
                      }}
                      onFocus={() => {
                        if (hasEvents) setHoveredDate(cell.iso);
                      }}
                      onClick={() => setHoveredDate(cell.iso)}
                      className={`h-12 sm:h-14 rounded-sm border flex flex-col items-center justify-center gap-0.5 text-body-sm transition-colors ${
                        isSelected && hasEvents
                          ? 'border-primary bg-primary text-on-primary font-semibold'
                          : hasEvents
                            ? 'border-crimson-outline bg-primary/15 text-light-on-surface dark:text-dark-on-surface font-semibold hover:border-primary'
                            : isSelected
                              ? 'border-primary text-light-on-surface dark:text-dark-on-surface'
                              : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-outline dark:hover:border-dark-outline'
                      }`}
                    >
                      <span>{cell.day}</span>
                      {hasEvents && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : 'bg-primary'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {viewMode === 'Week' && (
            <div className="grid grid-cols-7 gap-2">
              {weekCells.map((cell) => {
                const hasEvents = cell.dayEvents.length > 0;
                const isSelected = hoveredDate === cell.iso;
                return (
                  <button
                    key={cell.key}
                    type="button"
                    data-calendar-date={cell.iso}
                    onMouseEnter={() => {
                      if (hasEvents) setHoveredDate(cell.iso);
                    }}
                    onFocus={() => {
                      if (hasEvents) setHoveredDate(cell.iso);
                    }}
                    onClick={() => setHoveredDate(cell.iso)}
                    className={`p-3 rounded-sm border flex flex-col items-center gap-1 text-center ${
                      isSelected && hasEvents
                        ? 'border-primary bg-primary text-on-primary'
                        : hasEvents
                          ? 'border-crimson-outline bg-primary/15'
                          : 'border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    <span className="text-label-sm uppercase">{cell.weekday}</span>
                    <span className="font-title text-title-md">
                      {cell.day} {cell.monthShort}
                    </span>
                    <span className="text-[11px] opacity-80">
                      {hasEvents ? `${cell.dayEvents.length} event` : '—'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {viewMode === 'List' && (
            <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {filteredEvents.map((ev) => (
                <button
                  key={ev.slug}
                  type="button"
                  onMouseEnter={() => setHoveredDate(ev.startDate)}
                  onFocus={() => setHoveredDate(ev.startDate)}
                  onClick={() => setHoveredDate(ev.startDate)}
                  className="py-3 px-2 text-left flex items-center justify-between gap-4 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high rounded-sm transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {ev.eventName}
                    </span>
                    <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {ev.dateLabel} · {ev.venue}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full border border-crimson-outline text-label-sm uppercase shrink-0">
                    {ev.statusLabel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Event Information Frame */}
        <aside
          id="calendar-event-info-frame"
          aria-label="Event Information Frame"
          aria-live="polite"
          className="lg:col-span-5 rounded-md border border-crimson-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              EVENT INFORMATION FRAME
            </span>
            {hoveredDate && (
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {hoveredDate}
              </span>
            )}
          </div>

          {activeDateEvents.length > 0 ? (
            <div className="flex flex-col gap-4">
              {activeDateEvents.map((ev) => (
                <div key={ev.slug} className="flex flex-col gap-3">
                  <img
                    src={ev.poster}
                    alt={ev.eventName}
                    className="w-full h-44 object-cover rounded-sm border border-light-outline-variant dark:border-dark-outline-variant"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-0.5 rounded-full border border-crimson-outline bg-primary/15 text-label-sm uppercase">
                      {ev.eventType}
                    </span>
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {ev.statusLabel}
                    </span>
                  </div>
                  <h3 className="font-title text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {ev.eventName}
                  </h3>
                  <div className="flex flex-col gap-1 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span>{ev.dateLabel}</span>
                    <span>{ev.venue}</span>
                  </div>
                  <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {ev.shortDescription}
                  </p>
                  <Link
                    to={`/events/${ev.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary text-label-md font-medium hover:opacity-90 w-fit"
                  >
                    <span>View Event Details</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3 py-4">
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No BDWA event scheduled on {hoveredDate}. Hover or select a highlighted date on the
                calendar to preview its details.
              </p>
              {primaryPreviewEvent && (
                <button
                  type="button"
                  onClick={() => {
                    const [y, m, d] = primaryPreviewEvent.startDate.split('-').map(Number);
                    setCursorDate(new Date(y, m - 1, d));
                    setHoveredDate(primaryPreviewEvent.startDate);
                  }}
                  className="px-4 py-2 rounded-full border border-crimson-outline text-label-md hover:bg-primary/15 w-fit"
                >
                  Jump to Next Highlighted Event
                </button>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
