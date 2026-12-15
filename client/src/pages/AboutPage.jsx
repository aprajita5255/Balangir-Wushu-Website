import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getAbout, getBrochure } from '../services/site';
import { BrochurePreview } from '../components/home';

export default function AboutPage() {
  useDocumentTitle('About Us');
  const { data, loading, error, reload } = useFetch(() => getAbout(), []);

  if (error) {
    return (
      <PageShell glowStyle="radial-gradient(circle at 90% 42%, rgba(110, 0, 0, 0.45) 0%, rgba(110, 0, 0, 0.14) 35%, rgba(0, 0, 0, 0) 68%)">
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell glowStyle="radial-gradient(circle at 90% 42%, rgba(110, 0, 0, 0.45) 0%, rgba(110, 0, 0, 0.14) 35%, rgba(0, 0, 0, 0) 68%)">
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-7 flex flex-col gap-5 h-full">
            <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-6 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-7 flex flex-col gap-5 h-full">
            <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-6 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </main>
      </PageShell>
    );
  }

  const about = data?.about;
  const brochure = getBrochure();

  return (
    <PageShell glowStyle="radial-gradient(circle at 90% 42%, rgba(110, 0, 0, 0.45) 0%, rgba(110, 0, 0, 0.14) 35%, rgba(0, 0, 0, 0) 68%)">
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
        <BackChevron fallbackTo="/" />

        {/* Page Header Row */}
        <section
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          aria-labelledby="about-heading"
        >
          <div className="flex items-center gap-4">
            <h1
              id="about-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase tracking-wide text-light-on-surface dark:text-dark-on-surface"
            >
              {about.heading}
            </h1>
            <span
              className="hidden sm:block h-px w-24 bg-gradient-to-r from-light-outline dark:from-dark-outline to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/testimonials"
              className="inline-flex items-center justify-center px-5 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md hover:bg-primary/15 hover:border-primary transition-colors duration-state-change"
            >
              Our Testimonials
            </Link>
            <Link
              to="/about-us/recognitions"
              className="inline-flex items-center justify-center px-5 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md hover:bg-primary/15 hover:border-primary transition-colors duration-state-change"
            >
              Our Recognitions
            </Link>
          </div>
        </section>

        {/* Two-Column Feature Cards */}
        <section
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
          aria-label="About Wushu and Balangir District Wushu Association"
        >
          {/* Left Card: WUSHU */}
          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-7 flex flex-col gap-5 h-full">
            <span className="px-4 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider w-fit text-light-on-surface dark:text-dark-on-surface">
              WUSHU
            </span>

            <div className="flex flex-col gap-4">
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                <span className="text-headline-md font-semibold text-light-crimson-text dark:text-dark-crimson-text leading-none mr-0.5">
                  W
                </span>
                {about.wushuIntro1}
              </p>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {about.wushuIntro2}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto pt-2">
              <div className="flex flex-col items-center gap-2.5">
                <div className="w-full h-44 rounded-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-high dark:bg-dark-background flex items-center justify-center">
                  <img
                    src={about.taoluImage}
                    alt="Taolu routines competition showcase"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-body text-label-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                  TAOLU
                </span>
              </div>
              <div className="flex flex-col items-center gap-2.5">
                <div className="w-full h-44 rounded-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant">
                  <img
                    src={about.sandaImage}
                    alt="Sanda free-fighting competition showcase"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-body text-label-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                  SANDA
                </span>
              </div>
            </div>
          </article>

          {/* Right Card: ASSOCIATION & MEMBERS */}
          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-7 flex flex-col gap-5 h-full">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-4 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                ASSOCIATION
              </span>
              <Link
                to="/about-us/members"
                className="px-4 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 hover:border-primary transition-colors duration-state-change"
              >
                MEMBERS
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm uppercase tracking-wide text-light-on-surface dark:text-dark-on-surface">
                {about.associationHeading}
              </h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                <span className="text-headline-md font-semibold text-light-crimson-text dark:text-dark-crimson-text leading-none mr-0.5">
                  T
                </span>
                {about.associationIntro1}
              </p>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {about.associationIntro2}
              </p>
            </div>

            <div className="flex flex-col gap-3 mt-auto pt-2">
              <span className="font-body text-label-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                INSIDE ASSOCIATION :
              </span>
              <div className="grid grid-cols-2 gap-4">
                {about.insideImages.map((img) => (
                  <div
                    key={img.src}
                    className="w-full h-44 rounded-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        {/* Brochure Section */}
        <BrochurePreview brochure={brochure} />
      </main>
    </PageShell>
  );
}
