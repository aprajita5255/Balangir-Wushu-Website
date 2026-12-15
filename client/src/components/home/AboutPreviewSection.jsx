import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';

export function AboutPreviewSection({ aboutData }) {
  return (
    <section aria-labelledby="home-about" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <article className={`${CARD} flex-row flex-wrap lg:flex-nowrap`}>
        <img
          src={aboutData.associationPreviewPhoto}
          alt="Balangir District Wushu Association training hall"
          loading="lazy"
          className="w-full lg:w-1/2 h-52 lg:h-auto object-cover"
        />
        <div className="p-6 flex flex-col gap-3 flex-1">
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            ABOUT US
          </span>
          <h2 className="font-headline text-headline-md tracking-wide">
            {aboutData.associationPreviewHeading}
          </h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {aboutData.associationPreviewIntro}
          </p>
          <Link
            to="/about-us"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            Learn More
          </Link>
        </div>
      </article>
      <article className={`${CARD} flex-row flex-wrap lg:flex-nowrap`}>
        <img
          src={aboutData.wushuPreviewPhoto}
          alt="Taolu routine performance"
          loading="lazy"
          className="w-full lg:w-1/2 h-52 lg:h-auto object-cover"
        />
        <div className="p-6 flex flex-col gap-3 flex-1">
          <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            THE SPORT
          </span>
          <h2 className="font-headline text-headline-md tracking-wide">
            {aboutData.wushuPreviewHeading}
          </h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {aboutData.wushuPreviewIntro}
          </p>
          <Link
            to="/gallery"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            View Gallery
          </Link>
        </div>
      </article>
    </section>
  );
}
