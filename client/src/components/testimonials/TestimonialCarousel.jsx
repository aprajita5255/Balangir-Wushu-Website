const carouselBtn =
  'w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:border-primary transition-colors disabled:opacity-40';

export function TestimonialDesktopCarousel({ filtered, safeIdx, setFeaturedIdx, setModalItemIdx }) {
  const featured = filtered[safeIdx] || null;
  const secondary = filtered.filter((_, idx) => idx !== safeIdx).slice(0, 3);

  if (!featured) return null;

  return (
    <section aria-label="Photographic Testimonial Carousel" className="flex flex-col gap-4">
      <div className="hidden md:flex items-stretch gap-4 w-full">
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
                    setModalItemIdx(realIdx);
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

      <div className="flex items-center justify-between pt-1">
        <span className="font-headline text-headline-sm tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {String(safeIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
        </span>
        <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Select any card to feature or expand its full story
        </span>
      </div>
    </section>
  );
}

export function TestimonialMobileCarousel({ filtered }) {
  return (
    <div className="flex md:hidden flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
      {filtered.map((item) => (
        <article
          key={item.id}
          role="button"
          tabIndex={0}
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
  );
}

export function CarouselNavButtons({ prevDisabled, nextDisabled, onPrev, onNext }) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <button
        type="button"
        id="testimonial-prev-btn"
        aria-label="Previous testimonial"
        disabled={prevDisabled}
        onClick={onPrev}
        className={carouselBtn}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          arrow_back
        </span>
      </button>
      <button
        type="button"
        id="testimonial-next-btn"
        aria-label="Next testimonial"
        disabled={nextDisabled}
        onClick={onNext}
        className={carouselBtn}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          arrow_forward
        </span>
      </button>
    </div>
  );
}
