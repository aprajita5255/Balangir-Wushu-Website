import PageShell from '../components/layout/PageShell';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import {
  HeroSection,
  QuickNavSection,
  AboutPreviewSection,
  FeaturedEventsSection,
  LatestNewsSection,
  AchievementsSection,
  FeaturedDojosSection,
  PartnersSection,
  GalleryPreview,
  TestimonialsPreview,
  BrochurePreview,
  FaqsPreview,
  LiveUpdatesTicker,
} from '../components/home';
import {
  getHome,
  getQuickNavCards,
  getAboutData,
  getPartnersSponsors,
  getBrochure,
  getHomeSectionVisibility,
} from '../services/site';
import { getEvents } from '../services/events';
import { getNews } from '../services/news';
import { getAchievements, computeMedalStats } from '../services/achievements';
import { getDojos } from '../services/dojos';
import { getGallery } from '../services/gallery';
import { getTestimonials, getFaqs } from '../services/community';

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

  const {
    data: galleryData,
    loading: galleryLoading,
    error: galleryError,
    reload: reloadGallery,
  } = useFetch(() => getGallery(), []);

  const {
    data: testimonialsData,
    loading: testimonialsLoading,
    error: testimonialsError,
    reload: reloadTestimonials,
  } = useFetch(() => getTestimonials(), []);

  const {
    data: faqsData,
    loading: faqsLoading,
    error: faqsError,
    reload: reloadFaqs,
  } = useFetch(() => getFaqs(), []);

  const hero = heroData?.hero;
  const allEvents = eventsData?.events || [];
  const allNews = newsData?.articles || [];
  const allAchievements = achievementsData?.achievements || [];
  const allDojos = dojosData?.dojos || [];

  const gallery = galleryData || {};
  const allNotices = newsData?.notices || [];
  const brochure = getBrochure();

  const homeSectionVisibility = getHomeSectionVisibility();
  const shouldShow = (key) => homeSectionVisibility[key] ?? true;

  const stats = computeMedalStats(allAchievements);
  const featuredEvents = allEvents.filter((e) => e.featuredEvent).slice(0, 3);
  const latestNews = allNews.slice(0, 3);
  const featuredDojos = allDojos.slice(0, 3);

  const quickNavCards = getQuickNavCards();
  const aboutData = getAboutData();
  const partnersSponsors = getPartnersSponsors();

  return (
    <PageShell
      isHome
      glowStyle="radial-gradient(ellipse 60% 75% at 96% 52%, rgba(130, 0, 0, 0.85) 0%, rgba(90, 0, 0, 0.14) 35%, rgba(0, 0, 0, 0) 68%), radial-gradient(ellipse 65% 34% at 74% 100%, rgba(135, 0, 0, 0.78) 0%, rgba(88, 0, 0, 0.36) 48%, rgba(0, 0, 0, 0) 82%), linear-gradient(125deg, rgba(0, 0, 0, 0) 45%, rgba(72, 0, 0, 0.52) 82%, rgba(105, 0, 0, 0.72) 100%)"
    >
      <main className="relative z-10 flex-1 w-full">
        <div className="w-full max-w-[1680px] mx-auto px-6 lg:px-[4.3vw] pt-6 pb-6 min-h-[calc(100vh-96px)] flex items-center">
          <HeroSection
            hero={hero}
            heroLoading={heroLoading}
            heroError={heroError}
            reloadHero={reloadHero}
          />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 pb-16 flex flex-col gap-14">
          {shouldShow('quickNav') && <QuickNavSection quickNavCards={quickNavCards} />}
          {shouldShow('about') && <AboutPreviewSection aboutData={aboutData} />}
          {shouldShow('featuredEvents') && (
            <FeaturedEventsSection
              featuredEvents={featuredEvents}
              allEvents={allEvents}
              eventsLoading={eventsLoading}
              eventsError={eventsError}
              reloadEvents={reloadEvents}
            />
          )}
          {shouldShow('latestNews') && (
            <LatestNewsSection
              latestNews={latestNews}
              allNews={allNews}
              newsLoading={newsLoading}
              newsError={newsError}
              reloadNews={reloadNews}
            />
          )}
          {shouldShow('achievements') && (
            <AchievementsSection
              allAchievements={allAchievements}
              stats={stats}
              achievementsLoading={achievementsLoading}
              achievementsError={achievementsError}
              reloadAchievements={reloadAchievements}
            />
          )}
          {shouldShow('featuredDojos') && (
            <FeaturedDojosSection
              featuredDojos={featuredDojos}
              allDojos={allDojos}
              dojosLoading={dojosLoading}
              dojosError={dojosError}
              reloadDojos={reloadDojos}
            />
          )}
          {shouldShow('partners') && <PartnersSection partnersSponsors={partnersSponsors} />}
          {shouldShow('gallery') && (
            <GalleryPreview
              featuredPhotos={gallery.featuredPhotos || []}
              albums={gallery.albums || []}
              videos={gallery.videos || []}
              galleryLoading={galleryLoading}
              galleryError={galleryError}
              reloadGallery={reloadGallery}
            />
          )}
          {shouldShow('testimonials') && (
            <TestimonialsPreview
              testimonials={testimonialsData?.testimonials || []}
              testimonialsLoading={testimonialsLoading}
              testimonialsError={testimonialsError}
              reloadTestimonials={reloadTestimonials}
            />
          )}
          {shouldShow('brochure') && <BrochurePreview brochure={brochure} />}
          {shouldShow('faqs') && (
            <FaqsPreview
              faqs={faqsData?.faqs || []}
              faqsLoading={faqsLoading}
              faqsError={faqsError}
              reloadFaqs={reloadFaqs}
            />
          )}
          {shouldShow('liveUpdates') && (
            <LiveUpdatesTicker
              notices={allNotices}
              liveUpdatesLoading={newsLoading}
              liveUpdatesError={newsError}
              reloadLiveUpdates={reloadNews}
            />
          )}
        </div>
      </main>
    </PageShell>
  );
}
