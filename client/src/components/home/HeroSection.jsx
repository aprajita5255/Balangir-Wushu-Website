import { Link } from 'react-router-dom';
import { ErrorBanner } from '../common/LoadingState';

const HERO_DISPLAY =
  'hero-display-title text-[clamp(68px,12.4vw,206px)] lg:whitespace-nowrap uppercase text-light-on-surface dark:text-white';
const HERO_INTRO =
  'text-[clamp(15px,1.22vw,20px)] leading-[1.55] text-light-on-surface-variant dark:text-white/90 max-w-[39vw] min-w-[280px] lg:min-w-0';
const HERO_BUTTON =
  'inline-flex items-center justify-center px-[clamp(28px,2.9vw,48px)] py-[clamp(11px,0.95vw,16px)] rounded-none bg-primary text-on-primary font-body text-[clamp(17px,1.48vw,24px)] font-normal hover:opacity-90 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
const HERO_BUTTON_OUTLINE =
  'inline-flex items-center justify-center px-[clamp(28px,2.9vw,48px)] py-[clamp(11px,0.95vw,16px)] rounded-none border border-light-outline dark:border-white/80 bg-transparent text-light-on-surface dark:text-white font-body text-[clamp(17px,1.48vw,24px)] font-normal hover:border-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
const HERO_SMALL_LINE =
  'font-body text-[clamp(20px,2.1vw,34px)] font-normal uppercase tracking-wide text-light-on-surface dark:text-white leading-none';

export function HeroSection({ hero, heroLoading, heroError, reloadHero }) {
  const heroErrorBanner = heroError ? (
    <ErrorBanner message={heroError.message} onRetry={reloadHero} />
  ) : null;

  if (heroLoading && !hero) {
    return (
      <section
        className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0"
        aria-labelledby="home-hero-heading"
      >
        <div className="lg:col-span-6 relative z-10 flex flex-col gap-[clamp(14px,1.35vw,22px)]">
          <div className="flex flex-col gap-4">
            <div className="h-6 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            <div className="h-8 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            <div className="h-4 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            <div className="h-10 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
            <div className="h-10 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
          </div>
          {heroErrorBanner}
        </div>
        <div className="lg:col-span-6 relative z-20 pointer-events-none flex justify-center lg:justify-end items-end">
          <div className="relative w-full max-w-[720px] lg:max-w-none lg:w-[138%] lg:-ml-[34%] lg:translate-y-[2%]">
            <div className="h-96 w-full bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse rounded-md" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0"
      aria-labelledby="home-hero-heading"
    >
      <div className="lg:col-span-6 relative z-10 flex flex-col gap-[clamp(14px,1.35vw,22px)]">
        <span className={HERO_SMALL_LINE}>{hero.smallTopLine}</span>
        <h1 id="home-hero-heading" className={HERO_DISPLAY}>
          {hero.mainHeadingLine1}
          <br />
          {hero.mainHeadingLine2}
        </h1>
        <p className={HERO_INTRO}>{hero.introduction}</p>
        <div className="flex flex-wrap items-center gap-[clamp(16px,1.9vw,30px)] pt-[clamp(12px,1.35vw,22px)]">
          <Link to={hero.mainButtonLink || '/events'} className={HERO_BUTTON}>
            {hero.mainButtonText}
          </Link>
          <Link to={hero.secondButtonLink || '/dojos'} className={HERO_BUTTON_OUTLINE}>
            {hero.secondButtonText}
          </Link>
        </div>
        {heroErrorBanner}
      </div>
      <div className="lg:col-span-6 relative z-20 pointer-events-none flex justify-center lg:justify-end items-end">
        <div className="relative w-full max-w-[720px] lg:max-w-none lg:w-[138%] lg:-ml-[34%] lg:translate-y-[2%]">
          <img
            src={hero.heroImage}
            alt="Wushu athlete performing a traditional Taolu stance in white and crimson uniform"
            className="w-full h-auto object-contain"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 12%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 95%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 12%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 95%, transparent 100%)',
              maskComposite: 'intersect',
            }}
          />
        </div>
      </div>
    </section>
  );
}
