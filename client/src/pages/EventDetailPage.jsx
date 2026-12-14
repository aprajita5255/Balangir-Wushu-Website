import { useState } from 'react';
import { useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import LightboxModal from '../components/common/LightboxModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getEventBySlug } from '../services/events';
import {
  EventNavLinks,
  EventOverviewSection,
  EventHighlightsSection,
  EventSubEventsSection,
  EventGallerySection,
  RelatedEventsSection,
} from '../components/events/detail/EventSections';

export default function EventDetailPage() {
  const { slug } = useParams();
  const { data, loading, error, reload } = useFetch(() => getEventBySlug(slug), [slug]);

  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentTitle(data?.event?.eventName || '');

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <div className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-6 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </div>
            <aside className="lg:col-span-4 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </aside>
          </div>
        </main>
      </PageShell>
    );
  }

  const event = data?.event;

  if (!event) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
          <BackChevron fallbackTo="/events" className="-mb-6" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              event
            </span>
            <h2 className="font-title text-title-lg">Event not found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The event could not be found.
            </p>
          </section>
        </main>
      </PageShell>
    );
  }

  const subEvents = data?.subEvents || event.subEvents || [];
  const gallery = event.gallery || [];
  const relatedEvents = (event.relatedSlugs || []).map((_s) => null).filter(Boolean);

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-10">
        <BackChevron fallbackTo="/events" className="-mb-6" />

        <EventNavLinks event={event} subEvents={subEvents} gallery={gallery} />

        <EventOverviewSection event={event} />
        <EventHighlightsSection event={event} />
        <EventSubEventsSection subEvents={subEvents} />
        <EventGallerySection gallery={gallery} setLightboxIdx={setLightboxIdx} />
        <RelatedEventsSection relatedEvents={relatedEvents} />
      </main>

      <LightboxModal
        isOpen={lightboxIdx !== null}
        items={gallery}
        currentIndex={lightboxIdx ?? 0}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
        ariaLabel="Event photo viewer"
      />
    </PageShell>
  );
}
