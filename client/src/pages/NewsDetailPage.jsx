import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getNewsBySlug } from '../services/news';
import { formatDate } from '../utils/formatDate';

export default function NewsDetailPage() {
  const { slug } = useParams();
  const { data, loading, error, reload } = useFetch(() => getNewsBySlug(slug), [slug]);

  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentTitle(data?.article?.headline || '');

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/news" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/news" />
          <div className="flex flex-col gap-8">
            <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-6 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-72 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </main>
      </PageShell>
    );
  }

  const article = data?.article;

  if (!article) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/news" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              article
            </span>
            <h2 className="font-title text-title-lg">Article not found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The news article could not be found.
            </p>
          </section>
        </main>
      </PageShell>
    );
  }

  const relatedArticles = (article.relatedSlugs || [])
    .map((_s) => {
      return null;
    })
    .filter(Boolean);

  const lightboxItems = [
    {
      src: article.mainPhoto,
      alt: article.headline,
      caption: article.mainPhotoCaption || article.headline,
    },
    ...(article.supportingMedia || []).map((m) => ({
      src: m.src,
      alt: m.alt,
      caption: m.caption,
    })),
  ];

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
        <BackChevron fallbackTo="/news" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/news"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to News</span>
          </Link>
          <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            News / {article.categoryLabel}
          </span>
        </div>

        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                {article.categoryLabel}
              </span>
              <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Published {formatDate(article.date)}
              </span>
            </div>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              {article.headline}
            </h1>
            <div className="flex items-center gap-3 pt-1">
              <img
                src="/assets/images/logo/bdwa-logo-256.webp"
                alt="BDWA"
                className="w-8 h-8 rounded-full object-cover border border-light-outline dark:border-dark-outline"
              />
              <div className="flex flex-col">
                <span className="text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Balangir District Wushu Association
                </span>
                <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {article.authorSource} · Balangir, Odisha
                </span>
              </div>
            </div>
          </header>

          <figure className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="lightbox-trigger text-left rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={article.mainPhoto}
                alt={article.headline}
                className="w-full h-72 md:h-96 object-cover"
              />
            </button>
            {article.mainPhotoCaption && (
              <figcaption className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {article.mainPhotoCaption}
              </figcaption>
            )}
          </figure>

          <div className="flex flex-col gap-5">
            {(Array.isArray(article.fullArticle)
              ? article.fullArticle
              : [article.fullArticle || article.shortSummary]
            ).map((para) => (
              <p
                key={para.id}
                className={
                  para.id === 'para-1'
                    ? 'text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty'
                    : 'text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty'
                }
              >
                {para.text}
              </p>
            ))}
          </div>

          {article.highlightedQuote && (
            <blockquote className="rounded-md border-l-4 border-primary border-y border-r border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 italic text-body-lg text-light-on-surface dark:text-dark-on-surface">
              “{article.highlightedQuote}”
            </blockquote>
          )}

          {article.supportingMedia?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {article.supportingMedia.map((item, idx) => (
                <figure
                  key={item.src}
                  className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx + 1)}
                    className="lightbox-trigger w-full block text-left"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-52 object-cover"
                    />
                  </button>
                  <figcaption className="p-4 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {relatedArticles.length > 0 && (
            <section
              aria-label="Related News"
              className="pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-5"
            >
              <h2 className="font-headline text-headline-md tracking-wide">RELATED NEWS</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/news/${rel.slug}`}
                    className="bdwa-interactive-card rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-2"
                  >
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {rel.categoryLabel} · {formatDate(rel.date)}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {rel.headline}
                    </h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                      {rel.shortSummary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div>
            <Link
              to="/news"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>View All News</span>
            </Link>
          </div>
        </article>

        <LightboxModal
          isOpen={lightboxIdx !== null}
          items={lightboxItems}
          currentIndex={lightboxIdx ?? 0}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
          ariaLabel="Article photograph viewer"
        />
      </main>
    </PageShell>
  );
}
