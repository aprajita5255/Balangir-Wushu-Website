# Milestone 1 — Complete Public Visitor Website

- **Status:** Under Review
- **Objective:** Implement, integrate, and verify the complete Visitor-facing website for Balangir District Wushu Association following the approved Stitch design and Data Fields specification.
- **Scope:** All public pages, reusable layout/UI components, shared canonical datasets, search/filtering, hover-interactive Event Calendar, 3D Gallery carousel, lightbox/video modals, theme toggle, form validation, loading/empty/error states, and responsiveness. **Excludes Admin Dashboard, authentication, and CMS.**
- **Dependencies:** Milestone 0 completed and verified.

## Requirements & Task Checklist

- [x] Shared canonical datasets (`client/src/data/`) aligned to Data Fields PDF
- [x] Home Page (Stitch Hero + reusable previews + Footer) — hero preserved above the fold (`HERO_DATA`); below-fold quick-nav, about/wushu, featured events, latest news, dynamic medal tally, featured dojos, and partner strip all import canonical `src/data/` datasets; footer renders below previews
- [x] About Us (`/about-us`), Members (`/about-us/members`, `/about-us/members/:slug`), Recognitions (`/about-us/recognitions`), Testimonials (`/testimonials`)
- [x] Dojos (`/dojos`) & Dojo Details (`/dojos/:slug`)
- [x] Achievements (`/achievements` with dynamic medal stats & non-empty tabs) — stats computed via `computeMedalStats()`; empty `district` level tab hidden
- [x] News (`/news`) & News Details (`/news/:slug`)
- [x] Events (`/events` with carousel + hover-interactive Event Calendar) & Event Details (`/events/:slug` with sub-events) — calendar supports Month/Week/List views, All/Upcoming/Past filters, and hover/focus/click updates to the Event Information Frame from Event Records
- [x] Gallery (`/gallery` with 3D curved carousel, albums, video gallery) & Album Details (`/gallery/:slug`) — 3D perspective carousel (prev/next + click-to-open lightbox on active card), album grid linking to detail pages, VideoModal with safe YouTube embed support; album detail grid with `LightboxModal`
- [x] Contact Us (`/contact-us` with validated enquiry form & Leaflet map) — full-name/email/phone/subject/message validation, topic preselected from `?topic=`, Leaflet/OpenStreetMap with tile fallback, Google Maps directions link to `PF38+9GP` coordinates
- [x] FAQs (`/faqs` with accordion & Ask a Question form) — `<details>` accordion, enquiry callout linking to Contact, validated Ask a Question form
- [x] Route wiring in `App.jsx` & navigation links across `Navbar.jsx` / `Footer.jsx` — all 17 public routes lazy-loaded; `ComingSoonPage` stubs removed; unknown routes render a dedicated 404 page; `Admin Login` remains a disabled visual placeholder only
- [x] Comprehensive Vitest component & integration tests (35 tests, 6 files in `client/src/test/`)
- [x] Browser rendering, responsiveness, lint, format, and production build verification — `npm run check` passes (oxlint, eslint, prettier, 35/35 tests, vite build); production preview served all public routes and verified assets over HTTP (200); pages are responsive (mobile-first Tailwind grids, hamburger nav, carousel controls) and RTL renders cover the interactive flows, as no headless browser is available in this environment

## Deliverables

- Complete responsive Visitor web application under `client/` ready for Milestone 2 backend integration.

## Acceptance Criteria

- Every approved public route renders cleanly without `ComingSoonPage` stubs.
- Zero fabricated official facts; unverified fields clearly marked `[Sample Placeholder]` / `[Sample]`.
- Dark/light theme toggle works consistently across all pages with `#000000` dark and `#FBEEEE` light backgrounds.
- All lint, format, unit/integration tests, and production build checks pass.

## Testing Requirements

- Unit & component tests for theme switching, navigation, dojo search/location filter, dynamic achievement medal stats & hidden empty levels, news category filter, events filter & calendar hover preview, gallery modals, FAQ accordion, contact/FAQ form validation, and home section data reuse.

## Known Issues

- Pending official BDWA phone, email, brochure PDF, verified athlete/member portraits, and verified championship statistics (placeholders preserved).
- Contact and Ask-a-Question forms validate client-side and record the submission locally in the visitor UI; durable persistence arrives with the Milestone 2 backend (`publicApi.submitEnquiry` / `submitQuestion` contracts already defined in `client/src/api/publicApi.js`). No backend or admin functionality was started.
