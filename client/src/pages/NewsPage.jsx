import { useEffect, useMemo, useRef, useState } from 'react';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getNews, getNewsCategories, getNewsOtherCategories } from '../services/news';
import { NewsHeader, ExploreEventsLink } from '../components/news/NewsHeader';
import { NoticesStrip } from '../components/news/NoticesStrip';
import { CategoryFilter } from '../components/news/CategoryFilter';
import { NewsEmptyState } from '../components/news/EmptyState';
import {
  FeaturedStory,
  BriefingDispatch,
  NewsFeedArticle,
  ArchiveList,
} from '../components/news/ArticleSections';

export default function NewsPage() {
  useDocumentTitle('News');
  const { data, loading, error, reload } = useFetch(() => getNews(), []);
  const articles = useMemo(() => data?.articles || [], [data]);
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

  const newsCategories = getNewsCategories();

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

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-12">
        <BackChevron fallbackTo="/" className="-mb-8" />

        <NewsHeader />

        <NoticesStrip notices={notices} />

        <CategoryFilter
          categories={newsCategories}
          otherCategories={getNewsOtherCategories()}
          category={category}
          setCategory={setCategory}
          othersOpen={othersOpen}
          setOthersOpen={setOthersOpen}
          othersRef={othersRef}
          isOtherActive={isOtherActive}
        />

        {filtered.length === 0 ? (
          <NewsEmptyState setCategory={setCategory} />
        ) : (
          <>
            {leadArticle && <FeaturedStory article={leadArticle} />}

            <section
              id="latest-news"
              aria-label="Latest news feed"
              className="flex flex-col gap-6 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  LATEST NEWS
                </h2>
                <ExploreEventsLink />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {feedArticles.map((article) => (
                    <NewsFeedArticle key={article.slug} article={article} />
                  ))}
                </div>

                {archiveArticles.length > 0 && <ArchiveList archiveArticles={archiveArticles} />}
              </div>
            </section>

            {briefingArticles.length > 0 && (
              <BriefingDispatch briefingArticles={briefingArticles} />
            )}
          </>
        )}
      </main>
    </PageShell>
  );
}
