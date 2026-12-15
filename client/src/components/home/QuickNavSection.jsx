import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';

export function QuickNavSection({ quickNavCards }) {
  return (
    <section aria-labelledby="home-quick-nav" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          START HERE
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Explore BDWA
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {quickNavCards
          .filter((c) => c.showCard)
          .sort((a, b) => a.displayOrder - b.displayOrder)
          .map((card) => (
            <Link key={card.id} to={card.cardLink} className={`${CARD} group`}>
              <img
                src={card.cardImage}
                alt=""
                loading="lazy"
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-title text-title-lg">{card.cardTitle}</h3>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.shortDescription}
                </p>
                <span className="text-label-md text-light-crimson-text dark:text-dark-crimson-text inline-flex items-center gap-1">
                  Explore
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
