export function SkeletonGrid({ count = 3, cols = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={`grid ${cols} gap-6`} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden animate-pulse"
        >
          <div className="w-full h-48 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          <div className="p-6 flex flex-col gap-3">
            <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-6 w-3/4 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-md border border-error/50 bg-error/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-start gap-3">
        <span className="material-symbols-outlined text-2xl text-error shrink-0" aria-hidden="true">
          error
        </span>
        <p className="text-body-md text-light-on-surface dark:text-dark-on-surface">
          {message || 'Unable to load this section right now. Please try again.'}
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-5 py-2 rounded-sm bg-primary text-on-primary text-label-md shrink-0"
        >
          Retry
        </button>
      )}
    </div>
  );
}
