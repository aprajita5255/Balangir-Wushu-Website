import { useMemo, useState } from 'react';
import { getCalendarConfig } from '../../services/events';
import { todayIso } from '../../utils/formatDate';
import { CalendarHeader } from './CalendarHeader';
import { CalendarMonthView } from './CalendarMonthView';
import { CalendarWeekView } from './CalendarWeekView';
import { CalendarListView } from './CalendarListView';
import { CalendarEventInfoFrame } from './CalendarEventInfoFrame';

export default function EventCalendar({ events = [] }) {
  const calendarConfig = getCalendarConfig();
  const [viewMode, setViewMode] = useState(calendarConfig.startingView);
  const [statusFilter, setStatusFilter] = useState(calendarConfig.startingFilter);

  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const sortedUpcoming = [...upcomingEvents].sort((a, b) =>
    String(a.startDate || '').localeCompare(String(b.startDate || ''))
  );
  const initialHoveredDate = sortedUpcoming[0] ? sortedUpcoming[0].startDate : null;

  const [cursorDate, setCursorDate] = useState(() => new Date(todayIso()));
  const [hoveredDate, setHoveredDate] = useState(initialHoveredDate);

  const filteredEvents = useMemo(() => {
    if (statusFilter === 'Upcoming') {
      return events.filter((e) => e.status === 'upcoming' || e.status === 'ongoing');
    }
    if (statusFilter === 'Past') {
      return events.filter((e) => e.status === 'past');
    }
    return events;
  }, [events, statusFilter]);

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

  if (!calendarConfig.showCalendar) return null;

  const viewProps = {
    filteredEvents,
    cursorDate,
    hoveredDate,
    shiftPeriod,
    setHoveredDate,
  };

  return (
    <section
      id="event-calendar"
      aria-labelledby="event-calendar-heading"
      className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6"
    >
      <CalendarHeader
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {viewMode === 'Month' && <CalendarMonthView {...viewProps} />}
        {viewMode === 'Week' && <CalendarWeekView {...viewProps} />}
        {viewMode === 'List' && <CalendarListView {...viewProps} />}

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
          <CalendarEventInfoFrame
            hoveredDate={hoveredDate}
            activeDateEvents={filteredEvents.filter((ev) => {
              if (!ev.startDate) return false;
              const end = ev.endDate || ev.startDate;
              return hoveredDate >= ev.startDate && hoveredDate <= end;
            })}
            setCursorDate={setCursorDate}
            setHoveredDate={setHoveredDate}
          />
        </aside>
      </div>
    </section>
  );
}
