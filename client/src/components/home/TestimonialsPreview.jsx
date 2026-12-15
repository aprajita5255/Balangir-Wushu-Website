import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';

export function TestimonialsPreview({
  testimonials,
  testimonialsLoading,
  testimonialsError,
  reloadTestimonials,
}) {
  const testimonialsErrorBanner = testimonialsError ? (
    <ErrorBanner message={testimonialsError.message} onRetry={reloadTestimonials} />
  ) : null;

  return (
    <section aria-labelledby="home-testimonials" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          WHAT PEOPLE SAY
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Testimonials
        </h2>
      </div>
      <div>
        {testimonialsLoading && !testimonials.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : testimonialsErrorBanner ? (
          testimonialsErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No testimonials available.
              </p>
            ) : (
              testimonials.slice(0, 3).map((t) => (
                <article key={t.id} className={CARD}>
                  <img
                    src={t.photo}
                    alt={t.name}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {t.categoryLabel}
                    </span>
                    <h3 className="font-title text-title-lg">{t.name}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                      {t.role}
                    </p>
                    <p className="text-body-md text-light-on-surface dark:text-dark-on-surface line-clamp-3 flex-1">
                      "{t.quote}"
                    </p>
                    <Link
                      to="/testimonials"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      Read More
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
