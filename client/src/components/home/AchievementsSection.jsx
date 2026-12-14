import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';

export function AchievementsSection({
  allAchievements,
  stats,
  achievementsLoading,
  achievementsError,
  reloadAchievements,
}) {
  const achievementsErrorBanner = achievementsError ? (
    <ErrorBanner message={achievementsError.message} onRetry={reloadAchievements} />
  ) : null;

  return (
    <section aria-labelledby="home-achievements" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          MEDAL TALLY [SAMPLE RECORDS]
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Achievements
        </h2>
      </div>
      <div>
        {achievementsLoading && !allAchievements.length ? (
          <SkeletonGrid count={4} cols="grid-cols-2 lg:grid-cols-4 gap-4" />
        ) : achievementsErrorBanner ? (
          achievementsErrorBanner
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Gold Medals', value: stats.gold },
              { label: 'Silver Medals', value: stats.silver },
              { label: 'Bronze Medals', value: stats.bronze },
              { label: 'Total Records', value: stats.total },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-1"
              >
                <span className="font-headline text-headline-lg text-light-crimson-text dark:text-dark-crimson-text">
                  {item.value}
                </span>
                <span className="text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
