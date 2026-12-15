import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import EventCalendar from '../components/events/EventCalendar';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getEvents } from '../services/events';
import { formatDate } from '../utils/formatDate';

const STATUS_FILTERS = [
  { key: 'all', label: 'ALL' },
  { key: 'past', label: 'PAST' },
  { key: 'ongoing', label: 'ONGOING' },
  { key: 'upcoming', label: 'UPCOMING' },
];

export default function EventsPage() {
  useDocumentTitle('Events');
  const navigate = useNavigate();
  const { data, loading, error, reload } = useFetch(() => getEvents(), []);
  const events = useMemo(() => data?.events || [], [data]);

  const [filter, setFilter] = useState('all');
  const trackRef = useRef(null);

  const eventDateText = (ev) => {
    if (!ev.startDate) return '';
    const start = formatDate(ev.startDate);
    if (!ev.endDate || ev.endDate === ev.startDate) return start;
    return `${start} – ${formatDate(ev.endDate)}`;
  };

  const filtered = useMemo(() => {
    if (filter === 'all') return events;
    return events.filter((e) => e.status === filter);
  }, [events, filter]);

  const scrollTrack = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(292, Math.floor(track.clientWidth * 0.75));
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 text-center flex flex-col items-center gap-3">
            <div className="h-8 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          </div>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
        <BackChevron fallbackTo="/" />

        {/* Events Hero Section */}
        <section
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          aria-label="Events introduction"
        >
          <div className="max-w-2xl flex flex-col items-start gap-3">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              DISCOVER
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide text-light-on-surface dark:text-dark-on-surface">
              EVENTS &amp; CHAMPIONSHIPS
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Explore the competitions, championships, training events and activities organised by
              Balangir District Wushu Association. Discover our journey, celebrate achievements and
              stay connected with upcoming events.
            </p>
            <div className="pt-2">
              <button
                type="button"
                id="explore-all-events-btn"
                onClick={() => {
                  setFilter('all');
                  trackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>EXPLORE ALL</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0" aria-label="Carousel controls">
            <button
              type="button"
              id="events-prev-btn"
              aria-label="Previous events"
              onClick={() => scrollTrack(-1)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              id="events-next-btn"
              aria-label="Next events"
              onClick={() => scrollTrack(1)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </section>

        {/* Four Event Categories */}
        <section
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          aria-label="Event categories"
        >
          {STATUS_FILTERS.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(cat.key);
                  if (trackRef.current) trackRef.current.scrollLeft = 0;
                }}
                className={`px-3.5 sm:px-5 py-1.5 rounded-full border text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface'
                    : 'border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </section>

        {/* Horizontal Editorial Event Carousel */}
        <section
          id="events-carousel-section"
          aria-label="Events horizontal carousel"
          className="w-full"
        >
          {filtered.length === 0 ? (
            <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 text-center flex flex-col items-center gap-3">
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No events found in this category.
              </p>
            </div>
          ) : (
            <div
              ref={trackRef}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  scrollTrack(1);
                }
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  scrollTrack(-1);
                }
              }}
              className="flex flex-nowrap gap-5 overflow-x-auto no-scrollbar scroll-smooth items-stretch pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
            >
              {filtered.map((ev) => (
                <article
                  key={ev.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/events/${ev.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/events/${ev.slug}`);
                    }
                  }}
                  className="bdwa-interactive-card shrink-0 w-[275px] sm:w-[290px] lg:w-[272px] rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={ev.poster}
                      alt={ev.eventName}
                      loading="lazy"
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-5 flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                          {ev.eventType}
                        </span>
                        <span
                          className={`text-label-sm uppercase ${
                            ev.status === 'past'
                              ? 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                              : 'text-light-crimson-text dark:text-dark-crimson-text'
                          }`}
                        >
                          {ev.status}
                        </span>
                      </div>
                      <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {ev.cardTitle || ev.eventName}
                      </h2>
                      <div className="flex flex-col gap-1 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="material-symbols-outlined text-base text-light-crimson-text dark:text-dark-crimson-text shrink-0"
                            aria-hidden="true"
                          >
                            calendar_today
                          </span>
                          <span>{eventDateText(ev)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className="material-symbols-outlined text-base text-light-crimson-text dark:text-dark-crimson-text shrink-0"
                            aria-hidden="true"
                          >
                            location_on
                          </span>
                          <span>{ev.venue}</span>
                        </div>
                      </div>
                      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {ev.shortDescription}
                      </p>
                    </div>
                  </div>
                  <footer className="px-5 pb-5 pt-2">
                    <Link
                      to={`/events/${ev.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      View Details
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Interactive Event Calendar (Hover updates Event Information Frame) */}
        <EventCalendar events={events} />
      </main>
    </PageShell>
  );
}
