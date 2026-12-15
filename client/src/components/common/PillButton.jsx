import { Link } from 'react-router-dom';

export function PillButton({ children, className, href, ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit';

  const Tag = href ? Link : 'button';
  return (
    <Tag to={href} {...props} className={`${base} ${className || ''}`}>
      {children}
    </Tag>
  );
}
