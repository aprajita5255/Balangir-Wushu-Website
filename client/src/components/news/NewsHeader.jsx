import { Link } from 'react-router-dom';

const VIEW_ALL_NEWS_LINK =
  'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

export function NewsHeader() {
  return (
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-8">
      <div className="flex flex-col gap-3 max-w-2xl">
        <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          BALANGIR DISTRICT WUSHU ASSOCIATION
        </span>
        <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide text-light-on-surface dark:text-dark-on-surface">
          NEWS
        </h1>
        <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          Official dispatches, competition reports, training camp updates, and athlete highlights
          from Balangir District Wushu Association.
        </p>
      </div>
      <div className="shrink-0">
        <a href="#latest-news" className={VIEW_ALL_NEWS_LINK}>
          <span>View All News</span>
        </a>
      </div>
    </section>
  );
}

export function ExploreEventsLink() {
  return (
    <Link to="/events" className={VIEW_ALL_NEWS_LINK}>
      <span>Explore Events</span>
    </Link>
  );
}
