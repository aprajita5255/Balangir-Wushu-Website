import { getCalendarConfig } from '../../services/events';

export function CalendarHeader({ statusFilter, setStatusFilter, viewMode, setViewMode }) {
  const calendarConfig = getCalendarConfig();
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          SCHEDULE &amp; DATES
        </span>
        <h2
          id="event-calendar-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide"
        >
          {calendarConfig.calendarHeading.toUpperCase()}
        </h2>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {calendarConfig.shortInstruction}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5" role="group" aria-label="Calendar status filter">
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
  );
}
