import { Link } from 'react-router-dom';

export function TestimonialBreadcrumb() {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
    >
      <Link to="/" className="hover:text-light-on-surface dark:hover:text-dark-on-surface">
        Home
      </Link>
      <span aria-hidden="true">/</span>
      <Link to="/about-us" className="hover:text-light-on-surface dark:hover:text-dark-on-surface">
        About Us
      </Link>
      <span aria-hidden="true">/</span>
      <span className="text-light-on-surface dark:text-dark-on-surface">Testimonials</span>
    </nav>
  );
}

export function TestimonialHeader() {
  return (
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          VOICES OF OUR COMMUNITY
        </span>
        <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
          WHY OUR COMMUNITY BELIEVES IN US
        </h1>
        <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Real experiences, inspiring journeys and voices from athletes, parents and coaches of the
          Balangir Wushu community.
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button type="button" id="testimonial-prev-btn" className="carousel-nav-btn">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <button type="button" id="testimonial-next-btn" className="carousel-nav-btn">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </section>
  );
}

export function TestimonialCategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <section aria-label="Testimonial Categories" className="flex flex-wrap items-center gap-3">
      {categories.map((cat) => {
        const active = activeCategory === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            aria-pressed={active}
            onClick={() => onCategoryChange(cat.key)}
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
  );
}

export function TestimonialEmptyState() {
  return (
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
  );
}
