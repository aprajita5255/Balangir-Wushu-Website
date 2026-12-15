import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner, SkeletonGrid } from '../components/common/LoadingState';
import { getDojos, getTownLocalities, getDistrictCentres } from '../services/dojos';

export default function DojosPage() {
  useDocumentTitle('Dojos & Training Centres');
  const { data, loading, error, reload } = useFetch(() => getDojos(), []);
  const dojos = useMemo(() => data?.dojos || [], [data]);

  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const trackRef = useRef(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const loc = location.trim().toLowerCase();
    return dojos.filter((d) => {
      const matchesName =
        !q || d.name.toLowerCase().includes(q) || (d.areaAddress || '').toLowerCase().includes(q);
      const matchesLoc = !loc || (d.locationFilter || '').toLowerCase() === loc;
      return matchesName && matchesLoc;
    });
  }, [dojos, search, location]);

  const scrollTrack = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(292, Math.floor(track.clientWidth * 0.75));
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const townLocalities = getTownLocalities();
  const districtCentres = getDistrictCentres();

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
          <BackChevron fallbackTo="/" />
          <SkeletonGrid count={3} />
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-8">
        <BackChevron fallbackTo="/" />

        {/* Page Header & Carousel Controls */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              TRAINING CENTRES IN BALANGIR
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
              DOJOS
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Discover Wushu training centres across Balangir. Find local training opportunities and
              connect with a dojo near you.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous dojos"
              className="w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:border-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next dojos"
              className="w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:border-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        {/* Search & Location Filter Bar (Search + Location only) */}
        <section
          aria-label="Search and filter dojos"
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 relative">
              <span
                className="material-symbols-outlined text-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="text"
                id="dojo-search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by dojo name..."
                aria-label="Search by dojo name"
                className="w-full pl-10 pr-10 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>

            <div className="md:col-span-5 relative">
              <span
                className="material-symbols-outlined text-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                location_on
              </span>
              <select
                id="dojo-location-select"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Search by location"
                className="w-full pl-10 pr-8 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="">All Areas</option>
                <optgroup label="BALANGIR TOWN LOCALITIES">
                  {townLocalities.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="OTHER DISTRICT CENTRES">
                  {districtCentres.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </optgroup>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                id="reset-filters-btn"
                onClick={() => {
                  setSearch('');
                  setLocation('');
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-label-lg text-light-on-surface dark:text-dark-on-surface hover:border-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  restart_alt
                </span>
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        </section>

        {/* Dojo Carousel or Empty State */}
        <section aria-label="Dojo listings">
          {filtered.length === 0 ? (
            <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-4">
              <span
                className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                location_searching
              </span>
              <div className="flex flex-col gap-1.5 max-w-md">
                <h2 className="font-title text-title-lg">No dojos found in this location yet.</h2>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Know a Wushu training centre in this area? Help us add it to the directory.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change"
                >
                  <span>Enquire About Dojos</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setLocation('');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-label-lg hover:border-primary transition-colors"
                >
                  Show All Dojos
                </button>
              </div>
            </div>
          ) : (
            <div
              ref={trackRef}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') scrollTrack(1);
                if (e.key === 'ArrowLeft') scrollTrack(-1);
              }}
              className="flex flex-nowrap gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {filtered.map((dojo) => (
                <article
                  key={dojo.slug}
                  className="bdwa-interactive-card w-[275px] sm:w-[290px] lg:w-[272px] shrink-0 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={dojo.photo || '/assets/images/association/bdwa-association-banner.webp'}
                      alt={dojo.name}
                      loading="lazy"
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-5 flex flex-col gap-2.5">
                      <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                        {dojo.centreType}
                      </span>
                      <h2 className="font-title text-title-lg leading-snug">{dojo.name}</h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <strong className="text-light-on-surface dark:text-dark-on-surface">
                          Location:
                        </strong>{' '}
                        {dojo.areaAddress}
                      </p>
                      {dojo.trainingSummary && (
                        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <strong className="text-light-on-surface dark:text-dark-on-surface">
                            Training:
                          </strong>{' '}
                          {dojo.trainingSummary}
                        </p>
                      )}
                      <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                        {dojo.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      to={`/dojos/${dojo.slug}`}
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Add Your Dojo Section */}
        <section
          id="add-your-dojo"
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              EXPAND THE DIRECTORY
            </span>
            <h2 className="font-headline text-headline-md md:text-headline-lg tracking-wide">
              ADD YOUR DOJO TO THE ASSOCIATION
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Are you running a Wushu training centre in Balangir that is not listed here? Reach out
              to the association to submit your dojo details for verification.
            </p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Submitted details are reviewed by the association before being added to the website.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact-us?topic=Dojo%20Information"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>ADD YOUR DOJO</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
