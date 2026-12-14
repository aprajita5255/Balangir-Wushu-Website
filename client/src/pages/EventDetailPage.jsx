import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getEventBySlug } from '../services/events';

export default function EventDetailPage() {
  const { slug } = useParams();
  const { data, loading, error, reload } = useFetch(() => getEventBySlug(slug), [slug]);

  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentTitle(data?.event?.eventName || '');

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <div className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-6 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </div>
            <aside className="lg:col-span-4 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </aside>
          </div>
        </main>
      </PageShell>
    );
  }

  const event = data?.event;

  if (!event) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              event
            </span>
            <h2 className="font-title text-title-lg">Event not found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The event could not be found.
            </p>
          </section>
        </main>
      </PageShell>
    );
  }

  const subEvents = data?.subEvents || event.subEvents || [];
  const gallery = event.gallery || [];
  const relatedEvents = (event.relatedSlugs || [])
    .map((_s) => {
      return null;
    })
    .filter(Boolean);

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
        <BackChevron fallbackTo="/events" className="-mb-6" />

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

        {/* Overview */}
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
                  {event.statusLabel}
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
                {(event.aboutEvent || [event.shortDescription]).map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty'
                        : 'text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty'
                    }
                  >
                    {p}
                  </p>
                ))}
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
                  <span>{event.dateLabel}</span>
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
              <Link
                to="/contact-us?topic=Events"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change"
              >
                Contact Association
              </Link>
            </aside>
          </div>
        </section>

        {/* Highlights */}
        {event.highlights?.length > 0 && (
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
        )}

        {/* Sub-events */}
        {subEvents.length > 0 && (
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
                Each sub-event runs on its designated competition mat and schedule within the main
                event.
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
        )}

        {/* Event Gallery */}
        {gallery.length > 0 && (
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
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
              >
                View Full Gallery
              </Link>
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
        )}

        {/* Related Events */}
        {relatedEvents.length > 0 && (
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
              <Link
                to="/events"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
              >
                <span>All Events</span>
              </Link>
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
                          {rel.statusLabel}
                        </span>
                        <span className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text">
                          {rel.dateLabel}
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg">{rel.eventName}</h3>
                      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-2">
                    <Link
                      to={`/events/${rel.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary w-fit"
                    >
                      View Details
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <LightboxModal
        isOpen={lightboxIdx !== null}
        items={gallery}
        currentIndex={lightboxIdx ?? 0}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
        ariaLabel="Event photo viewer"
      />
    </PageShell>
  );
}
