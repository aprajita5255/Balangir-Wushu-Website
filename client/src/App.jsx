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
const AdminLoginPage = lazy(() => import('./admin/pages/auth/LoginPage.jsx'));
const AdminForgotPasswordPage = lazy(() => import('./admin/pages/auth/ForgotPasswordPage.jsx'));
const AdminResetPasswordPage = lazy(() => import('./admin/pages/auth/ResetPasswordPage.jsx'));
const AdminChangePasswordPage = lazy(() => import('./admin/pages/auth/ChangePasswordPage.jsx'));
const AdminLayout = lazy(() => import('./admin/components/layout/AdminLayout.jsx'));
const AdminDashboardPage = lazy(() => import('./admin/pages/dashboard/DashboardPage.jsx'));
const AdminUsersListPage = lazy(() => import('./admin/pages/users/UsersListPage.jsx'));
const AdminRolesListPage = lazy(() => import('./admin/pages/roles/RolesManagementPage.jsx'));
const AdminHomeHeroPage = lazy(() => import('./admin/pages/home/HomeHeroPage.jsx'));
const AdminQuickNavPage = lazy(() => import('./admin/pages/home/QuickNavPage.jsx'));
const AdminAboutContentPage = lazy(() => import('./admin/pages/about/AboutContentPage.jsx'));
const AdminMembersListPage = lazy(() => import('./admin/pages/members/MembersListPage.jsx'));
const AdminDojosListPage = lazy(() => import('./admin/pages/dojos/DojosListPage.jsx'));
const AdminAchievementsListPage = lazy(
  () => import('./admin/pages/achievements/AchievementsListPage.jsx')
);
const AdminNewsListPage = lazy(() => import('./admin/pages/news/NewsListPage.jsx'));
const AdminEventsListPage = lazy(() => import('./admin/pages/events/EventsListPage.jsx'));
const AdminGalleryListPage = lazy(() => import('./admin/pages/gallery/GalleryListPage.jsx'));
const AdminTestimonialsListPage = lazy(
  () => import('./admin/pages/testimonials/TestimonialsListPage.jsx')
);
const AdminFaqsListPage = lazy(() => import('./admin/pages/faqs/FaqsListPage.jsx'));
const AdminPartnersListPage = lazy(() => import('./admin/pages/partners/PartnersListPage.jsx'));
const AdminContactDetailsPage = lazy(() => import('./admin/pages/contact/ContactDetailsPage.jsx'));
const AdminSettingsPage = lazy(() => import('./admin/pages/settings/SettingsPage.jsx'));
const AdminUserFormPage = lazy(() => import('./admin/pages/users/UserFormPage.jsx'));
const AdminRecognitionsPage = lazy(
  () => import('./admin/pages/recognitions/RecognitionsListPage.jsx')
);
const AdminBrochurePage = lazy(() => import('./admin/pages/brochure/BrochurePage.jsx'));
const AdminLiveUpdatesPage = lazy(
  () => import('./admin/pages/liveupdates/LiveUpdatesListPage.jsx')
);
const AdminNoticesPage = lazy(() => import('./admin/pages/notices/NoticesListPage.jsx'));
const AdminHomeHeroFormPage = lazy(() => import('./admin/pages/home/HomeHeroFormPage.jsx'));
const AdminQuickNavFormPage = lazy(() => import('./admin/pages/home/QuickNavFormPage.jsx'));
const AdminAboutContentFormPage = lazy(
  () => import('./admin/pages/about/AboutContentFormPage.jsx')
);
const AdminMemberFormPage = lazy(() => import('./admin/pages/members/MemberFormPage.jsx'));
const AdminDojoFormPage = lazy(() => import('./admin/pages/dojos/DojoFormPage.jsx'));
const AdminAchievementFormPage = lazy(
  () => import('./admin/pages/achievements/AchievementFormPage.jsx')
);
const AdminNewsFormPage = lazy(() => import('./admin/pages/news/NewsFormPage.jsx'));
const AdminEventFormPage = lazy(() => import('./admin/pages/events/EventFormPage.jsx'));
const AdminGalleryFormPage = lazy(() => import('./admin/pages/gallery/GalleryFormPage.jsx'));
const AdminTestimonialFormPage = lazy(
  () => import('./admin/pages/testimonials/TestimonialFormPage.jsx')
);
const AdminFAQFormPage = lazy(() => import('./admin/pages/faqs/FAQFormPage.jsx'));
const AdminPartnerFormPage = lazy(() => import('./admin/pages/partners/PartnerFormPage.jsx'));
const AdminLiveUpdateFormPage = lazy(
  () => import('./admin/pages/liveupdates/LiveUpdateFormPage.jsx')
);
const AdminNoticeFormPage = lazy(() => import('./admin/pages/notices/NoticeFormPage.jsx'));
const AdminRecognitionFormPage = lazy(
  () => import('./admin/pages/recognitions/RecognitionFormPage.jsx')
);
const AdminBrochureFormPage = lazy(() => import('./admin/pages/brochure/BrochureFormPage.jsx'));
const AdminContactFormPage = lazy(() => import('./admin/pages/contact/ContactFormPage.jsx'));
const AdminEnquiriesListPage = lazy(
  () => import('./admin/pages/submissions/EnquiriesListPage.jsx')
);
const AdminQuestionsListPage = lazy(
  () => import('./admin/pages/submissions/QuestionsListPage.jsx')
);
const AdminNavbarFooterPage = lazy(() => import('./admin/pages/settings/NavbarFooterPage.jsx'));
const AdminPlatformSettingsPage = lazy(
  () => import('./admin/pages/settings/PlatformSettingsPage.jsx')
);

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
        {/* Admin Panel Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/forgot-password" element={<AdminForgotPasswordPage />} />
        <Route path="/admin/reset-password/:token" element={<AdminResetPasswordPage />} />
        <Route path="/admin/change-password" element={<AdminChangePasswordPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersListPage />} />
          <Route path="users/new" element={<AdminUserFormPage />} />
          <Route path="users/:id" element={<AdminUserFormPage />} />
          <Route path="roles" element={<AdminRolesListPage />} />
          <Route path="home/hero" element={<AdminHomeHeroPage />} />
          <Route path="home/quicknav" element={<AdminQuickNavPage />} />
          <Route path="about" element={<AdminAboutContentPage />} />
          <Route path="members" element={<AdminMembersListPage />} />
          <Route path="dojos" element={<AdminDojosListPage />} />
          <Route path="achievements" element={<AdminAchievementsListPage />} />
          <Route path="news" element={<AdminNewsListPage />} />
          <Route path="events" element={<AdminEventsListPage />} />
          <Route path="gallery" element={<AdminGalleryListPage />} />
          <Route path="testimonials" element={<AdminTestimonialsListPage />} />
          <Route path="faqs" element={<AdminFaqsListPage />} />
          <Route path="partners" element={<AdminPartnersListPage />} />
          <Route path="contact" element={<AdminContactDetailsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="recognitions" element={<AdminRecognitionsPage />} />
          <Route path="brochure" element={<AdminBrochurePage />} />
          <Route path="liveupdates" element={<AdminLiveUpdatesPage />} />
          <Route path="notices" element={<AdminNoticesPage />} />
          {/* Form pages (Create/Edit) */}
          <Route path="home/hero/new" element={<AdminHomeHeroFormPage />} />
          <Route path="home/hero/:id" element={<AdminHomeHeroFormPage />} />
          <Route path="home/quicknav/new" element={<AdminQuickNavFormPage />} />
          <Route path="home/quicknav/:id" element={<AdminQuickNavFormPage />} />
          <Route path="about/new" element={<AdminAboutContentFormPage />} />
          <Route path="about/:id" element={<AdminAboutContentFormPage />} />
          <Route path="members/new" element={<AdminMemberFormPage />} />
          <Route path="members/:id" element={<AdminMemberFormPage />} />
          <Route path="dojos/new" element={<AdminDojoFormPage />} />
          <Route path="dojos/:id" element={<AdminDojoFormPage />} />
          <Route path="achievements/new" element={<AdminAchievementFormPage />} />
          <Route path="achievements/:id" element={<AdminAchievementFormPage />} />
          <Route path="news/new" element={<AdminNewsFormPage />} />
          <Route path="news/:id" element={<AdminNewsFormPage />} />
          <Route path="events/new" element={<AdminEventFormPage />} />
          <Route path="events/:id" element={<AdminEventFormPage />} />
          <Route path="gallery/new" element={<AdminGalleryFormPage />} />
          <Route path="gallery/:id" element={<AdminGalleryFormPage />} />
          <Route path="testimonials/new" element={<AdminTestimonialFormPage />} />
          <Route path="testimonials/:id" element={<AdminTestimonialFormPage />} />
          <Route path="faqs/new" element={<AdminFAQFormPage />} />
          <Route path="faqs/:id" element={<AdminFAQFormPage />} />
          <Route path="partners/new" element={<AdminPartnerFormPage />} />
          <Route path="partners/:id" element={<AdminPartnerFormPage />} />
          <Route path="liveupdates/new" element={<AdminLiveUpdateFormPage />} />
          <Route path="liveupdates/:id" element={<AdminLiveUpdateFormPage />} />
          <Route path="notices/new" element={<AdminNoticeFormPage />} />
          <Route path="notices/:id" element={<AdminNoticeFormPage />} />
          <Route path="recognitions/new" element={<AdminRecognitionFormPage />} />
          <Route path="recognitions/:id" element={<AdminRecognitionFormPage />} />
          <Route path="brochure/new" element={<AdminBrochureFormPage />} />
          <Route path="brochure/:id" element={<AdminBrochureFormPage />} />
          <Route path="contact/new" element={<AdminContactFormPage />} />
          <Route path="contact/:id" element={<AdminContactFormPage />} />
          <Route path="enquiries" element={<AdminEnquiriesListPage />} />
          <Route path="questions" element={<AdminQuestionsListPage />} />
          <Route path="navbar" element={<AdminNavbarFooterPage />} />
          <Route path="platform" element={<AdminPlatformSettingsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
