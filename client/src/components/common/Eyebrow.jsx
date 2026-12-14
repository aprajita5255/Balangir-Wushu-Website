export function Eyebrow({ children, className }) {
  return (
    <span
      className={`text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text ${className || ''}`}
    >
      {children}
    </span>
  );
}
