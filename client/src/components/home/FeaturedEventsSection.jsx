import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';
import { formatDate } from '../../utils/formatDate';

export function FeaturedEventsSection({
  featuredEvents,
  allEvents,
  eventsLoading,
  eventsError,
  reloadEvents,
}) {
  const eventsErrorBanner = eventsError ? (
    <ErrorBanner message={eventsError.message} onRetry={reloadEvents} />
  ) : null;

  return (
    <section aria-labelledby="home-events" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          UPCOMING
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Featured Events
        </h2>
      </div>
      <div>
        {eventsLoading && !allEvents.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : eventsErrorBanner ? (
          eventsErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredEvents.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No featured events available.
              </p>
            ) : (
              featuredEvents.map((ev) => (
                <article key={ev.slug} className={CARD}>
                  <img
                    src={ev.poster}
                    alt={ev.eventName}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {ev.startDate ? formatDate(ev.startDate) : ''} · {ev.venue}
                    </span>
                    <h3 className="font-title text-title-lg">{ev.cardTitle || ev.eventName}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                      {ev.shortDescription}
                    </p>
                    <Link
                      to={`/events/${ev.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
