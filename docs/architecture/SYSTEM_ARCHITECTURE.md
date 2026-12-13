# System Architecture — Balangir District Wushu Association Website

## 1. Architectural Principles

- **Informational & Promotional Scope:** No student attendance, fee collection, athlete registration portals, or tournament management workflows.
- **Role-Aware Design (Visitor First):** Milestone 1 delivers the complete public Visitor portal while structuring data schemas, API contracts, and route boundaries cleanly for future Association Admin capabilities (Milestones 2–4).
- **Single Source of Truth Data Flow:** Shared canonical data modules in `client/src/data/` follow the exact field definitions of the **Website Data Fields** document. Homepage preview sections import and slice these exact datasets instead of duplicating content.
- **Progressive API Integration:** `client/src/api/publicApi.js` defines the public REST endpoints (`/api/public/*` and `/api/submissions/*`) gated by `VITE_ENABLE_PUBLIC_API` so Milestone 1 runs standalone with graceful fallbacks and seamlessly switches to live MongoDB data in Milestone 2.

## 2. Frontend Architecture (`client/src/`)

- **Layouts (`components/layout/`):** `PageShell`, `Navbar`, `Footer`, `BackChevron`
- **Shared Components (`components/common/`):** `LightboxModal`, `VideoModal`, `LoadingState` (`SkeletonGrid`, `ErrorBanner`), `EmptyState`
- **Feature Modules:**
  - `components/home/` — Modular Home preview sections reusing canonical data (`LiveUpdatesTicker`, `QuickNavCards`, `AboutWushuPreview`, `FeaturedEventsPreview`, `LatestNewsPreview`, `FeaturedDojosPreview`, `FeaturedAchievementsPreview`, `GalleryPreview`, `TestimonialsPreview`, `RecognitionsSponsorsPreview`, `BrochurePreview`, `FaqsPreview`)
  - `components/events/EventCalendar.jsx` — Interactive Month / Week / List event calendar sourced directly from Event Records with hover & keyboard-focus event preview frame
- **Pages (`pages/`):**
  - `/` (`HomePage`)
  - `/about-us` (`AboutPage` — Wushu, Taolu/Sanda, BDWA overview)
  - `/about-us/members` (`MembersPage` — 4-level interactive hierarchy flowchart + partners)
  - `/about-us/members/:slug` (`MemberDetailPage`)
  - `/about-us/recognitions` (`RecognitionsPage`)
  - `/testimonials` (`TestimonialsPage`)
  - `/dojos` (`DojosPage` — Search + Location dropdown filter + carousel)
  - `/dojos/:slug` (`DojoDetailPage` — Overview, sessions, map link, dojo gallery, testimonials)
  - `/achievements` (`AchievementsPage` — Dynamic medal stats, non-empty level tabs, detail modal)
  - `/news` (`NewsPage` — Google News-inspired editorial layout + Notices + category filter)
  - `/news/:slug` (`NewsDetailPage` — Article body, highlighted quote, media, related articles)
  - `/events` (`EventsPage` — Status filter, carousel, hover-interactive Event Calendar)
  - `/events/:slug` (`EventDetailPage` — Overview, highlights, sub-events, event lightbox gallery, related events)
  - `/gallery` (`GalleryPage` — 3D curved perspective carousel, albums grid, video gallery + modal)
  - `/gallery/:slug` (`AlbumDetailPage` — Sub-gallery photo grid + lightbox)
  - `/contact-us` (`ContactPage` — Official details, validated enquiry form, interactive Leaflet map)
  - `/faqs` (`FaqsPage` — Expand/collapse accordion + Ask a Question form)

## 3. Future Backend & Permission Boundaries (Milestones 2–4)

Per the **Website Admin Permission Table**:

- **One** entities (`hero`, `about`, `wushu`, `brochure`, `medal_stats`, `calendar`, `AssociationContactDetails`, `enquiry`, `askquestion`, `footer`) support `view` and `edit` only.
- **Many** collections (`liveupdates`, `members`, `testimonials`, `dojo`, `dojo_gallery`, `dojo_testimonials`, `achievements`, `recognitions`, `news`, `notices`, `news_media`, `event_records`, `subevents`, `albums`, `albummedia`, `faqs`, `sociallinks`, `partners`) support `view`, `create`, `edit`, `hide`, `delete`.
- **Sent by visitors** (`questions`, visitor `enquiries`) support `view` and `delete` only — admins cannot edit visitor-authored submissions.
- **Look & settings (`look.edit`)** remain Platform Admin only; Association Admins cannot alter theme, layout, or BDWA logo/name.
