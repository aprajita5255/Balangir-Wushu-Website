export function PrimaryButton({ children, className, ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  return (
    <button {...props} className={`${base} ${className || ''}`}>
      {children}
    </button>
  );
}
