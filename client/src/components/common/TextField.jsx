export function TextField({ id, label, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-label-md">
          {label}
        </label>
      )}
      <input
        id={id}
        className="w-full px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none"
        {...props}
      />
    </div>
  );
}
