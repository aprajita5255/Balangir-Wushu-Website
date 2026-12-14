import {
  getWeekCells,
  getActiveDateEvents,
  shiftPeriod,
  MONTH_NAMES,
  WEEKDAYS,
} from '../../utils/calendarDates';

export function CalendarWeekView({
  filteredEvents,
  cursorDate,
  hoveredDate,
  shiftPeriod,
  setHoveredDate,
}) {
  const weekCells = getWeekCells(cursorDate, filteredEvents);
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
    </div>
  );
}

export { CalendarWeekView as default };
