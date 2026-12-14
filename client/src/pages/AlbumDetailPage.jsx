import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getAlbumBySlug } from '../services/gallery';

export default function AlbumDetailPage() {
  const { slug } = useParams();
  useDocumentTitle('Gallery Album');
  const { data, loading, error, reload } = useFetch(() => getAlbumBySlug(slug), [slug]);

  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/gallery" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/gallery" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
            <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          </div>
        </main>
      </PageShell>
    );
  }

  const album = data?.album || null;

  if (!album) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/gallery" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <h1 className="font-headline text-display-md-mobile md:text-display-md uppercase">
              Album Not Found
            </h1>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              This photo album could not be found. Browse the gallery collections instead.
            </p>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary text-label-lg hover:opacity-90"
            >
              Back to Gallery
            </Link>
          </section>
        </main>
      </PageShell>
    );
  }

  const items = album.mediaItems || [];
  const dateLabel = album.albumDate
    ? new Date(`${album.albumDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
        <BackChevron fallbackTo="/gallery" />

        <div>
          <Link
            to="/gallery"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Gallery</span>
          </Link>
        </div>

        <section className="flex flex-col gap-2 max-w-2xl">
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            SUB-GALLERY ALBUM
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md">
            {album.albumName}
          </h1>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
              {album.category}
            </span>
            <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
              {album.photoCountLabel || `${items.length} PHOTOS`}
            </span>
            {dateLabel && (
              <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {dateLabel}
              </span>
            )}
          </div>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {album.shortDescription}
          </p>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Click any photograph to open full-screen lightbox inspection. Supports landscape and
            portrait orientations.
          </p>
        </section>

        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-label="Album photos"
        >
          {items.map((item, idx) => (
            <button
              key={item.src + idx}
              type="button"
              data-caption={item.caption}
              aria-label={`Open ${item.caption || item.alt}`}
              onClick={() => {
                setLightboxIndex(idx);
                setLightboxOpen(true);
              }}
              className={`lightbox-trigger group relative overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                item.wide ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
              <span className="absolute inset-x-0 bottom-0 bg-black/65 text-white text-body-sm px-4 py-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                {item.caption}
              </span>
            </button>
          ))}
        </section>

        <LightboxModal
          isOpen={lightboxOpen}
          items={items}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={setLightboxIndex}
          ariaLabel={`${album.albumName} photo viewer`}
        />
      </main>
    </PageShell>
  );
}
