import { Link } from 'react-router-dom';

const pillLink =
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit';

const card =
  'rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col';

export function SectionHeading({ eyebrow, title, linkLabel, linkTo, className }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className || ''}`}>
      <div className="flex flex-col gap-2">
        {eyebrow && (
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            {eyebrow}
          </span>
        )}
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          {title}
        </h2>
      </div>
      {linkLabel && (
        <Link to={linkTo} className={pillLink}>
          <span>{linkLabel}</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      )}
    </div>
  );
}

export { pillLink as PILL_LINK, card as CARD };
