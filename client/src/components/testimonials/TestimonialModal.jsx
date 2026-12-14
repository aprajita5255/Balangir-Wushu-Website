import { useEffect } from 'react';

export function TestimonialModal({ modalItemIdx, setModalItemIdx, filtered, modalItem }) {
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
  }, [modalItemIdx, filtered.length, setModalItemIdx]);

  if (!modalItem) return null;

  return (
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
  );
}
