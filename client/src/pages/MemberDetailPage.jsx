import { Link, useParams, useSearchParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { publicApi } from '../api/publicApi';
import { MEMBER_DETAILS_MAP } from '../data/membersData';
import { SITE_CONFIG } from '../data/siteData';

export default function MemberDetailPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const resolvedSlug = slug || searchParams.get('member') || 'yudhisthir-gurhandi';

  const { data } = useFetch(
    () => publicApi.getMemberBySlug(resolvedSlug).catch(() => null),
    [resolvedSlug]
  );

  const fallback = MEMBER_DETAILS_MAP[resolvedSlug] || {
    badge: 'EXECUTIVE COMMITTEE',
    name: resolvedSlug.replace(/-/g, ' ').toUpperCase(),
    designation: 'Executive Committee Member, B.D.W.A. [Sample]',
    bio: '[Sample Placeholder Bio] Contributes to district Wushu governance, competition organisation, and community outreach.',
    role: '[Sample Placeholder] Supports association programs, dojo coordination, and athlete welfare.',
    experience: '[Official biography and experience to be added once verified.]',
    contributions: '[Wushu background and contributions to be added once verified.]',
    photo: SITE_CONFIG.logo,
  };

  const member = data?.member
    ? {
        badge: data.member.position?.toUpperCase() || fallback.badge,
        name: data.member.name?.toUpperCase() || fallback.name,
        designation: data.member.shortRoleLine || fallback.designation,
        bio: data.member.shortIntroduction || fallback.bio,
        role: data.member.roleResponsibilities || fallback.role,
        experience: data.member.relevantExperience || fallback.experience,
        contributions: data.member.contributions || fallback.contributions,
        photo: data.member.photo || fallback.photo,
      }
    : fallback;

  useDocumentTitle(member.name);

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
              <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-3">
            <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
              {member.badge}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md tracking-wide">
              {member.name}
            </h1>
            <p className="text-title-md text-light-crimson-text dark:text-dark-crimson-text">
              {member.designation}
            </p>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {member.bio}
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
              {member.role}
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
              {member.experience}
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
              {member.contributions}
            </p>
          </article>
        </section>
      </main>
    </PageShell>
  );
}
