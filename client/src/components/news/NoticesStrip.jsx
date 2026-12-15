import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

export function NoticesStrip({ notices }) {
  if (notices.length === 0) return null;

  return (
    <section
      aria-label="Official Announcements and Notices"
      className="rounded-md border border-crimson-outline/70 bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          ANNOUNCEMENTS &amp; NOTICES
        </span>
        <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Official Circulars
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-background dark:bg-dark-background p-4 flex flex-col justify-between gap-2.5"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full border border-crimson-outline text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                  {notice.noticeType} · {notice.importance}
                </span>
                <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {formatDate(notice.dateIssued)}
                </span>
              </div>
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {notice.noticeTitle}
              </h2>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {notice.noticeDetails}
              </p>
            </div>
            {notice.buttonLink && (
              <Link
                to={notice.buttonLink}
                className="text-label-md text-light-crimson-text dark:text-dark-crimson-text hover:underline w-fit"
              >
                {notice.buttonText || 'Read Notice'} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
