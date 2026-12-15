import { formatDate } from '../../utils/formatDate';

export function CalendarListView({ filteredEvents, setHoveredDate }) {
  return (
    <div className="lg:col-span-7 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4">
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
                {ev.startDate ? formatDate(ev.startDate) : ''} · {ev.venue}
              </span>
            </div>
            <span className="px-3 py-1 rounded-full border border-crimson-outline text-label-sm uppercase shrink-0">
              {ev.status}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { CalendarListView as default };
