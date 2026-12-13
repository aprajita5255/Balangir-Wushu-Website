import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const MembersPage = lazy(() => import('./pages/MembersPage.jsx'));
const MemberDetailPage = lazy(() => import('./pages/MemberDetailPage.jsx'));
const RecognitionsPage = lazy(() => import('./pages/RecognitionsPage.jsx'));
const DojosPage = lazy(() => import('./pages/DojosPage.jsx'));
const DojoDetailPage = lazy(() => import('./pages/DojoDetailPage.jsx'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage.jsx'));
const NewsPage = lazy(() => import('./pages/NewsPage.jsx'));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage.jsx'));
const EventsPage = lazy(() => import('./pages/EventsPage.jsx'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const AlbumDetailPage = lazy(() => import('./pages/AlbumDetailPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const FaqsPage = lazy(() => import('./pages/FaqsPage.jsx'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background flex items-center justify-center">
      <span className="text-label-lg uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Loading…
      </span>
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/about-us/members" element={<MembersPage />} />
        <Route path="/about-us/members/:slug" element={<MemberDetailPage />} />
        <Route path="/about-us/recognitions" element={<RecognitionsPage />} />
        <Route path="/dojos" element={<DojosPage />} />
        <Route path="/dojos/:slug" element={<DojoDetailPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:slug" element={<NewsDetailPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:slug" element={<EventDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:slug" element={<AlbumDetailPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/faqs" element={<FaqsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
