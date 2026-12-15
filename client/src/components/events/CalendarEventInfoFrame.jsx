import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

const eventDateText = (ev) => {
  if (!ev.startDate) return '';
  const start = formatDate(ev.startDate);
  if (!ev.endDate || ev.endDate === ev.startDate) return start;
  return `${start} – ${formatDate(ev.endDate)}`;
};

export function CalendarEventInfoFrame({
  hoveredDate,
  activeDateEvents,
  setCursorDate,
  setHoveredDate,
}) {
  const primaryPreviewEvent = activeDateEvents[0] || null;

  if (activeDateEvents.length > 0) {
    return (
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
                {ev.status}
              </span>
            </div>
            <h3 className="font-title text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {ev.eventName}
            </h3>
            <div className="flex flex-col gap-1 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>{eventDateText(ev)}</span>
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
    );
  }

  return (
    <div className="flex flex-col gap-3 py-4">
      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        No BDWA event scheduled on {hoveredDate}. Hover or select a highlighted date on the calendar
        to preview its details.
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
  );
}
