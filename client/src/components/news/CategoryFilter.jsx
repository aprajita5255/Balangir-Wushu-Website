const pillClass = (active) =>
  active
    ? 'px-4 py-1.5 rounded-full border border-primary bg-primary/15 text-light-on-surface dark:text-dark-on-surface text-label-sm uppercase tracking-wider transition-colors duration-state-change'
    : 'px-4 py-1.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface text-label-sm uppercase tracking-wider hover:bg-primary/15 transition-colors duration-state-change';

export function CategoryFilter({
  categories,
  otherCategories,
  category,
  setCategory,
  othersOpen,
  setOthersOpen,
  othersRef,
  isOtherActive,
}) {
  return (
    <section className="flex flex-wrap items-center gap-2.5" aria-label="News categories">
      {categories.map((cat) => (
        <button
          key={cat.key}
          type="button"
          onClick={() => {
            setCategory(cat.key);
            setOthersOpen(false);
          }}
          aria-pressed={category === cat.key}
          className={pillClass(category === cat.key)}
        >
          {cat.label}
        </button>
      ))}

      <div ref={othersRef} className="relative">
        <button
          type="button"
          id="others-filter-btn"
          aria-haspopup="true"
          aria-expanded={othersOpen}
          onClick={(e) => {
            e.stopPropagation();
            setOthersOpen((prev) => !prev);
          }}
          className={`inline-flex items-center gap-1.5 ${pillClass(isOtherActive)}`}
        >
          <span>OTHERS</span>
          <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">
            expand_more
          </span>
        </button>
        {othersOpen && (
          <div
            id="others-filter-dropdown"
            role="menu"
            className="absolute left-0 mt-2 w-48 rounded-DEFAULT border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface-container py-1 z-30 shadow-lg"
          >
            {otherCategories.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="menuitem"
                onClick={() => {
                  setCategory(opt.key);
                  setOthersOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change ${
                  category === opt.key ? 'bg-primary/15 font-semibold' : ''
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
