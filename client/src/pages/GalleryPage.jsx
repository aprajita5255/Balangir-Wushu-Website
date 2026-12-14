import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import VideoModal from '../components/common/VideoModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getGallery } from '../services/gallery';

function getStepPx() {
  const w = window.innerWidth;
  if (w < 640) return 195;
  if (w < 1024) return 260;
  return 330;
}

export default function GalleryPage() {
  useDocumentTitle('Gallery');
  const { data, loading, error, reload } = useFetch(() => getGallery(), []);
  const photos = data?.featuredPhotos || [];
  const albums = data?.albums || [];
  const videos = data?.videos || [];

  const [activeIndex, setActiveIndex] = useState(2);
  const [step, setStep] = useState(getStepPx);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const onResize = () => setStep(getStepPx());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 w-full flex flex-col gap-12 pt-6 pb-10">
          <div className="max-w-7xl w-full mx-auto px-6">
            <BackChevron fallbackTo="/" className="-mb-8" />
          </div>
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 w-full flex flex-col gap-12 pt-6 pb-10">
          <div className="max-w-7xl w-full mx-auto px-6">
            <BackChevron fallbackTo="/" className="-mb-8" />
            <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
              <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
              <div className="h-4 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            </div>
          </div>
        </main>
      </PageShell>
    );
  }

  const total = photos.length;
  const effectiveActiveIndex = activeIndex < total ? activeIndex : 0;
  const next = () => setActiveIndex((prev) => (prev + 1) % total);
  const prev = () => setActiveIndex((p) => (p - 1 + total) % total);

  const handleCardClick = (idx) => {
    if (idx === effectiveActiveIndex) {
      setLightboxIndex(idx);
      setLightboxOpen(true);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <PageShell>
      <main className="relative z-10 flex-1 w-full flex flex-col gap-12 pt-6 pb-10">
        <div className="max-w-7xl w-full mx-auto px-6">
          <BackChevron fallbackTo="/" className="-mb-8" />
        </div>

        <section
          aria-label="Gallery hero"
          className="w-full pt-0 pb-4 flex flex-col items-center gap-8"
        >
          <div className="max-w-7xl w-full mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col items-start text-left gap-3">
              <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
                EXPLORE OUR JOURNEY
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide text-light-on-surface dark:text-dark-on-surface">
                CAPTURING THE SPIRIT OF WUSHU
              </h1>
              <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Explore the moments, achievements and experiences that define the Wushu community of
                Balangir. From championship performances to training sessions, discover our journey
                through photographs and videos.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="#collections"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>EXPLORE GALLERY</span>
              </a>
            </div>
          </div>

          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 flex flex-col items-center gap-5">
            <div
              id="curved-carousel-stage"
              className="relative w-full h-[300px] sm:h-[360px] lg:h-[420px] overflow-hidden select-none"
              style={{ perspective: '1200px' }}
              aria-roledescription="carousel"
              aria-label="Featured Wushu photographs"
            >
              {photos.map((photo, idx) => {
                let offset = idx - effectiveActiveIndex;
                if (offset > Math.floor(total / 2)) offset -= total;
                if (offset < -Math.floor(total / 2)) offset += total;
                const abs = Math.abs(offset);
                const scale = abs === 0 ? 1 : abs === 1 ? 0.86 : abs === 2 ? 0.72 : 0.6;
                const opacity = abs > 2 ? 0.35 : abs === 2 ? 0.75 : abs === 1 ? 0.92 : 1;
                return (
                  <button
                    key={photo.src + idx}
                    type="button"
                    data-index={idx}
                    data-caption={photo.caption}
                    aria-label={
                      idx === effectiveActiveIndex
                        ? `Open ${photo.caption}`
                        : `Show ${photo.caption}`
                    }
                    aria-current={idx === effectiveActiveIndex ? 'true' : undefined}
                    onClick={() => handleCardClick(idx)}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${offset * step}px) translateZ(${
                        abs * -65
                      }px) rotateY(${offset * -16}deg) scale(${scale})`,
                      zIndex: 20 - abs,
                      opacity,
                    }}
                    className={`carousel-card group absolute left-1/2 top-1/2 w-[230px] sm:w-[300px] lg:w-[360px] h-[250px] sm:h-[300px] lg:h-[350px] rounded-md overflow-hidden border bg-light-surface-container dark:bg-dark-surface-container cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      idx === effectiveActiveIndex
                        ? 'border-primary'
                        : 'border-light-outline-variant dark:border-dark-outline'
                    }`}
                  >
                    <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                id="carousel-prev-btn"
                onClick={prev}
                aria-label="Previous photograph"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <p
                id="carousel-active-caption"
                aria-live="polite"
                className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center max-w-xs sm:max-w-md"
              >
                {photos[effectiveActiveIndex]?.caption || ''}
              </p>
              <button
                type="button"
                id="carousel-next-btn"
                onClick={next}
                aria-label="Next photograph"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </section>

        <section
          id="collections"
          className="max-w-7xl w-full mx-auto px-6 flex flex-col gap-6 pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col gap-2">
            <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
              PHOTO ALBUMS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
              EXPLORE OUR COLLECTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {albums.map((album) => (
              <article
                key={album.slug}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <img
                    src={album.coverPhoto}
                    alt={`${album.albumName} Album`}
                    loading="lazy"
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                        {album.category}
                      </span>
                      <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                        {album.photoCountLabel || `${album.mediaItems?.length || 0} PHOTOS`}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg">{album.albumName}</h3>
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {album.shortDescription}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2">
                  <Link
                    to={`/gallery/${album.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
                  >
                    View Album
                  </Link>
                </footer>
              </article>
            ))}
            {albums.length === 0 && (
              <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
                  aria-hidden="true"
                >
                  photo_library
                </span>
                <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No photo albums available yet.
                </p>
              </section>
            )}
          </div>
        </section>

        <section
          id="videos"
          aria-label="Video Highlights"
          className="max-w-7xl w-full mx-auto px-6 flex flex-col gap-6 pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col gap-2">
            <span className="px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit">
              VIDEO HIGHLIGHTS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
              WUSHU IN MOTION
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
              Championship highlights, Taolu demonstrations, and training clips from the Balangir
              Wushu community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {videos.map((video) => (
              <article
                key={video.id}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <button
                    type="button"
                    data-video-trigger
                    aria-label={`Play ${video.title}`}
                    onClick={() => setActiveVideo(video)}
                    className="group relative w-full h-52 block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                          play_arrow
                        </span>
                      </span>
                    </span>
                  </button>
                  <div className="p-6 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                        {video.category}
                      </span>
                      <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                        {video.duration}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg">{video.title}</h3>
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {video.description}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    data-video-trigger
                    onClick={() => setActiveVideo(video)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      play_circle
                    </span>
                    <span>Watch Video</span>
                  </button>
                </footer>
              </article>
            ))}
            {videos.length === 0 && (
              <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
                  aria-hidden="true"
                >
                  play_circle
                </span>
                <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No video highlights available yet.
                </p>
              </section>
            )}
          </div>
        </section>

        <LightboxModal
          isOpen={lightboxOpen}
          items={photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={(idx) => {
            setLightboxIndex(idx);
            setActiveIndex(idx);
          }}
          ariaLabel="Featured photograph viewer"
        />
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      </main>
    </PageShell>
  );
}
