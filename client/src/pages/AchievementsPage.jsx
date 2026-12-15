import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getAchievements, computeMedalStats } from '../services/achievements';

const LEVEL_TABS = [
  { key: 'all', label: 'ALL' },
  { key: 'state', label: 'STATE' },
  { key: 'national', label: 'NATIONAL' },
  { key: 'international', label: 'INTERNATIONAL' },
  { key: 'district', label: 'DISTRICT' },
];

export default function AchievementsPage() {
  useDocumentTitle('Achievements');
  const { data, loading, error, reload } = useFetch(() => getAchievements(), []);
  const records = useMemo(() => data?.achievements || [], [data]);

  const [filter, setFilter] = useState('all');
  const [selectedAch, setSelectedAch] = useState(null);

  const visibleTabs = useMemo(() => {
    return LEVEL_TABS.filter((t) => t.key === 'all' || records.some((r) => r.level === t.key));
  }, [records]);

  const filtered = useMemo(() => {
    if (filter === 'all') return records;
    return records.filter((r) => r.level === filter);
  }, [records, filter]);

  const stats = useMemo(() => computeMedalStats(records), [records]);

  useEffect(() => {
    if (!selectedAch) return;
    function onEsc(e) {
      if (e.key === 'Escape') setSelectedAch(null);
    }
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [selectedAch]);

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-background dark:bg-dark-background px-4 py-3 flex flex-col gap-0.5"
              >
                <div className="h-6 w-12 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              </div>
            ))}
          </div>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-10 flex flex-col gap-8">
        <BackChevron fallbackTo="/" />

        {/* Header */}
        <section className="flex flex-col gap-3 max-w-2xl">
          <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            OUR MILESTONES
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide text-light-on-surface dark:text-dark-on-surface">
            ACHIEVEMENTS
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Celebrating the dedication, discipline and accomplishments of Balangir&apos;s Wushu
            athletes across different levels of competition.
          </p>
        </section>

        {/* Medal Statistics Summary (calculated from published records) */}
        <section
          aria-label="Medal statistics"
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 sm:p-6 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              MEDAL STATISTICS (SAMPLE RECORDS)
            </span>
            <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Calculated from published athlete achievement records
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Gold Medals', value: stats.gold },
              { label: 'Silver Medals', value: stats.silver },
              { label: 'Bronze Medals', value: stats.bronze },
              { label: 'State Level', value: stats.state },
              { label: 'National Level', value: stats.national },
              { label: 'International', value: stats.international },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-background dark:bg-dark-background px-4 py-3 flex flex-col gap-0.5"
              >
                <span className="font-headline text-headline-md text-light-crimson-text dark:text-dark-crimson-text">
                  {item.value}
                </span>
                <span className="text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Filter Pills */}
        <section
          className="flex flex-wrap items-center gap-1.5 sm:gap-2.5"
          aria-label="Achievement categories"
        >
          {visibleTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3 sm:px-5 py-1.5 rounded-full border text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  active
                    ? 'border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface'
                    : 'border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </section>

        {/* Achievements Grid */}
        {filtered.length === 0 ? (
          <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center justify-center gap-3">
            <span
              className="material-symbols-outlined text-3xl text-light-crimson-text dark:text-dark-crimson-text"
              aria-hidden="true"
            >
              emoji_events
            </span>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No achievements available in this category yet.
            </p>
          </section>
        ) : (
          <section
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            aria-label="Achievement records"
          >
            {filtered.map((ach) => (
              <article
                key={ach.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedAch(ach)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedAch(ach);
                  }
                }}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col h-full"
              >
                <img
                  src={ach.photo || '/assets/images/wushu/taolu-showcase.webp'}
                  alt={ach.competitionName}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                      {ach.level}
                    </span>
                    <span className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text font-semibold">
                      {ach.year}
                    </span>
                  </div>
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {ach.athleteName}
                  </h2>
                  <p className="text-body-sm font-semibold text-light-crimson-text dark:text-dark-crimson-text">
                    {ach.achievementTitle}
                  </p>
                  <p className="text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    {ach.competitionName}
                  </p>
                  <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {ach.shortDescription}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Association Recognitions & Affiliations Callout */}
        <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              INSTITUTIONAL RECOGNITION
            </span>
            <h2 className="font-headline text-headline-md tracking-wide">
              ASSOCIATION RECOGNITIONS &amp; AFFILIATIONS
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Balangir District Wushu Association is affiliated with the Wushu Association of Odisha
              (WAO) and operates within the recognised state and national Wushu framework.
            </p>
          </div>
          <Link
            to="/about-us/recognitions"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary text-label-lg shrink-0 hover:opacity-90"
          >
            <span>View Recognitions</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </section>

        {/* Achievement Detail Modal */}
        {selectedAch && (
          <div
            id="achievement-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ach-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedAch(null);
            }}
            className="bdwa-modal-backdrop fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <div className="bdwa-modal-panel relative w-full max-w-2xl rounded-md border border-crimson-outline bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface overflow-hidden shadow-2xl">
              <button
                type="button"
                onClick={() => setSelectedAch(null)}
                aria-label="Close achievement details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface/90 dark:bg-black/80 flex items-center justify-center hover:border-primary"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  close
                </span>
              </button>
              <img
                src={selectedAch.photo || '/assets/images/wushu/taolu-showcase.webp'}
                alt={selectedAch.competitionName}
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase tracking-wider">
                    {selectedAch.level} · {selectedAch.ageGroup}
                  </span>
                  <span className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text font-semibold">
                    {selectedAch.year}
                  </span>
                </div>
                <h2 id="ach-modal-title" className="font-title text-headline-md">
                  {selectedAch.athleteName}
                </h2>
                <p className="text-body-md font-semibold text-light-crimson-text dark:text-dark-crimson-text">
                  {selectedAch.achievementTitle} ({selectedAch.medal})
                </p>
                <p className="text-body-sm font-medium">
                  {selectedAch.competitionName}
                  {selectedAch.competitionLocation ? ` · ${selectedAch.competitionLocation}` : ''}
                </p>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                  {selectedAch.fullAchievementStory ||
                    selectedAch.fullStory ||
                    selectedAch.shortDescription}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </PageShell>
  );
}
