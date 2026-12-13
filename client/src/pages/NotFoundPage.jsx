import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-16 flex flex-col gap-8">
        <BackChevron fallbackTo="/" />
        <section
          className="flex-1 flex items-center justify-center py-8"
          aria-labelledby="not-found-heading"
        >
          <div className="w-full max-w-2xl rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-10 flex flex-col items-start gap-5">
            <span className="px-4 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
              404 · Page Not Found
            </span>
            <h1
              id="not-found-heading"
              className="font-headline text-display-md-mobile md:text-display-md uppercase tracking-wide text-light-on-surface dark:text-dark-on-surface"
            >
              Page Not Found
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The page you are looking for could not be found on the Balangir District Wushu
              Association portal.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-7 py-3 rounded-none bg-primary text-on-primary font-body text-label-lg hover:opacity-90 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Return to Home
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
