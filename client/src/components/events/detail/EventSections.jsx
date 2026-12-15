import { Link } from 'react-router-dom';
import { formatDate } from '../../../utils/formatDate';

const eventDateText = (ev) => {
  if (!ev.startDate) return '';
  const start = formatDate(ev.startDate);
  if (!ev.endDate || ev.endDate === ev.startDate) return start;
  return `${start} – ${formatDate(ev.endDate)}`;
};

export function EventNavLinks({ event, subEvents, gallery }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <Link
        to="/events"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change w-fit"
      >
        <span className="material-symbols-outlined text-base" aria-hidden="true">
          arrow_back
        </span>
        <span>Back to All Events</span>
      </Link>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href="#overview"
          className="px-3.5 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider hover:bg-primary/15"
        >
          About
        </a>
        {event.highlights?.length > 0 && (
          <a
            href="#highlights"
            className="px-3.5 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider hover:bg-primary/15"
          >
            Highlights
          </a>
        )}
        {subEvents.length > 0 && (
          <a
            href="#sub-events"
            className="px-3.5 py-1 rounded-full border border-primary bg-primary/15 text-label-sm uppercase tracking-wider"
          >
            Sub-Events ({subEvents.length})
          </a>
        )}
        {gallery.length > 0 && (
          <a
            href="#event-gallery"
            className="px-3.5 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider hover:bg-primary/15"
          >
            Gallery
          </a>
        )}
      </div>
    </div>
  );
}

export function EventOverviewSection({ event }) {
  return (
    <section id="overview" className="flex flex-col gap-8">
      <img
        src={event.poster}
        alt={event.eventName}
        className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full border border-primary bg-primary/15 text-label-sm uppercase tracking-wider w-fit">
              {event.status}
            </span>
            <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
              MAIN EVENT
            </span>
          </div>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            {event.eventName}
          </h1>
          <div className="flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              About the Event
            </h2>
            {(event.aboutEvent || [event.shortDescription]).map((p) => {
              const item = typeof p === 'string' ? { id: 'short', text: p } : p;
              return (
                <p
                  key={item.id}
                  className={
                    item.id === 'para-1'
                      ? 'text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty'
                      : 'text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty'
                  }
                >
                  {item.text}
                </p>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-4 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
          <h2 className="font-title text-title-md">Event Summary</h2>
          <div className="flex flex-col gap-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                calendar_today
              </span>
              <span>{eventDateText(event)}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{event.venueAddress || event.venue}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                groups
              </span>
              <span>Sub-Junior, Junior &amp; Senior Categories</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                verified
              </span>
              <span>Organised by Balangir District Wushu Association</span>
            </div>
          </div>
          <a
            href="/contact-us?topic=Events"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change"
          >
            Contact Association
          </a>
        </aside>
      </div>
    </section>
  );
}

export function EventHighlightsSection({ event }) {
  if (event.highlights?.length === 0) return null;

  return (
    <section
      id="highlights"
      className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-2">
        <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
          KEY ACTIVITIES
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
          EVENT HIGHLIGHTS
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {event.highlights.map((h) => (
          <div
            key={h.title}
            className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-2.5"
          >
            <span
              className="material-symbols-outlined text-2xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              {h.icon}
            </span>
            <h3 className="font-title text-title-md">{h.title}</h3>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {h.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EventSubEventsSection({ subEvents }) {
  if (subEvents.length === 0) return null;

  return (
    <section
      id="sub-events"
      className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-2">
        <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
          SUB-EVENTS
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
          INCLUDED SUB-EVENTS
        </h2>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Each sub-event runs on its designated competition mat and schedule within the main event.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {subEvents.map((sub) => (
          <article
            key={sub.id}
            className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between h-full"
          >
            <div>
              <img
                src={sub.photo}
                alt={sub.name}
                loading="lazy"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col gap-3">
                <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                  {sub.dateLabel}
                </span>
                <h3 className="font-title text-title-lg">{sub.name}</h3>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {sub.description}
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {sub.schedule}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function EventGallerySection({ gallery, setLightboxIdx }) {
  if (gallery.length === 0) return null;

  return (
    <section
      id="event-gallery"
      className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
            EVENT MEDIA
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
            EVENT GALLERY
          </h2>
        </div>
        <a
          href="/gallery"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
        >
          View Full Gallery
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gallery.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="event-lightbox-trigger group relative rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-left"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-44 object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export function RelatedEventsSection({ relatedEvents }) {
  if (relatedEvents.length === 0) return null;

  return (
    <section className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
            MORE EVENTS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
            RELATED EVENTS
          </h2>
        </div>
        <a
          href="/events"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
        >
          <span>All Events</span>
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {relatedEvents.map((rel) => (
          <article
            key={rel.slug}
            className="bdwa-interactive-card rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between h-full"
          >
            <div>
              <img
                src={rel.poster}
                alt={rel.eventName}
                loading="lazy"
                className="w-full h-44 object-cover"
              />
              <div className="p-6 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                    {rel.status}
                  </span>
                  <span className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text">
                    {eventDateText(rel)}
                  </span>
                </div>
                <h3 className="font-title text-title-lg">{rel.eventName}</h3>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {rel.shortDescription}
                </p>
              </div>
            </div>
            <footer className="px-6 pb-6 pt-2">
              <a
                href={`/events/${rel.slug}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
              >
                View Details
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
