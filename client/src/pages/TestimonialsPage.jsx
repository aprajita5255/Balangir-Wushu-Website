import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getTestimonials, getTestimonialCategories } from '../services/community';

export default function TestimonialsPage() {
  useDocumentTitle('Testimonials');
  const { data, loading, error, reload } = useFetch(() => getTestimonials('athlete'), []);

  const [activeCategory, setActiveCategory] = useState('athlete');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [modalItemIdx, setModalItemIdx] = useState(null);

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

  const allItems = data?.testimonials || [];

  const filtered = allItems.filter((item) => item.category === activeCategory);
  const safeIdx = filtered.length ? featuredIdx % filtered.length : 0;
  const featured = filtered[safeIdx] || null;
  const secondary = filtered.filter((_, idx) => idx !== safeIdx).slice(0, 3);

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    setFeaturedIdx(0);
    setModalItemIdx(null);
  };

  const modalItem = modalItemIdx !== null ? filtered[modalItemIdx] : null;

  const testimonialCategories = getTestimonialCategories();

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
        <BackChevron fallbackTo="/about-us" />

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          <Link to="/" className="hover:text-light-on-surface dark:hover:text-dark-on-surface">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/about-us"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
          >
            About Us
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface dark:text-dark-on-surface">Testimonials</span>
        </nav>

        {/* Page Header + Carousel Arrows */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              VOICES OF OUR COMMUNITY
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
              WHY OUR COMMUNITY BELIEVES IN US
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Real experiences, inspiring journeys and voices from athletes, parents and coaches of
              the Balangir Wushu community.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              id="testimonial-prev-btn"
              aria-label="Previous testimonial"
              disabled={filtered.length <= 1}
              onClick={() =>
                setFeaturedIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
              }
              className="w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:border-primary transition-colors disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              id="testimonial-next-btn"
              aria-label="Next testimonial"
              disabled={filtered.length <= 1}
              onClick={() => setFeaturedIdx((prev) => (prev + 1) % filtered.length)}
              className="w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:border-primary transition-colors disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        {/* Category Filter Pills */}
        <section aria-label="Testimonial Categories" className="flex flex-wrap items-center gap-3">
          {testimonialCategories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(cat.key)}
                className={`px-5 py-2.5 rounded-full border text-label-md uppercase tracking-wider transition-colors ${
                  active
                    ? 'border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface'
                    : 'border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:border-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </section>

        {/* Carousel */}
        {filtered.length === 0 ? (
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-3">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              format_quote
            </span>
            <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
              Testimonials from this category will appear here once approved.
            </p>
          </section>
        ) : (
          <section aria-label="Photographic Testimonial Carousel" className="flex flex-col gap-4">
            {/* Desktop Layout */}
            <div className="hidden md:flex items-stretch gap-4 w-full">
              {featured && (
                <div className="w-[47%] shrink-0">
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => setModalItemIdx(safeIdx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModalItemIdx(safeIdx);
                      }
                    }}
                    className="h-full min-h-[380px] rounded-md border border-crimson-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden grid grid-cols-12"
                  >
                    <div className="col-span-5 h-full">
                      <img
                        src={featured.photo}
                        alt={featured.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="col-span-7 p-6 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <span className="font-headline text-3xl leading-none text-light-crimson-text dark:text-dark-crimson-text">
                          “
                        </span>
                        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                          {featured.name}
                        </h2>
                        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-5">
                          {featured.quote}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                        <span className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text">
                          {featured.role}
                        </span>
                        <span className="text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface">
                          Read Full →
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              )}

              <div className="flex-1 grid grid-cols-3 gap-4">
                {secondary.map((item) => {
                  const realIdx = filtered.findIndex((x) => x.id === item.id);
                  return (
                    <article
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setFeaturedIdx(realIdx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFeaturedIdx(realIdx);
                        }
                      }}
                      className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between"
                    >
                      <img
                        src={item.photo}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
                        <div>
                          <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                            {item.name}
                          </h3>
                          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 mt-1">
                            {item.quote}
                          </p>
                        </div>
                        <span className="text-label-sm text-light-crimson-text dark:text-dark-crimson-text pt-2">
                          {item.role}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Mobile Horizontal Swipe Carousel */}
            <div className="flex md:hidden flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
              {filtered.map((item, idx) => (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setModalItemIdx(idx)}
                  className="snap-start shrink-0 w-[84%] rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col"
                >
                  <img src={item.photo} alt={item.name} className="w-full h-48 object-cover" />
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg">{item.name}</h3>
                    <p className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text">
                      {item.role}
                    </p>
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.quote}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-headline text-headline-sm tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {String(safeIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
              <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Select any card to feature or expand its full story
              </span>
            </div>
          </section>
        )}

        {/* Expandable Testimonial Modal */}
        {modalItem && (
          <div
            id="testimonial-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-contributor-name"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalItemIdx(null);
            }}
            className="bdwa-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          >
            <div
              id="testimonial-modal-panel"
              className="bdwa-modal-panel relative w-full md:w-[82%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-md border border-crimson-outline bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface p-6 sm:p-8 lg:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalItemIdx(null)}
                aria-label="Close testimonial popup"
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface flex items-center justify-center hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  close
                </span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start pt-2">
                <div className="md:col-span-5 flex flex-col gap-3">
                  <div className="aspect-[4/5] w-full max-w-xs mx-auto md:max-w-none rounded-md overflow-hidden border border-crimson-outline">
                    <img
                      src={modalItem.photo}
                      alt={modalItem.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <p className="font-title text-title-md">{modalItem.name}</p>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {modalItem.role}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col gap-4 pr-2">
                  <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                    {modalItem.categoryLabel || 'TESTIMONIAL'}
                  </span>
                  <h2
                    id="modal-contributor-name"
                    className="font-headline text-display-md-mobile md:text-display-md tracking-wide"
                  >
                    {modalItem.name}
                  </h2>
                  <p className="text-title-md text-light-crimson-text dark:text-dark-crimson-text">
                    {modalItem.role}
                  </p>

                  <div className="relative pt-2">
                    <span
                      className="font-headline text-4xl leading-none text-light-crimson-text dark:text-dark-crimson-text block mb-1"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <blockquote className="text-body-lg text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                      {modalItem.quote}
                    </blockquote>
                  </div>

                  {modalItem.story && (
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                      {modalItem.story}
                    </p>
                  )}

                  {modalItem.status && (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                      {modalItem.status}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-body-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {String(modalItemIdx + 1).padStart(2, '0')} /{' '}
                      {String(filtered.length).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setModalItemIdx((modalItemIdx - 1 + filtered.length) % filtered.length)
                        }
                        aria-label="Previous testimonial in popup"
                        className="w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline flex items-center justify-center hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">
                          arrow_back
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalItemIdx((modalItemIdx + 1) % filtered.length)}
                        aria-label="Next testimonial in popup"
                        className="w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline flex items-center justify-center hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </PageShell>
  );
}
