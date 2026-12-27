export function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">{title}</h2>
      {subtitle && <p className="text-body-md text-dark-on-surface-variant mt-2">{subtitle}</p>}
    </div>
  );
}
