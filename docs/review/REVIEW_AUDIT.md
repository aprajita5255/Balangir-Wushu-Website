# Repository Audit Report — Balangir District Wushu Association

**Branch:** `fix/repo-review-13-dec`
**Commit status:** Clean working tree (only untracked `.kilo/` directory present)
**Instruction:** Audit only — no files modified, no installations run, no commands that change the project, no commits or pushes.
**Audit scope:** All 11 fixes from Aditya's repository review dated 13 December 2026, plus route coverage, structure conformance, secret exposure, and test/CI status.

---

## Important Note on the Review Document

The review document ("Aditya's repository review dated 13 December 2026") listing all 11 fixes **does not exist in this repository**. An exhaustive search of all `.md` files for `review`, `Aditya`, `fix`, and `11` returned no review document. Six fix points were described in the prior task conversation (the services-layer refactor); these appear to be fixes 1–6. Fixes 7–11 cannot be verified because the source review document is absent and are marked **UNABLE TO VERIFY**.

---

## 1. Current Project Structure

### Frontend — `client/` (React 19 + Vite + Tailwind CSS v3)

| Path                            | Purpose                                                                                                                                                                          |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client/src/api/publicApi.js`   | Public REST API client (20+ endpoint functions)                                                                                                                                  |
| `client/src/data/`              | 8 canonical data files: `achievementsData.js`, `communityData.js`, `dojosData.js`, `eventsData.js`, `galleryData.js`, `membersData.js`, `newsData.js`, `siteData.js`             |
| `client/src/hooks/`             | `useFetch.js`, `useDocumentTitle.js`, `useTheme.js`                                                                                                                              |
| `client/src/components/common/` | `LightboxModal.jsx`, `LoadingState.jsx` (exports `SkeletonGrid`, `ErrorBanner`), `VideoModal.jsx`                                                                                |
| `client/src/components/layout/` | `BackChevron.jsx`, `Footer.jsx`, `Navbar.jsx`, `PageShell.jsx`                                                                                                                   |
| `client/src/components/events/` | `EventCalendar.jsx`                                                                                                                                                              |
| `client/src/pages/`             | 18 page components (all visitor routes)                                                                                                                                          |
| `client/src/test/`              | 6 test files + `setup.js`                                                                                                                                                        |
| `client/package.json`           | Scripts: `dev`, `build`, `lint` (oxlint), `lint:eslint` (ESLint), `format`, `format:check` (Prettier), `test` (Vitest), `check` (lint+eslint+format:check+test+build), `preview` |

### Backend — `server/` (Express 5 + Mongoose 9 skeleton, Milestone 2+)

| Path                          | Purpose                                              |
| ----------------------------- | ---------------------------------------------------- |
| `server/src/index.js`         | Entry point                                          |
| `server/src/config/db.js`     | Database config                                      |
| `server/src/routes/health.js` | Health route                                         |
| `server/.env`                 | **Contains exposed production credentials (see §5)** |

### Docs & Config

- `AGENTS.md`, `README.md`, `DESIGN.md`, `ASSET_INVENTORY.md`, `.env.example`
- `docs/architecture/SYSTEM_ARCHITECTURE.md`
- `docs/requirements/DATA_FIELDS_AND_CONFLICTS.md`
- `docs/milestones/MILESTONE_0.md` … `MILESTONE_6.md` + `MILESTONE_TRACKER.md`
- `.github/workflows/ci.yml` — CI pipeline (oxlint, ESLint, Prettier, Vitest, Vite build)

### Milestone Status (per `AGENTS.md` §8)

- Milestone 0: Completed
- Milestone 1: Completed (35 Vitest/RTL tests)
- Milestones 2–6: Not started

---

## 2. Fix-by-Fix Audit

### Fix 1 — Create `client/src/services/` with one file per content area

**Status: NOT COMPLETED**

- **Required files:** `services/news.js`, `services/events.js`, `services/dojos.js`, `services/achievements.js`, `services/gallery.js`, `services/members.js`, `services/community.js`, `services/site.js`
- **Evidence:** No `client/src/services/` directory exists. `client/src/` contains only `api/`, `components/`, `context/`, `data/`, `hooks/`, `pages/`, `test/`.
- **Missing requirements:** None of the 8 service files exist.
- **Recommended changes:** Create `client/src/services/` and the 8 service files listed above. Each file wraps `publicApi` calls or returns local data from `data/`.
- **Verification steps:** `ls client/src/services/` should show all 8 files; each file must export only async functions.

---

### Fix 2 — Every exported function is async and reads `VITE_ENABLE_PUBLIC_API` in one place

**Status: NOT COMPLETED**

- **Evidence:** Only `client/src/pages/HomePage.jsx:45` reads `import.meta.env.VITE_ENABLE_PUBLIC_API` directly:
  ```js
  if (import.meta.env.VITE_ENABLE_PUBLIC_API !== 'true') {
    return;
  }
  ```
  No other page checks the flag. There is no central service layer that reads the flag once per function.
- **Missing requirements:** A single point in each service file that reads `VITE_ENABLE_PUBLIC_API` and decides whether to call `publicApi` or return local data.
- **Recommended changes:** Each service function must read `import.meta.env.VITE_ENABLE_PUBLIC_API === 'true'` exactly once, then either call `publicApi` or import and return the corresponding local data from `data/`.
- **Verification steps:** Grep `client/src/services/` for `VITE_ENABLE_PUBLIC_API` — exactly one read per service file. Grep all other files for `VITE_ENABLE_PUBLIC_API` — zero matches outside `services/`.

---

### Fix 3 — No silent fallback: API error throws, empty API list stays empty

**Status: NOT COMPLETED**

- **Evidence:** All 15 data-fetching pages use `.catch(() => null)` (silent error swallowing). All 15 pages fall back to local sample data when the API returns null or an empty list:
  - `NewsPage.jsx:19`: `const articles = data?.articles?.length ? data.articles : NEWS_ARTICLES;`
  - `NewsPage.jsx:20`: `const notices = data?.notices?.length ? data.notices : ANNOUNCEMENTS_NOTICES;`
  - `AchievementsPage.jsx:21`: `const records = data?.achievements?.length ? data.achievements : ACHIEVEMENTS_LIST;`
  - `DojosPage.jsx:13`: `const dojos = data?.dojos?.length ? data.dojos : DOJOS_LIST;`
  - `EventsPage.jsx:22`: `const events = data?.events?.length ? data.events : EVENTS_LIST;`
  - `GalleryPage.jsx:22-24`: similar pattern for `photos`, `albums`, `videos`
  - `FaqsPage.jsx:26`: `const faqs = data?.faqs?.length ? data.faqs : FAQS_LIST;`
  - `RecognitionsPage.jsx:11`: `const recognitions = data?.recognitions?.length ? data.recognitions : RECOGNITIONS_DATA;`
  - `AboutPage.jsx:12`: `const about = { ...ABOUT_DATA, ...(data?.about || {}); }`
  - `AlbumDetailPage.jsx:17`: `const album = data?.album || fallback;`
  - `DojoDetailPage.jsx:20-32`: merges API data with fallback data
  - `EventDetailPage.jsx:16`: `const event = data?.event || fallbackEvent;`
  - `MemberDetailPage.jsx:31-42`: merges API data with fallback member object
  - `NewsDetailPage.jsx:17`: `const article = data?.article || fallbackArticle;`
  - `MembersPage.jsx:64-65`: `const members = data?.members?.length ? data.members : MEMBERS_LIST;`
  - `MembersPage.jsx:65`: `const partners = data?.partners?.length ? data.partners : PARTNERS_SPONSORS;`
  - `TestimonialsPage.jsx:13`: `const allItems = data?.testimonials?.length ? data.testimonials : TESTIMONIALS_LIST;`
- **Missing requirements:** Service functions that throw on API error (no `.catch(() => null)`) and return empty arrays when the API returns an empty list (no local-data fallback).
- **Recommended changes:** Remove `.catch(() => null)` from all pages. Service functions should throw on non-ok responses. Empty API responses must propagate as empty arrays, not be replaced with local sample data.
- **Verification steps:** Grep `client/src/pages/` for `.catch(() => null)` — zero matches. Grep `client/src/services/` — API error paths throw, empty-list paths return `[]` without local fallback.

---

### Fix 4 — Pages get data only through a service + useFetch; show loading state, ErrorBanner with retry, and empty state

**Status: PARTIALLY COMPLETED**

- **Completed:** All pages use `useFetch` (returns `{ data, loading, error, reload }`). `ErrorBanner` component exists at `client/src/components/common/LoadingState.jsx:21` with `message` and `onRetry` props.
- **Missing requirements:**
  - Pages call `publicApi` directly instead of through a service layer.
  - `ErrorBanner` is **not used by any page** — no page renders an error banner with a retry button.
  - No consistent loading state rendering across pages. Only `MembersPage.jsx:92-94` uses `SkeletonGrid` when `loading && !data`.
  - Retry button is not wired to `useFetch.reload()` in any page.
  - No consistent empty-state rendering tied to `data` being an empty array (most pages fall back to local data instead, per Fix 3).
- **Recommended changes:** Each page calls a service function via `useFetch`. When `error` is set, render `<ErrorBanner message={error} onRetry={reload} />`. When `loading`, render a loading skeleton. When `data` is an empty array (`data?.length === 0`), render an empty-state section. Do not fall back to local data.
- **Verification steps:** Each page imports only from `../services/...`. Each page conditionally renders `ErrorBanner` with `onRetry={reload}`. Each page shows a loading state while `loading` is true. Each page shows an empty state when the resolved list is empty.

---

### Fix 5 — Nothing outside `services/` imports from `data/` or `api/`

**Status: NOT COMPLETED**

- **Evidence:** All 15 data-fetching pages import from both `../api/publicApi` and `../data/*` directly:
  - `import { publicApi } from '../api/publicApi';` — present in AboutPage, AchievementsPage, AlbumDetailPage, DojoDetailPage, DojosPage, EventDetailPage, EventsPage, FaqsPage, GalleryPage, HomePage, MemberDetailPage, MembersPage, NewsDetailPage, NewsPage, RecognitionsPage, TestimonialsPage (15 pages).
  - `import { ... } from '../data/...';` — present in HomePage, AboutPage, MembersPage, MemberDetailPage, DojosPage, DojoDetailPage, AchievementsPage, NewsPage, NewsDetailPage, EventsPage, EventDetailPage, GalleryPage, AlbumDetailPage, FaqsPage, ContactPage, RecognitionsPage, TestimonialsPage.
- **Missing requirements:** A services layer acting as the single data gateway. Pages should import exclusively from `services/`.
- **Recommended changes:** Move all `data/` and `api/` imports into `services/` files. Pages import only from `../services/...`. `ContactPage` imports `SITE_CONFIG` from `data/siteData` and `ENQUIRY_TOPICS` from `data/communityData` — these should also be accessed via services.
- **Verification steps:** Grep `client/src/pages/` for `from '../api/` — zero matches. Grep `client/src/pages/` for `from '../data/` — zero matches. All data access flows through `../services/`.

---

### Fix 6 — Add Vitest tests for the services with the flag on and off

**Status: NOT COMPLETED**

- **Evidence:** `client/src/test/` contains `achievements.test.jsx`, `dojos.test.jsx`, `forms.test.jsx`, `gallery.test.jsx`, `news-events.test.jsx`, `routing-theme.test.jsx`, and `setup.js`. No service test files exist.
- **Missing requirements:** Vitest test files for each of the 8 service files, covering both `VITE_ENABLE_PUBLIC_API === 'true'` and `VITE_ENABLE_PUBLIC_API !== 'true'` states.
- **Recommended changes:** Add `client/src/test/services/` with test files for each service. Mock `publicApi` and `import.meta.env`. Test: flag on calls API; flag off returns local data; API error throws; empty API list returns empty array.
- **Verification steps:** `npm run test` from `client/` passes with new service tests included. Tests exist for all 8 services with both flag states.

---

### Fixes 7–11

**Status: UNABLE TO VERIFY**

The review document listing all 11 fixes is not present in this repository. Fixes 7 through 11 cannot be assessed without the source document.

---

## 3. Additional Audit Items

### All 18 visitor-facing routes exist

**Status: COMPLETED**

`client/src/App.jsx` defines 18 routes:

| #   | Route                     | Page             |
| --- | ------------------------- | ---------------- |
| 1   | `/`                       | HomePage         |
| 2   | `/about-us`               | AboutPage        |
| 3   | `/about-us/members`       | MembersPage      |
| 4   | `/about-us/members/:slug` | MemberDetailPage |
| 5   | `/about-us/recognitions`  | RecognitionsPage |
| 6   | `/dojos`                  | DojosPage        |
| 7   | `/dojos/:slug`            | DojoDetailPage   |
| 8   | `/achievements`           | AchievementsPage |
| 9   | `/news`                   | NewsPage         |
| 10  | `/news/:slug`             | NewsDetailPage   |
| 11  | `/events`                 | EventsPage       |
| 12  | `/events/:slug`           | EventDetailPage  |
| 13  | `/gallery`                | GalleryPage      |
| 14  | `/gallery/:slug`          | AlbumDetailPage  |
| 15  | `/contact-us`             | ContactPage      |
| 16  | `/faqs`                   | FaqsPage         |
| 17  | `/testimonials`           | TestimonialsPage |
| 18  | `*`                       | NotFoundPage     |

This matches `docs/architecture/SYSTEM_ARCHITECTURE.md` (lines 17-34) and `docs/milestones/MILESTONE_1.md`.

### Repository structure matches architecture documentation

**Status: PARTIALLY COMPLETED**

All directories in `AGENTS.md` §4 exist: `api/`, `components/`, `context/`, `data/`, `hooks/`, `pages/`, `styles/`, `utils/`, `test/` (note: `styles/` and `utils/` are listed but empty/not present). `server/src/config/` and `server/src/routes/` exist.

**Discrepancy:** `docs/architecture/SYSTEM_ARCHITECTURE.md` line 15 references `components/home/` with reusable preview sections (`LiveUpdatesTicker`, `QuickNavCards`, `AboutWushuPreview`, `FeaturedEventsPreview`, `LatestNewsPreview`, `FeaturedDojosPreview`, `FeaturedAchievementsPreview`, `GalleryPreview`, `TestimonialsPreview`, `RecognitionsSponsorsPreview`, `BrochurePreview`, `FaqsPreview`), but `client/src/components/home/` **does not exist**. `HomePage.jsx` is a monolithic 364-line component, not split into modular preview sections.

### Environment files / secrets exposed

**Status: NOT COMPLETED — SECURITY ISSUE**

`server/.env` (a committed file, not just `.env.example`) contains **real production credentials**:

```
MONGODB_URI=mongodb+srv://aprajita5255_db_user:mX4Qu68XijyzznZw@cluster0.db9cunk.mongodb.net//Balangir-Wushu-Website?retryWrites=true&w=majority&appName=Cluster0
```

This exposes a MongoDB username (`aprajita5255_db_user`) and password (`mX4Qu68XijyzznZw`) in plain text in a committed file. `.env.example` files (root, `client/`, `server/`) are safe templates with no real secrets. `server/.env` should be removed from the repository and added to `.gitignore`.

### Existing tests and CI checks

**Status: UNABLE TO VERIFY (not executed per instruction)**

- **Tests:** 6 Vitest test files exist in `client/src/test/`. `AGENTS.md` §8 states "35 Vitest/RTL tests" and Milestone 1 is marked completed.
- **CI:** `.github/workflows/ci.yml` runs `npm run lint` (oxlint), `npm run lint:eslint` (ESLint), `npm run format:check` (Prettier), `npm run test` (Vitest), `npm run build` (Vite) on push/PR to `main`, using Node.js v22.
- **Note:** Per audit instructions, no commands were executed to verify these pass. `node_modules/` exists in both `client/` and `server/`, so dependencies are installed.

---

## 4. Summary of Fix Statuses

| Fix                                                                                      | Status                                         |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Fix 1 — Create `client/src/services/` with one file per content area                     | NOT COMPLETED                                  |
| Fix 2 — Every exported function async, reads `VITE_ENABLE_PUBLIC_API` in one place       | NOT COMPLETED                                  |
| Fix 3 — No silent fallback; API error throws; empty list stays empty                     | NOT COMPLETED                                  |
| Fix 4 — Pages use service + useFetch; loading state, ErrorBanner with retry, empty state | PARTIALLY COMPLETED                            |
| Fix 5 — Nothing outside `services/` imports from `data/` or `api/`                       | NOT COMPLETED                                  |
| Fix 6 — Vitest tests for services with flag on and off                                   | NOT COMPLETED                                  |
| Fixes 7–11                                                                               | UNABLE TO VERIFY (review document not in repo) |

**Completed:** 0 of 6 verifiable fixes  
**Partially completed:** 1 of 6 (Fix 4)  
**Not completed:** 5 of 6 (Fixes 1, 2, 3, 5, 6)  
**Unable to verify:** 5 (Fixes 7–11)  
**Additional critical issue:** Exposed MongoDB credentials in `server/.env`

---

## 5. Exact Files Requiring Changes

### New files to create

| File                                  | Purpose                                                           |
| ------------------------------------- | ----------------------------------------------------------------- |
| `client/src/services/news.js`         | News service (getNews, getNewsBySlug)                             |
| `client/src/services/events.js`       | Events service (getEvents, getEventBySlug)                        |
| `client/src/services/dojos.js`        | Dojos service (getDojos, getDojoBySlug)                           |
| `client/src/services/achievements.js` | Achievements service (getAchievements)                            |
| `client/src/services/gallery.js`      | Gallery service (getGallery, getAlbumBySlug)                      |
| `client/src/services/members.js`      | Members service (getMembers, getMemberBySlug)                     |
| `client/src/services/community.js`    | Community service (getFaqs, getTestimonials)                      |
| `client/src/services/site.js`         | Site service (getHome, getAbout, getRecognitions, getContactInfo) |
| `client/src/test/services/*.test.jsx` | Vitest tests for each service (flag on/off)                       |

### Files to modify (all 15 data-fetching pages)

Every page must stop importing from `../api/publicApi` and `../data/*` and instead import from `../services/...`, using `useFetch` with loading/ErrorBanner/empty-state handling:

1. `client/src/pages/HomePage.jsx` — reads `VITE_ENABLE_PUBLIC_API` directly; falls back silently
2. `client/src/pages/AboutPage.jsx`
3. `client/src/pages/MembersPage.jsx`
4. `client/src/pages/MemberDetailPage.jsx`
5. `client/src/pages/RecognitionsPage.jsx`
6. `client/src/pages/DojosPage.jsx`
7. `client/src/pages/DojoDetailPage.jsx`
8. `client/src/pages/AchievementsPage.jsx`
9. `client/src/pages/NewsPage.jsx`
10. `client/src/pages/NewsDetailPage.jsx`
11. `client/src/pages/EventsPage.jsx`
12. `client/src/pages/EventDetailPage.jsx`
13. `client/src/pages/GalleryPage.jsx`
14. `client/src/pages/AlbumDetailPage.jsx`
15. `client/src/pages/FaqsPage.jsx`

`ContactPage.jsx` and `NotFoundPage.jsx` do not fetch API data, but `ContactPage.jsx` imports `SITE_CONFIG` from `data/siteData` and `ENQUIRY_TOPICS` from `data/communityData` — these should also be accessed via services.

### Files to address for security

- `server/.env` — remove committed secrets / add to `.gitignore`

---

## 6. Verification Steps (to be performed during implementation, not during this audit)

1. `ls client/src/services/` — 8 service files present.
2. Grep `client/src/pages/` for `from '../api/` — zero matches.
3. Grep `client/src/pages/` for `from '../data/` — zero matches.
4. Grep `client/src/pages/` for `.catch(() => null)` — zero matches.
5. Grep `client/src/services/` for `VITE_ENABLE_PUBLIC_API` — exactly one read per service file.
6. Grep all non-service files for `VITE_ENABLE_PUBLIC_API` — zero matches.
7. Each page renders `ErrorBanner` with `onRetry={reload}` when `error` is set.
8. Each page renders loading state while `loading` is true.
9. Each page renders empty state when resolved list is empty.
10. `npm run test` from `client/` passes with new service tests for both flag states.
11. `npm run check` from `client/` passes (lint + eslint + format:check + test + build).
12. `server/.env` removed from git tracking and added to `.gitignore`.

---

**End of audit report. No implementation has been performed. Awaiting approval to proceed with implementation.**
