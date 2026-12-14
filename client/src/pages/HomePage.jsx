import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner, SkeletonGrid } from '../components/common/LoadingState';
import { getHome, getQuickNavCards, getAboutData, getPartnersSponsors } from '../services/site';
import { getEvents } from '../services/events';
import { getNews } from '../services/news';
import { getAchievements, computeMedalStats } from '../services/achievements';
import { getDojos } from '../services/dojos';

const PILL_LINK =
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit';
const CARD =
  'rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col';

function SectionHeading({ eyebrow, title, linkLabel, linkTo }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          {eyebrow}
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          {title}
        </h2>
      </div>
      {linkLabel && (
        <Link to={linkTo} className={PILL_LINK}>
          <span>{linkLabel}</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  useDocumentTitle('Home');

  const heroFetch = useFetch(() => getHome(), []);
  const eventsFetch = useFetch(() => getEvents(), []);
  const newsFetch = useFetch(() => getNews(), []);
  const achievementsFetch = useFetch(() => getAchievements(), []);
  const dojosFetch = useFetch(() => getDojos(), []);

  const { data: heroData, loading: heroLoading, error: heroError, reload: reloadHero } = heroFetch;
  const {
    data: eventsData,
    loading: eventsLoading,
    error: eventsError,
    reload: reloadEvents,
  } = eventsFetch;
  const { data: newsData, loading: newsLoading, error: newsError, reload: reloadNews } = newsFetch;
  const {
    data: achievementsData,
    loading: achievementsLoading,
    error: achievementsError,
    reload: reloadAchievements,
  } = achievementsFetch;
  const {
    data: dojosData,
    loading: dojosLoading,
    error: dojosError,
    reload: reloadDojos,
  } = dojosFetch;

  const hero = heroData?.hero;
  const allEvents = eventsData?.events || [];
  const allNews = newsData?.articles || [];
  const allAchievements = achievementsData?.achievements || [];
  const allDojos = dojosData?.dojos || [];

  const stats = computeMedalStats(allAchievements);
  const featuredEvents = allEvents.filter((e) => e.featuredEvent).slice(0, 3);
  const latestNews = allNews.slice(0, 3);
  const featuredDojos = allDojos.slice(0, 3);

  const quickNavCards = getQuickNavCards();
  const aboutData = getAboutData();
  const partnersSponsors = getPartnersSponsors();

  const heroErrorBanner = heroError ? (
    <ErrorBanner message={heroError.message} onRetry={reloadHero} />
  ) : null;
  const eventsErrorBanner = eventsError ? (
    <ErrorBanner message={eventsError.message} onRetry={reloadEvents} />
  ) : null;
  const newsErrorBanner = newsError ? (
    <ErrorBanner message={newsError.message} onRetry={reloadNews} />
  ) : null;
  const achievementsErrorBanner = achievementsError ? (
    <ErrorBanner message={achievementsError.message} onRetry={reloadAchievements} />
  ) : null;
  const dojosErrorBanner = dojosError ? (
    <ErrorBanner message={dojosError.message} onRetry={reloadDojos} />
  ) : null;

  useEffect(() => {
    // No-op: hero is now loaded entirely through the service layer.
    // This effect is retained to preserve the existing mount behaviour.
  }, []);

  return (
    <PageShell
      isHome
      glowStyle="radial-gradient(ellipse 60% 75% at 96% 52%, rgba(130, 0, 0, 0.85) 0%, rgba(90, 0, 0, 0.42) 45%, rgba(0, 0, 0, 0) 82%), radial-gradient(ellipse 65% 34% at 74% 100%, rgba(135, 0, 0, 0.78) 0%, rgba(88, 0, 0, 0.36) 48%, rgba(0, 0, 0, 0) 82%), linear-gradient(125deg, rgba(0, 0, 0, 0) 45%, rgba(72, 0, 0, 0.52) 82%, rgba(105, 0, 0, 0.72) 100%)"
    >
      <main className="relative z-10 flex-1 w-full">
        {/* Stitch Hero — preserved above the fold */}
        <div className="w-full max-w-[1680px] mx-auto px-6 lg:px-[4.3vw] pt-6 pb-6 min-h-[calc(100vh-96px)] flex items-center">
          <section
            className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0"
            aria-labelledby="home-hero-heading"
          >
            <div className="lg:col-span-6 relative z-10 flex flex-col gap-[clamp(14px,1.35vw,22px)]">
              {heroLoading && !hero ? (
                <div className="flex flex-col gap-4">
                  <div className="h-6 w-1/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
                  <div className="h-8 w-full rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
                  <div className="h-4 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
                  <div className="h-10 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
                  <div className="h-10 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high animate-pulse" />
                </div>
              ) : (
                <>
                  <span className="font-body text-[clamp(20px,2.1vw,34px)] font-normal uppercase tracking-wide text-light-on-surface dark:text-white leading-none">
                    {hero?.smallTopLine}
                  </span>
                  <h1
                    id="home-hero-heading"
                    className="hero-display-title text-[clamp(68px,12.4vw,206px)] lg:whitespace-nowrap uppercase text-light-on-surface dark:text-white"
                  >
                    {hero?.mainHeadingLine1}
                    <br />
                    {hero?.mainHeadingLine2}
                  </h1>
                  <p className="text-[clamp(15px,1.22vw,20px)] leading-[1.55] text-light-on-surface-variant dark:text-white/90 max-w-[39vw] min-w-[280px] lg:min-w-0">
                    {hero?.introduction}
                  </p>
                  <div className="flex flex-wrap items-center gap-[clamp(16px,1.9vw,30px)] pt-[clamp(12px,1.35vw,22px)]">
                    <Link
                      to={hero?.mainButtonLink || '/events'}
                      className="inline-flex items-center justify-center px-[clamp(28px,2.9vw,48px)] py-[clamp(11px,0.95vw,16px)] rounded-none bg-primary text-on-primary font-body text-[clamp(17px,1.48vw,24px)] font-normal hover:opacity-90 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {hero?.mainButtonText}
                    </Link>
                    <Link
                      to={hero?.secondButtonLink || '/dojos'}
                      className="inline-flex items-center justify-center px-[clamp(28px,2.9vw,48px)] py-[clamp(11px,0.95vw,16px)] rounded-none border border-light-outline dark:border-white/80 bg-transparent text-light-on-surface dark:text-white font-body text-[clamp(17px,1.48vw,24px)] font-normal hover:border-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {hero?.secondButtonText}
                    </Link>
                  </div>
                </>
              )}
              {heroErrorBanner}
            </div>
            <div className="lg:col-span-6 relative z-20 pointer-events-none flex justify-center lg:justify-end items-end">
              <div className="relative w-full max-w-[720px] lg:max-w-none lg:w-[138%] lg:-ml-[34%] lg:translate-y-[2%]">
                <img
                  src={hero?.heroImage}
                  alt="Wushu athlete performing a traditional Taolu stance in white and crimson uniform"
                  className="w-full h-auto object-contain"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 12%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 95%, transparent 100%)',
                    WebkitMaskComposite: 'source-in',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 12%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 95%, transparent 100%)',
                    maskComposite: 'intersect',
                  }}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Below-the-fold previews — all sourced from canonical src/data/ datasets via services */}
        <div className="w-full max-w-7xl mx-auto px-6 pb-16 flex flex-col gap-14">
          <section aria-labelledby="home-quick-nav" className="flex flex-col gap-6">
            <SectionHeading eyebrow="START HERE" title="Explore BDWA" />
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

          <section aria-labelledby="home-about" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className={`${CARD} flex-row flex-wrap lg:flex-nowrap`}>
              <img
                src={aboutData.associationPreviewPhoto}
                alt="Balangir District Wushu Association training hall"
                loading="lazy"
                className="w-full lg:w-1/2 h-52 lg:h-auto object-cover"
              />
              <div className="p-6 flex flex-col gap-3 flex-1">
                <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
                  ABOUT US
                </span>
                <h2 className="font-headline text-headline-md tracking-wide">
                  {aboutData.associationPreviewHeading}
                </h2>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {aboutData.associationPreviewIntro}
                </p>
                <Link to="/about-us" className={PILL_LINK}>
                  Learn More
                </Link>
              </div>
            </article>
            <article className={`${CARD} flex-row flex-wrap lg:flex-nowrap`}>
              <img
                src={aboutData.wushuPreviewPhoto}
                alt="Taolu routine performance"
                loading="lazy"
                className="w-full lg:w-1/2 h-52 lg:h-auto object-cover"
              />
              <div className="p-6 flex flex-col gap-3 flex-1">
                <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
                  THE SPORT
                </span>
                <h2 className="font-headline text-headline-md tracking-wide">
                  {aboutData.wushuPreviewHeading}
                </h2>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {aboutData.wushuPreviewIntro}
                </p>
                <Link to="/gallery" className={PILL_LINK}>
                  View Gallery
                </Link>
              </div>
            </article>
          </section>

          <section aria-labelledby="home-events" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="UPCOMING"
              title="Featured Events"
              linkLabel="View All Events"
              linkTo="/events"
            />
            {eventsLoading && !allEvents.length ? (
              <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
            ) : eventsErrorBanner ? (
              eventsErrorBanner
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {featuredEvents.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No featured events available.
                  </p>
                ) : (
                  featuredEvents.map((ev) => (
                    <article key={ev.slug} className={CARD}>
                      <img
                        src={ev.poster}
                        alt={ev.eventName}
                        loading="lazy"
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                          {ev.dateLabel} · {ev.venue}
                        </span>
                        <h3 className="font-title text-title-lg">{ev.cardTitle || ev.eventName}</h3>
                        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                          {ev.shortDescription}
                        </p>
                        <Link to={`/events/${ev.slug}`} className={`${PILL_LINK} mt-auto`}>
                          View Details
                        </Link>
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}
          </section>

          <section aria-labelledby="home-news" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="LATEST"
              title="News & Updates"
              linkLabel="View All News"
              linkTo="/news"
            />
            {newsLoading && !allNews.length ? (
              <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
            ) : newsErrorBanner ? (
              newsErrorBanner
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {latestNews.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No news articles available.
                  </p>
                ) : (
                  latestNews.map((article) => (
                    <article key={article.slug} className={CARD}>
                      <img
                        src={article.mainPhoto}
                        alt={article.headline}
                        loading="lazy"
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                          {article.categoryLabel} · {article.publicationDate}
                        </span>
                        <h3 className="font-title text-title-md line-clamp-3">
                          {article.headline}
                        </h3>
                        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                          {article.shortSummary}
                        </p>
                        <Link to={`/news/${article.slug}`} className={`${PILL_LINK} mt-auto`}>
                          Read More
                        </Link>
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}
          </section>

          <section aria-labelledby="home-achievements" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="MEDAL TALLY [SAMPLE RECORDS]"
              title="Achievements"
              linkLabel="View Achievements"
              linkTo="/achievements"
            />
            {achievementsLoading && !allAchievements.length ? (
              <SkeletonGrid count={4} cols="grid-cols-2 lg:grid-cols-4 gap-4" />
            ) : achievementsErrorBanner ? (
              achievementsErrorBanner
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Gold Medals', value: stats.gold },
                  { label: 'Silver Medals', value: stats.silver },
                  { label: 'Bronze Medals', value: stats.bronze },
                  { label: 'Total Records', value: stats.total },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 flex flex-col gap-1"
                  >
                    <span className="font-headline text-headline-lg text-light-crimson-text dark:text-dark-crimson-text">
                      {item.value}
                    </span>
                    <span className="text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="home-dojos" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="TRAINING CENTRES"
              title="Featured Dojos"
              linkLabel="Explore Dojos"
              linkTo="/dojos"
            />
            {dojosLoading && !allDojos.length ? (
              <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
            ) : dojosErrorBanner ? (
              dojosErrorBanner
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {featuredDojos.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No dojos available.
                  </p>
                ) : (
                  featuredDojos.map((dojo) => (
                    <article key={dojo.slug} className={CARD}>
                      <img
                        src={dojo.photo}
                        alt={dojo.name}
                        loading="lazy"
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase w-fit">
                          {dojo.centreType}
                        </span>
                        <h3 className="font-title text-title-lg">{dojo.name}</h3>
                        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {dojo.areaAddress}
                        </p>
                        <Link to={`/dojos/${dojo.slug}`} className={`${PILL_LINK} mt-auto`}>
                          View Details
                        </Link>
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}
          </section>

          <section aria-labelledby="home-partners" className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="RECOGNISED WITHIN"
              title="Affiliations & Partners"
              linkLabel="Recognitions"
              linkTo="/about-us/recognitions"
            />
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
        </div>
      </main>
    </PageShell>
  );
}
