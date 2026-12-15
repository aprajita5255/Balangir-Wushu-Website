import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';
import { formatDate } from '../../utils/formatDate';

export function LiveUpdatesTicker({
  notices,
  liveUpdatesLoading,
  liveUpdatesError,
  reloadLiveUpdates,
}) {
  const liveUpdatesErrorBanner = liveUpdatesError ? (
    <ErrorBanner message={liveUpdatesError.message} onRetry={reloadLiveUpdates} />
  ) : null;

  return (
    <section aria-labelledby="home-live-updates" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          LIVE UPDATES
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Announcements &amp; Notices
        </h2>
      </div>
      <div>
        {liveUpdatesLoading && !notices.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : liveUpdatesErrorBanner ? (
          liveUpdatesErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {notices.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No live updates available.
              </p>
            ) : (
              notices.slice(0, 3).map((notice) => (
                <article key={notice.id} className={CARD}>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                      {notice.importance || 'General'}
                    </span>
                    <h3 className="font-title text-title-lg line-clamp-2">{notice.noticeTitle}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                      {notice.noticeDetails}
                    </p>
                    <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-auto">
                      <span>{formatDate(notice.dateIssued)}</span>
                    </div>
                    <Link
                      to={notice.buttonLink || '/news'}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      {notice.buttonText || 'Read Notice'}
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
