import { useEffect, useState } from 'react';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getTestimonials, getTestimonialCategories } from '../services/community';
import {
  TestimonialBreadcrumb,
  TestimonialHeader,
  TestimonialCategoryFilter,
  TestimonialEmptyState,
} from '../components/testimonials';
import {
  TestimonialDesktopCarousel,
  TestimonialMobileCarousel,
  CarouselNavButtons,
} from '../components/testimonials';
import { TestimonialModal } from '../components/testimonials';

export default function TestimonialsPage() {
  useDocumentTitle('Testimonials');
  const { data, loading, error, reload } = useFetch(() => getTestimonials('athlete'), []);

  const [activeCategory, setActiveCategory] = useState('athlete');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [modalItemIdx, setModalItemIdx] = useState(null);

  const allItems = data?.testimonials || [];
  const filtered = allItems.filter((item) => item.category === activeCategory);
  const safeIdx = filtered.length ? featuredIdx % filtered.length : 0;

  useEffect(() => {
    if (modalItemIdx === null) return;
    function onKey(e) {
      if (e.key === 'Escape') setModalItemIdx(null);
      if (e.key === 'ArrowLeft' && filtered.length > 1) {
        setModalItemIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      if (e.key === 'ArrowRight' && filtered.length > 1) {
        setModalItemIdx((prev) => (prev + 1) % filtered.length);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalItemIdx, filtered.length]);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/about-us" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/about-us" />
          <div className="flex flex-col gap-3 max-w-3xl">
            <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </main>
      </PageShell>
    );
  }

  const modalItem = modalItemIdx !== null ? filtered[modalItemIdx] : null;

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    setFeaturedIdx(0);
    setModalItemIdx(null);
  };

  const testimonialCategories = getTestimonialCategories();

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
        <BackChevron fallbackTo="/about-us" />

        <TestimonialBreadcrumb />

        <TestimonialHeader />

        <CarouselNavButtons
          filtered={filtered}
          featuredIdx={featuredIdx}
          setFeaturedIdx={setFeaturedIdx}
          prevDisabled={filtered.length <= 1}
          nextDisabled={filtered.length <= 1}
          onPrev={() => setFeaturedIdx((prev) => (prev - 1 + filtered.length) % filtered.length)}
          onNext={() => setFeaturedIdx((prev) => (prev + 1) % filtered.length)}
        />

        <TestimonialCategoryFilter
          categories={testimonialCategories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        {filtered.length === 0 ? (
          <TestimonialEmptyState />
        ) : (
          <>
            <TestimonialDesktopCarousel
              filtered={filtered}
              safeIdx={safeIdx}
              featuredIdx={featuredIdx}
              setFeaturedIdx={setFeaturedIdx}
              setModalItemIdx={setModalItemIdx}
            />

            <TestimonialMobileCarousel filtered={filtered} />
          </>
        )}

        <TestimonialModal
          modalItemIdx={modalItemIdx}
          setModalItemIdx={setModalItemIdx}
          filtered={filtered}
          modalItem={modalItem}
        />
      </main>
    </PageShell>
  );
}
