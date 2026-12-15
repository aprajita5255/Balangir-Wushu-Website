import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

export function FeaturedStory({ article }) {
  return (
    <section aria-label="Featured stories" className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          FEATURED STORIES
        </h2>
        <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Top District Coverage
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="bdwa-interactive-card lg:col-span-7 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between">
          <div>
            <img
              src={article.mainPhoto}
              alt={article.headline}
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="p-6 md:p-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                  {article.categoryLabel}
                </span>
                <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {formatDate(article.date)}
                </span>
              </div>
              <h3 className="font-title text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                {article.headline}
              </h3>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {article.shortSummary}
              </p>
            </div>
          </div>
          <footer className="px-6 md:px-8 pb-6 md:pb-8 pt-2">
            <Link
              to={`/news/${article.slug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
            >
              Read More
            </Link>
          </footer>
        </article>
      </div>
    </section>
  );
}

export function BriefingDispatch({ briefingArticles }) {
  if (briefingArticles.length === 0) return null;

  return (
    <aside className="lg:col-span-5 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-label-sm uppercase tracking-wider text-light-crimson-text dark:text-dark-crimson-text">
          RECENT UPDATES
        </span>
        <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Quick Dispatches
        </h3>
      </div>
      <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant flex-1 justify-between">
        {briefingArticles.map((item) => (
          <article
            key={item.slug}
            className="py-4 first:pt-2 last:pb-2 flex items-start justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                {item.categoryLabel} · {formatDate(item.date)}
              </span>
              <h4 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                <Link to={`/news/${item.slug}`} className="hover:underline">
                  {item.headline}
                </Link>
              </h4>
              <Link
                to={`/news/${item.slug}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-sm font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change w-fit mt-1"
              >
                Read More →
              </Link>
            </div>
            <img
              src={item.mainPhoto}
              alt={item.headline}
              loading="lazy"
              className="w-20 h-20 rounded-DEFAULT object-cover shrink-0 border border-light-outline-variant dark:border-dark-outline"
            />
          </article>
        ))}
      </div>
    </aside>
  );
}

export function NewsFeedArticle({ article }) {
  return (
    <article className="bdwa-interactive-card rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden grid grid-cols-1 sm:grid-cols-12">
      <div className="sm:col-span-5">
        <img
          src={article.mainPhoto}
          alt={article.headline}
          loading="lazy"
          className="w-full h-48 sm:h-full object-cover"
        />
      </div>
      <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-0.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase">
              {article.categoryLabel}
            </span>
            <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {formatDate(article.date)}
            </span>
          </div>
          <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {article.headline}
          </h3>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {article.shortSummary}
          </p>
        </div>
        <Link
          to={`/news/${article.slug}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change w-fit"
        >
          Read More
        </Link>
      </div>
    </article>
  );
}

export function ArchiveList({ archiveArticles }) {
  if (archiveArticles.length === 0) return null;

  return (
    <aside className="lg:col-span-5 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
        <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Related News &amp; Notices
        </h3>
        <span className="px-3 py-0.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase">
          ARCHIVE
        </span>
      </div>
      <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
        {archiveArticles.map((item) => (
          <article key={item.slug} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-2">
            <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
              {item.categoryLabel} · {formatDate(item.date)}
            </span>
            <h4 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              <Link to={`/news/${item.slug}`} className="hover:underline">
                {item.headline}
              </Link>
            </h4>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {item.shortSummary}
            </p>
          </article>
        ))}
      </div>
    </aside>
  );
}
