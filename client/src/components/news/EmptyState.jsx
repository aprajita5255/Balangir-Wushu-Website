export function NewsEmptyState({ setCategory }) {
  return (
    <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-3">
      <span
        className="material-symbols-outlined text-3xl text-light-crimson-text dark:text-dark-crimson-text"
        aria-hidden="true"
      >
        newspaper
      </span>
      <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
        No news articles found in this category yet.
      </p>
      <button
        type="button"
        onClick={() => setCategory('all')}
        className="px-5 py-2 rounded-full border border-crimson-outline text-label-md hover:bg-primary/15"
      >
        Show All News
      </button>
    </section>
  );
}

export function EmptyState({ description, onAction, actionLabel }) {
  return (
    <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-10 text-center flex flex-col items-center gap-3">
      {description && (
        <span
          className="material-symbols-outlined text-3xl text-light-crimson-text dark:text-dark-crimson-text"
          aria-hidden="true"
        >
          {description && '📭'}
        </span>
      )}
      <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {description}
      </p>
      {onAction && actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="px-5 py-2 rounded-full border border-crimson-outline text-label-md hover:bg-primary/15"
        >
          {actionLabel}
        </button>
      )}
    </section>
  );
}
