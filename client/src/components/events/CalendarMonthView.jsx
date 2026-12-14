import {
  getMonthCells,
  getActiveDateEvents,
  shiftPeriod,
  MONTH_NAMES,
  WEEKDAYS,
} from '../../utils/calendarDates';
import { CalendarEventInfoFrame } from './CalendarEventInfoFrame';

export function CalendarMonthView({
  filteredEvents,
  cursorDate,
  hoveredDate,
  shiftPeriod,
  setHoveredDate,
}) {
  const monthCells = getMonthCells(cursorDate, filteredEvents);
  const activeDateEvents = getActiveDateEvents(filteredEvents, hoveredDate);

  return (
    <div className="lg:col-span-7 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4">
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
    </div>
  );
}

export { CalendarMonthView as default };
