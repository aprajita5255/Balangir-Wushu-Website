import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getRecognitions } from '../services/site';

export default function RecognitionsPage() {
  useDocumentTitle('Recognitions & Affiliations');
  const { data, loading, error, reload } = useFetch(() => getRecognitions(), []);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
          <BackChevron fallbackTo="/about-us" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
          <BackChevron fallbackTo="/about-us" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4 h-full"
              >
                <div className="h-28 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-background flex flex-col items-center justify-center px-4 text-center">
                  <div className="h-8 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                </div>
                <div className="flex flex-col gap-2.5 flex-1">
                  <div className="h-4 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                  <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                  <div className="h-4 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </PageShell>
    );
  }

  const recognitions = data?.recognitions || [];

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
        <BackChevron fallbackTo="/about-us" />

        <section className="flex flex-col gap-3 max-w-3xl">
          <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            OUR ASSOCIATION
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
            RECOGNITIONS &amp; AFFILIATIONS
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Recognised institutions and governing bodies supporting the growth, development and
            promotion of Wushu.
          </p>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="recognition-heading">
          <div className="flex flex-col gap-2">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              INSTITUTIONAL CREDIBILITY
            </span>
            <h2 id="recognition-heading" className="font-headline text-headline-lg tracking-wide">
              RECOGNITION &amp; AFFILIATION
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {recognitions.map((item) => (
              <article
                key={item.organisationName}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-4 h-full"
              >
                <div className="h-28 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-background flex flex-col items-center justify-center px-4 text-center">
                  <span className="font-headline text-headline-md tracking-wider text-light-on-surface dark:text-dark-on-surface">
                    {item.code || item.organisationName}
                  </span>
                  {item.subtitle && (
                    <span className="text-label-sm uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.subtitle}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2.5 flex-1">
                  <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit text-light-crimson-text dark:text-dark-crimson-text">
                    {item.type}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {item.organisationName}
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.shortDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 h-44 md:h-full">
              <img
                src="/assets/images/association/wao-meeting-banner.jpg"
                alt="Wushu Association of Orissa Official Recognition Banner"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 p-6 flex flex-col gap-2.5">
              <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit text-light-crimson-text dark:text-dark-crimson-text">
                OFFICIAL DOCUMENTATION
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Affiliation &amp; Registration Records
              </h3>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Official district registration and annual affiliation renewal records maintained by
                Balangir District Wushu Association (B.D.W.A.) under the Wushu Association of
                Odisha.
              </p>
            </div>
          </article>
        </section>
      </main>
    </PageShell>
  );
}
