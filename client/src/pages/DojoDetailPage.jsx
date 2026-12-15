import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import VideoModal from '../components/common/VideoModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getDojoBySlug } from '../services/dojos';
import { isSafeUrl } from '../utils/safeUrl';

export default function DojoDetailPage() {
  const { slug } = useParams();
  const { data, loading, error, reload } = useFetch(() => getDojoBySlug(slug), [slug]);

  useDocumentTitle(data?.dojo?.name || '');

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/dojos" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/dojos" />
          <div className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-6 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="flex flex-col gap-3">
                <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              </div>
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4"
                >
                  <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high mb-2" />
                  <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                </div>
              ))}
            </div>
            <aside className="lg:col-span-4 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-5">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </aside>
          </div>
        </main>
      </PageShell>
    );
  }

  const dojo = data?.dojo;

  if (!dojo) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/dojos" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              location_off
            </span>
            <h2 className="font-title text-title-lg">Dojo not found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The training centre could not be found.
            </p>
          </section>
        </main>
      </PageShell>
    );
  }

  const baseFallback = {
    fullAddress: dojo.areaAddress || '',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328',
    disciplinesOffered: 'Both (Taolu & Sanda)',
    trainingDays: '[Sample Placeholder: Monday to Saturday]',
    morningSession: '[Sample Schedule: 6:00 AM – 8:00 AM · Flexibility, Stances & Taolu]',
    eveningSession: '[Sample Schedule: 5:00 PM – 7:00 PM · Sanda & Conditioning]',
    facilities:
      '[Sample Placeholder: Competition-grade training mats, Sanda heavy bags, basic weaponry practice area]',
    contactInfo: '[Sample Placeholder: Contact BDWA Office for trial session timings]',
    gallery: [],
    testimonials: [],
  };

  const mergedDojo = {
    ...baseFallback,
    ...dojo,
    gallery: dojo.gallery || baseFallback.gallery,
    testimonials: dojo.testimonials || baseFallback.testimonials,
  };

  const photoItems = (mergedDojo.gallery || []).filter((g) => g.type !== 'Video');
  const videoItems = (mergedDojo.gallery || []).filter((g) => g.type === 'Video');

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
        <BackChevron fallbackTo="/dojos" />

        <div>
          <Link
            to="/dojos"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Dojos</span>
          </Link>
        </div>

        <img
          src={mergedDojo.photo || '/assets/images/association/bdwa-association-banner.webp'}
          alt={mergedDojo.name}
          className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                {mergedDojo.centreType}
              </span>
              <h1 className="font-headline text-display-md-mobile md:text-display-md">
                {mergedDojo.name}
              </h1>
              <p className="text-body-md text-light-crimson-text dark:text-dark-crimson-text flex items-center gap-2">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  location_on
                </span>
                <span>{mergedDojo.fullAddress}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-title text-headline-sm">About This Training Centre</h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {mergedDojo.centreOverview || mergedDojo.shortDescription}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-title text-headline-sm">Training Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4">
                  <h3 className="font-title text-title-md mb-1">Morning Session</h3>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {mergedDojo.morningSession}
                  </p>
                </div>
                <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4">
                  <h3 className="font-title text-title-md mb-1">Evening Session</h3>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {mergedDojo.eveningSession}
                  </p>
                </div>
                <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4">
                  <h3 className="font-title text-title-md mb-1">Disciplines &amp; Days</h3>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {mergedDojo.disciplinesOffered} · {mergedDojo.trainingDays}
                  </p>
                </div>
                <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4">
                  <h3 className="font-title text-title-md mb-1">Facilities</h3>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {mergedDojo.facilities}
                  </p>
                </div>
              </div>
            </div>

            {/* Dojo-specific Gallery */}
            {photoItems.length > 0 && (
              <div className="flex flex-col gap-3">
                <h2 className="font-title text-headline-sm">Dojo Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {photoItems.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="lightbox-trigger group relative overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline text-left"
                    >
                      <img
                        src={item.src}
                        alt={item.caption || mergedDojo.name}
                        loading="lazy"
                        className="w-full h-48 object-cover"
                      />
                    </button>
                  ))}
                  {videoItems.map((vid) => (
                    <button
                      key={vid.src}
                      type="button"
                      data-video-trigger
                      onClick={() =>
                        setActiveVideo({
                          title: vid.title || vid.caption || mergedDojo.name,
                          category: 'DOJO VIDEO',
                          poster: vid.src,
                          videoUrl: vid.videoUrl,
                        })
                      }
                      className="group relative overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline text-left h-48"
                    >
                      <img
                        src={vid.src || mergedDojo.photo}
                        alt={vid.title || 'Dojo training video'}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
                          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                            play_arrow
                          </span>
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Dojo-specific Approved Testimonials */}
            {mergedDojo.testimonials?.length > 0 && (
              <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <h2 className="font-title text-headline-sm">Community Feedback</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mergedDojo.testimonials.map((t) => (
                    <article
                      key={t.id}
                      className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-2"
                    >
                      <span className="font-headline text-2xl text-light-crimson-text dark:text-dark-crimson-text leading-none">
                        “
                      </span>
                      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.quote}
                      </p>
                      <p className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface pt-1">
                        {t.name} ·{' '}
                        <span className="text-light-crimson-text dark:text-dark-crimson-text">
                          {t.role}
                        </span>
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enquiry Sidebar */}
          <aside className="lg:col-span-4 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-5">
            <h2 className="font-title text-title-lg">Training Centre Enquiry</h2>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {mergedDojo.contactInfo}
            </p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Interested parents and aspiring athletes can reach out for trial class timings and
              admission guidance.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                to="/contact-us?topic=Dojo%20Information"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change"
              >
                Contact / Enquire
              </Link>
              {mergedDojo.mapLink && isSafeUrl(mergedDojo.mapLink) && (
                <a
                  href={mergedDojo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md hover:bg-primary/15"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    directions
                  </span>
                  <span>View Directions</span>
                </a>
              )}
            </div>
          </aside>
        </section>
      </main>

      <LightboxModal
        isOpen={lightboxIdx !== null}
        items={photoItems}
        currentIndex={lightboxIdx ?? 0}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </PageShell>
  );
}
