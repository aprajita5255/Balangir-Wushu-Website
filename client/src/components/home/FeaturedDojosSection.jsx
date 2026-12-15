import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';

export function FeaturedDojosSection({
  featuredDojos,
  allDojos,
  dojosLoading,
  dojosError,
  reloadDojos,
}) {
  const dojosErrorBanner = dojosError ? (
    <ErrorBanner message={dojosError.message} onRetry={reloadDojos} />
  ) : null;

  return (
    <section aria-labelledby="home-dojos" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          TRAINING CENTRES
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Featured Dojos
        </h2>
      </div>
      <div>
        {dojosLoading && !allDojos.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : dojosErrorBanner ? (
          dojosErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredDojos.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No dojos available.
              </p>
            ) : (
              featuredDojos.map((dojo) => (
                <article key={dojo.slug} className={CARD}>
                  <img
                    src={dojo.photo}
                    alt={dojo.name}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                      {dojo.centreType}
                    </span>
                    <h3 className="font-title text-title-lg">{dojo.name}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {dojo.areaAddress}
                    </p>
                    <Link
                      to={`/dojos/${dojo.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      View Details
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
