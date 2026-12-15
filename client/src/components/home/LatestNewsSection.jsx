import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';
import { formatDate } from '../../utils/formatDate';

export function LatestNewsSection({ latestNews, allNews, newsLoading, newsError, reloadNews }) {
  const newsErrorBanner = newsError ? (
    <ErrorBanner message={newsError.message} onRetry={reloadNews} />
  ) : null;

  return (
    <section aria-labelledby="home-news" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          LATEST
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          News & Updates
        </h2>
      </div>
      <div>
        {newsLoading && !allNews.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : newsErrorBanner ? (
          newsErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {latestNews.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No news articles available.
              </p>
            ) : (
              latestNews.map((article) => (
                <article key={article.slug} className={CARD}>
                  <img
                    src={article.mainPhoto}
                    alt={article.headline}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {article.categoryLabel} · {formatDate(article.date)}
                    </span>
                    <h3 className="font-title text-title-md line-clamp-3">{article.headline}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                      {article.shortSummary}
                    </p>
                    <Link
                      to={`/news/${article.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      Read More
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
