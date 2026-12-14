import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner, SkeletonGrid } from '../components/common/LoadingState';
import { getMembers, getSiteConfig } from '../services/members';

function MemberCard({ member, isMobile = false }) {
  const isVerified = member.slug === 'yudhisthir-gurhandi';
  return (
    <article
      className={`bdwa-interactive-card relative z-10 w-full rounded-md border ${
        isVerified
          ? 'border-light-outline-variant dark:border-white/15'
          : 'border-light-outline-variant dark:border-white/10'
      } bg-light-surface-container dark:bg-dark-surface-container ${
        isMobile ? 'p-4' : 'p-5 h-full'
      } flex items-center gap-4`}
    >
      <img
        src={member.photo || getSiteConfig().logo}
        alt={member.name}
        loading="lazy"
        className="w-16 h-16 rounded-md object-cover border border-light-outline-variant dark:border-white/10 shrink-0 bg-light-surface-container-high dark:bg-dark-surface-container-high"
      />
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-light-crimson-text dark:text-dark-crimson-text">
          {member.position}
        </span>
        <h2 className="font-title text-title-md leading-snug text-light-on-surface dark:text-dark-on-surface">
          {member.name}
        </h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {member.shortRoleLine}
        </p>
        {!isMobile && (
          <Link
            to={`/about-us/members/${member.slug}`}
            className="mt-2 w-fit inline-flex items-center justify-center px-3.5 py-1.5 rounded-full border border-light-outline dark:border-white/15 bg-transparent text-light-on-surface dark:text-white/90 font-body text-[11px] font-medium uppercase tracking-[0.12em] hover:border-primary/70 hover:text-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Read More
          </Link>
        )}
      </div>
      {isMobile && (
        <Link
          to={`/about-us/members/${member.slug}`}
          className="shrink-0 inline-flex items-center justify-center px-3.5 py-1.5 rounded-full border border-light-outline dark:border-white/15 bg-transparent text-light-on-surface dark:text-white/90 font-body text-[11px] font-medium uppercase tracking-[0.12em] hover:border-primary/70 hover:text-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Read More
        </Link>
      )}
    </article>
  );
}

export default function MembersPage() {
  useDocumentTitle('Association Members');
  const { data, loading, error, reload } = useFetch(() => getMembers(), []);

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
          <SkeletonGrid count={3} />
        </main>
      </PageShell>
    );
  }

  const members = data?.members || [];
  const partners = data?.partners || [];

  const level1 = members.filter((m) => m.group === 'Top Leadership');
  const level2 = members.filter((m) => m.group === 'Senior Office Bearers');
  const level3 = members.filter(
    (m) => m.group === 'Other Office Bearers' || m.group === 'Coaching & Technical'
  );
  const level4 = members.filter((m) => m.group === 'Executive Committee');

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
        <BackChevron fallbackTo="/about-us" />

        <section className="flex flex-col gap-2 max-w-3xl">
          <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            OUR LEADERSHIP
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
            ASSOCIATION MEMBERS
          </h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Meet the people behind Balangir District Wushu Association. Discover the leadership,
            committee members and individuals working together to strengthen the Wushu community.
          </p>
        </section>

        {members.length === 0 ? (
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              people
            </span>
            <h2 className="font-title text-title-lg">No members found.</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Member details will appear here once published.
            </p>
          </section>
        ) : (
          <>
            {/* Desktop & Tablet Organisational Hierarchy */}
            <section
              aria-label="Organisational Hierarchy Directory"
              className="hidden md:flex flex-col items-center w-full"
            >
              {level1.length > 0 && (
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-light-crimson-text dark:text-dark-crimson-text mb-3">
                    Level 1 · Top Leadership
                  </span>
                  <div className="w-[340px]">
                    <MemberCard member={level1[0]} />
                  </div>
                  <div className="w-px h-8 bg-primary/35" aria-hidden="true" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-light-crimson-text dark:text-dark-crimson-text py-2">
                    Level 2 · Senior Office Bearers
                  </span>
                  <div className="w-px h-6 bg-primary/35" aria-hidden="true" />
                </div>
              )}

              {level2.length > 0 && (
                <div className="grid grid-cols-3 w-full max-w-6xl">
                  {level2.map((member, idx) => (
                    <div key={member.slug} className="flex flex-col items-center px-4">
                      <div className="w-full flex flex-col items-center" aria-hidden="true">
                        <div
                          className={`h-px bg-primary/35 ${
                            idx === 0
                              ? 'w-1/2 self-end'
                              : idx === level2.length - 1
                                ? 'w-1/2 self-start'
                                : 'w-full'
                          }`}
                        />
                        <div className="w-px h-7 bg-primary/35" />
                      </div>
                      <MemberCard member={member} />
                    </div>
                  ))}
                </div>
              )}

              {level3.length > 0 && (
                <>
                  <div className="flex flex-col items-center">
                    <div className="w-px h-8 bg-primary/35" aria-hidden="true" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-light-crimson-text dark:text-dark-crimson-text py-2">
                      Level 3 · Other Office Bearers
                    </span>
                    <div className="w-px h-6 bg-primary/35" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-2 w-full max-w-4xl">
                    {level3.map((member, idx) => (
                      <div key={member.slug} className="flex flex-col items-center px-4">
                        <div className="w-full flex flex-col items-center" aria-hidden="true">
                          <div
                            className={`h-px bg-primary/35 ${
                              idx === 0 ? 'w-1/2 self-end' : 'w-1/2 self-start'
                            }`}
                          />
                          <div className="w-px h-7 bg-primary/35" />
                        </div>
                        <MemberCard member={member} />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {level4.length > 0 && (
                <>
                  <div className="flex flex-col items-center">
                    <div className="w-px h-8 bg-primary/35" aria-hidden="true" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-light-crimson-text dark:text-dark-crimson-text py-2">
                      Level 4 · Executive Committee
                    </span>
                    <div className="w-px h-6 bg-primary/35" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-3 w-full max-w-6xl">
                    {level4.map((member, idx) => (
                      <div key={member.slug} className="flex flex-col items-center px-4">
                        <div className="w-full flex flex-col items-center" aria-hidden="true">
                          <div
                            className={`h-px bg-primary/35 ${
                              idx === 0
                                ? 'w-1/2 self-end'
                                : idx === level4.length - 1
                                  ? 'w-1/2 self-start'
                                  : 'w-full'
                            }`}
                          />
                          <div className="w-px h-7 bg-primary/35" />
                        </div>
                        <MemberCard member={member} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>

            {/* Mobile Vertical Organisational Hierarchy */}
            <section
              aria-label="Mobile Organisational Hierarchy"
              className="flex md:hidden flex-col items-stretch w-full"
            >
              {[
                { label: 'Level 1 · Top Leadership', items: level1 },
                { label: 'Level 2 · Senior Office Bearers', items: level2 },
                { label: 'Level 3 · Other Office Bearers', items: level3 },
                { label: 'Level 4 · Executive Committee', items: level4 },
              ]
                .filter((lvl) => lvl.items.length > 0)
                .map((lvl, idx) => (
                  <div key={lvl.label} className="flex flex-col items-stretch">
                    {idx > 0 && (
                      <div className="w-px h-5 bg-primary/35 mx-auto" aria-hidden="true" />
                    )}
                    <div className="flex justify-center py-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-light-crimson-text dark:text-dark-crimson-text">
                        {lvl.label}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      {lvl.items.map((member) => (
                        <MemberCard key={member.slug} member={member} isMobile />
                      ))}
                    </div>
                  </div>
                ))}
            </section>
          </>
        )}

        {/* Our Sponsors & Partners */}
        <section
          className="pt-10 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6"
          aria-labelledby="sponsors-heading"
        >
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              PARTNERSHIPS &amp; SUPPORT
            </span>
            <h2 id="sponsors-heading" className="font-headline text-headline-lg tracking-wide">
              OUR SPONSORS &amp; PARTNERS
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Recognising the sports authorities, federations, and official partners affiliated with
              the Wushu Association of Odisha supporting the growth and promotion of Wushu.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 items-stretch">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] rounded-md border border-light-outline-variant dark:border-white/10 bg-light-surface-container dark:bg-dark-surface-container p-4 flex flex-col items-center justify-between gap-3 text-center"
              >
                <div className="w-full h-20 rounded-sm bg-white p-2.5 flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <span className="text-label-sm font-medium text-light-on-surface dark:text-dark-on-surface leading-tight">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
