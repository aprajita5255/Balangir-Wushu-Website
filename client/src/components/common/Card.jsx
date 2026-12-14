export function Card({ children, className }) {
  const base =
    'rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col';

  return (
    <div className={`${base} ${className || ''}`}>{children}</div>
  );
}
