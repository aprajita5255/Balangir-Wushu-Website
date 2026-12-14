import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getNews, getNewsCategories, getNewsOtherCategories } from '../services/news';

export default function NewsPage() {
  useDocumentTitle('News');
  const navigate = useNavigate();
  const { data, loading, error, reload } = useFetch(() => getNews(), []);
  const articles = data?.articles || [];
  const notices = data?.notices || [];

  const [category, setCategory] = useState('all');
  const [othersOpen, setOthersOpen] = useState(false);
  const othersRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (othersRef.current && !othersRef.current.contains(e.target)) {
        setOthersOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setOthersOpen(false);
    }
    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isOtherActive = getNewsOtherCategories().some((c) => c.key === category);

  const filtered = useMemo(() => {
    if (category === 'all') return articles;
    return articles.filter((a) => a.category === category);
  }, [articles, category]);

  const leadArticle = useMemo(
    () => filtered.find((a) => a.placement === 'lead') || filtered[0] || null,
    [filtered]
  );

  const briefingArticles = useMemo(() => {
    const briefings = filtered.filter(
      (a) => a.slug !== leadArticle?.slug && a.placement === 'briefing'
    );
    return briefings.length
      ? briefings.slice(0, 3)
      : filtered.filter((a) => a.slug !== leadArticle?.slug).slice(0, 3);
  }, [filtered, leadArticle]);

  const feedArticles = useMemo(
    () =>
      filtered.filter(
        (a) =>
          a.slug !== leadArticle?.slug &&
          !briefingArticles.some((b) => b.slug === a.slug) &&
          a.placement !== 'archive'
      ),
    [filtered, leadArticle, briefingArticles]
  );

  const archiveArticles = useMemo(
    () =>
      filtered.filter(
        (a) =>
          a.slug !== leadArticle?.slug &&
          !briefingArticles.some((b) => b.slug === a.slug) &&
          a.placement === 'archive'
      ),
    [filtered, leadArticle, briefingArticles]
  );

  const pillClass = (active) =>
    active
      ? 'px-4 py-1.5 rounded-full border border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface text-label-sm uppercase tracking-wider transition-colors duration-state-change'
      : 'px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface text-label-sm uppercase tracking-wider hover:bg-primary/15 transition-colors duration-state-change';

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-12">
          <BackChevron fallbackTo="/" className="-mb-8" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-12">
          <BackChevron fallbackTo="/" className="-mb-8" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4">
            <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-6 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </main>
      </PageShell>
    );
  }

  const newsCategories = getNewsCategories();

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-12">
        <BackChevron fallbackTo="/" className="-mb-8" />

        {/* A. Page Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              BALANGIR DISTRICT WUSHU ASSOCIATION
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide text-light-on-surface dark:text-dark-on-surface">
              NEWS
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Official dispatches, competition reports, training camp updates, and athlete
              highlights from Balangir District Wushu Association.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#latest-news"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>View All News</span>
            </a>
          </div>
        </section>

        {/* Announcements / Notices Strip */}
        {notices.length > 0 && (
          <section
            aria-label="Official Announcements and Notices"
            className="rounded-md border border-crimson-outline/70 bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
                ANNOUNCEMENTS &amp; NOTICES
              </span>
              <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Official Circulars
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-background dark:bg-dark-background p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full border border-crimson-outline text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                        {notice.noticeType} · {notice.importance}
                      </span>
                      <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {notice.dateIssued}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {notice.noticeTitle}
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {notice.noticeDetails}
                    </p>
                  </div>
                  {notice.buttonLink && (
                    <Link
                      to={notice.buttonLink}
                      className="text-label-md text-light-crimson-text dark:text-dark-crimson-text hover:underline w-fit"
                    >
                      {notice.buttonText || 'Read Notice'} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* D. News Categories */}
        <section className="flex flex-wrap items-center gap-2.5" aria-label="News categories">
          {newsCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => {
                setCategory(cat.key);
                setOthersOpen(false);
              }}
              aria-pressed={category === cat.key}
              className={pillClass(category === cat.key)}
            >
              {cat.label}
            </button>
          ))}

          <div ref={othersRef} className="relative">
            <button
              type="button"
              id="others-filter-btn"
              aria-haspopup="true"
              aria-expanded={othersOpen}
              onClick={(e) => {
                e.stopPropagation();
                setOthersOpen((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 ${pillClass(isOtherActive)}`}
            >
              <span>OTHERS</span>
              <span
                className="material-symbols-outlined text-[16px] leading-none"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {othersOpen && (
              <div
                id="others-filter-dropdown"
                role="menu"
                className="absolute left-0 mt-2 w-48 rounded-DEFAULT border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface-container py-1 z-30 shadow-lg"
              >
                {getNewsOtherCategories().map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setCategory(opt.key);
                      setOthersOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change ${
                      category === opt.key ? 'bg-primary/15 font-semibold' : ''
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {filtered.length === 0 ? (
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-3">
            <span
              className="material-symbols-outlined text-3xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              newspaper
            </span>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No news articles found in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className="px-5 py-2 rounded-full border border-crimson-outline text-label-md hover:bg-primary/15"
            >
              Show All News
            </button>
          </section>
        ) : (
          <>
            {/* B. Featured Stories & Quick Dispatches */}
            {leadArticle && (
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
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(`/news/${leadArticle.slug}`)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/news/${leadArticle.slug}`);
                      }
                    }}
                    className="bdwa-interactive-card lg:col-span-7 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <img
                        src={leadArticle.mainPhoto}
                        alt={leadArticle.headline}
                        className="w-full h-64 sm:h-80 object-cover"
                      />
                      <div className="p-6 md:p-8 flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                            {leadArticle.categoryLabel}
                          </span>
                          <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {leadArticle.publicationDate}
                          </span>
                        </div>
                        <h3 className="font-title text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                          {leadArticle.headline}
                        </h3>
                        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                          {leadArticle.shortSummary}
                        </p>
                      </div>
                    </div>
                    <footer className="px-6 md:px-8 pb-6 md:pb-8 pt-2">
                      <Link
                        to={`/news/${leadArticle.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
                      >
                        Read More
                      </Link>
                    </footer>
                  </article>

                  {briefingArticles.length > 0 && (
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
                                {item.categoryLabel} · {item.publicationDate}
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
                  )}
                </div>
              </section>
            )}

            {/* C. Latest News Feed */}
            {(feedArticles.length > 0 || archiveArticles.length > 0) && (
              <section
                id="latest-news"
                aria-label="Latest news feed"
                className="flex flex-col gap-6 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                    LATEST NEWS
                  </h2>
                  <Link
                    to="/events"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Explore Events</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    {feedArticles.map((article) => (
                      <article
                        key={article.slug}
                        role="button"
                        tabIndex={0}
                        onClick={() => navigate(`/news/${article.slug}`)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            navigate(`/news/${article.slug}`);
                          }
                        }}
                        className="bdwa-interactive-card rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                      >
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
                                {article.publicationDate}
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
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change w-fit"
                          >
                            Read More
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>

                  {archiveArticles.length > 0 && (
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
                          <article
                            key={item.slug}
                            className="py-4 first:pt-0 last:pb-0 flex flex-col gap-2"
                          >
                            <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                              {item.categoryLabel} · {item.publicationDate}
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
                  )}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </PageShell>
  );
}
