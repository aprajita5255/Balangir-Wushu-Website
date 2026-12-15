import { CARD } from './SectionHeading';
import { isSafeUrl } from '../../utils/safeUrl';

export function BrochurePreview({ brochure }) {
  const brochureUrl = brochure.brochureFileLink;
  const hasBrochure = Boolean(brochureUrl && isSafeUrl(brochureUrl));

  return (
    <section aria-labelledby="home-brochure" className={`${CARD} flex flex-col gap-5`}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="flex-shrink-0 w-full sm:w-1/3">
          <img
            src={brochure.coverPhoto}
            alt="Association Brochure Cover"
            loading="lazy"
            className="w-full h-48 rounded-sm object-cover border border-light-outline-variant dark:border-dark-outline-variant"
          />
        </div>
        <div className="flex-1 flex flex-col gap-3">
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            ASSOCIATION BROCHURE
          </span>
          <h2 className="font-headline text-headline-md tracking-wide uppercase">
            {brochure.sectionHeading}
          </h2>
          <h3 className="font-title text-title-lg">{brochure.brochureTitle}</h3>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-4">
            {brochure.shortDescription}
          </p>
          {hasBrochure ? (
            <a
              href={brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
            >
              Download Brochure
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                open_in_new
              </span>
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change w-fit opacity-60 cursor-not-allowed"
            >
              {brochure.buttonText || 'Brochure Pending Official PDF'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
