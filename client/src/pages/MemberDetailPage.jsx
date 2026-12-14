import { Link, useParams, useSearchParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getMemberBySlug } from '../services/members';

export default function MemberDetailPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const resolvedSlug = slug || searchParams.get('member') || 'yudhisthir-gurhandi';

  const { data, loading, error, reload } = useFetch(
    () => getMemberBySlug(resolvedSlug),
    [resolvedSlug]
  );

  useDocumentTitle(data?.member?.name || '');

  const member = data?.member || null;

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/about-us/members" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/about-us/members" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <div className="aspect-square w-full max-w-xs mx-auto rounded-md overflow-hidden border border-crimson-outline bg-light-surface-container-high dark:bg-dark-surface-container-high">
                <div className="h-48 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              </div>
            </div>
            <div className="md:col-span-8 flex flex-col gap-3">
              <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-6 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </div>
          </div>
        </main>
      </PageShell>
    );
  }

  if (!member) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/about-us/members" />
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              person_off
            </span>
            <h2 className="font-title text-title-lg">Member not found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The member profile could not be found.
            </p>
          </section>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
        <BackChevron fallbackTo="/about-us/members" />

        <div>
          <Link
            to="/about-us/members"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_back
            </span>
            <span>BACK TO ASSOCIATION MEMBERS</span>
          </Link>
        </div>

        {/* Member Profile Header */}
        <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <div className="aspect-square w-full max-w-xs mx-auto rounded-md overflow-hidden border border-crimson-outline bg-light-surface-container-high dark:bg-dark-surface-container-high">
              <img
                src={member.photo || '/assets/images/logo/bdwa-logo-256.webp'}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-3">
            <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
              {member.position?.toUpperCase() || 'EXECUTIVE COMMITTEE'}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md tracking-wide">
              {member.name}
            </h1>
            <p className="text-title-md text-light-crimson-text dark:text-dark-crimson-text">
              {member.shortRoleLine}
            </p>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {member.bio || '[Official biography to be added once verified.]'}
            </p>
          </div>
        </section>

        {/* Structured Profile Details */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-3">
            <span
              className="material-symbols-outlined text-2xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              assignment_ind
            </span>
            <h2 className="font-title text-title-lg">Role &amp; Responsibilities</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {member.role || '[Role description to be added once verified.]'}
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-3">
            <span
              className="material-symbols-outlined text-2xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              workspace_premium
            </span>
            <h2 className="font-title text-title-lg">Relevant Experience</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {member.experience ||
                '[Official biography and experience to be added once verified.]'}
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-3">
            <span
              className="material-symbols-outlined text-2xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              sports_martial_arts
            </span>
            <h2 className="font-title text-title-lg">Wushu Background &amp; Contributions</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {member.contributions ||
                '[Wushu background and contributions to be added once verified.]'}
            </p>
          </article>
        </section>
      </main>
    </PageShell>
  );
}
