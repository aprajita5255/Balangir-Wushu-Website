export function PartnersSection({ partnersSponsors }) {
  return (
    <section aria-labelledby="home-partners" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          RECOGNISED WITHIN
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Affiliations & Partners
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        {partnersSponsors.slice(0, 8).map((partner) => (
          <img
            key={partner.name}
            src={partner.logo}
            alt={partner.name}
            title={partner.name}
            loading="lazy"
            className="h-12 w-auto object-contain opacity-90"
          />
        ))}
      </div>
    </section>
  );
}
