# AGENTS.md — Persistent Development Instructions

Read this file at the start of every development session before inspecting or editing code.

## 1. Project Purpose & Scope

- **Project:** Official public portal of the **Balangir District Wushu Association (B.D.W.A.), Odisha, India**.
- **Scope:** Informational and promotional digital platform covering:
  - Association background, recognition, and affiliations
  - Wushu introduction (Taolu and Sanda disciplines)
  - Association members and interactive organisational hierarchy
  - Affiliated training centres (Dojos) across Balangir district
  - Athlete achievements and dynamically computed medal statistics
  - Association news, announcements/notices, and article details
  - Events, sub-events, and hover-interactive event calendar
  - Photo albums, sub-galleries, and video gallery (YouTube embed support)
  - Contact information, enquiry form, interactive location map, and FAQs
- **Excluded Functionality (Strictly Forbidden Unless Explicitly Approved):**
  - Student management, attendance management, fee management
  - Athlete registration management or tournament bracket/scoring management
  - Training-centre management dashboards
  - Admin CMS / login screens during Milestone 0 & Milestone 1

## 2. Technology Stack

- **Frontend:** React 19, Vite, React Router DOM, Tailwind CSS v3, Leaflet (OpenStreetMap + Google Maps links)
- **Backend (Milestone 2+):** Node.js, Express 5, Mongoose 9, MongoDB
- **Code Quality & Testing:** ESLint, Oxlint, Prettier, Vitest + React Testing Library + jsdom, GitHub Actions CI
- **Language:** JavaScript (ES Modules, `.jsx` / `.js`) consistently across `client/` and `server/`. Do not introduce TypeScript unless explicitly approved.

## 3. User Roles & Permission Rules

The authoritative source is the **Balangir District Wushu Association – Website Admin Permission Table**:

| Role                  | Scope                                                                                                                                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Visitor**           | Public website access: browse pages, filter/search dojos, achievements, news, events, galleries, submit visitor enquiries and FAQ questions.                                                                                                          |
| **Association Admin** | Content management scoped strictly to BDWA's own district website per the One / Many / Sent-by-visitors / Navbar-menu / Look-and-settings classification rules. Cannot change `look.edit` (theme, layout, logo/site name) or add/delete navbar pages. |

- Milestone 1 builds **exclusively** the Visitor experience.
- Keep data structures and API service contracts cleanly separated so backend authorisation (Milestones 2–4) enforces all permission boundaries server-side.

## 4. Project Folder Structure

```text
Balangir-Wushu-Website/
├── AGENTS.md
├── README.md
├── DESIGN.md
├── ASSET_INVENTORY.md
├── .prettierrc
├── .prettierignore
├── .github/workflows/ci.yml
├── docs/
│   ├── architecture/
│   ├── requirements/
│   └── milestones/
├── client/
│   ├── public/assets/images/{logo,association,wushu,athletes,dojos,achievements,events,gallery,members,sponsors}/
│   └── src/
│       ├── api/
│       ├── components/{common,layout,events,home}/
│       ├── config/
│       ├── context/
│       ├── data/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       └── test/
└── server/
    └── src/
        ├── config/
        └── routes/
```

## 5. Design System & Fidelity Rules

Follow `DESIGN.md` and the approved Google Stitch export (`bdwa_design_system.md` + 18 Stitch HTML screens).

- **Approved Colour Palette (Red, White, Black ONLY — no unrelated hues):**
  - Primary crimson: `#B50C0C` (`bg-primary`, `text-on-primary: #FFFFFF`)
  - Crimson glow (dark theme radial accents): `#6E0000`
  - Crimson outline (Type 1 pill borders): `#8C1515`
  - Dark Theme (Default): Background `#000000`, Card `#0A0A0A`, Elevated `#141414`, Text `#FFFFFF`, Muted `#B8B8B8`, Borders `#262626` / `#404040`
  - Light Theme: Background `#FBEEEE`, Card `#FFFFFF`, Elevated `#F5E4E4`, Text `#111111`, Muted `#525252`, Borders `#EAD8D8` / `#D8C5C5`
- **Typography:**
  - Home Hero Display: `Bebas Neue` / `Oswald`
  - Section Display / Headlines (`display-*`, `headline-lg`): `Oswald` (Medium 500)
  - Card Titles, Subheadings, Body, Labels (`title-*`, `headline-md/sm`, `body-*`, `label-*`): `DM Sans`
  - Codes / Coordinates (`mono-sm`): `Source Code Pro`
- **CTA Hierarchy:**
  - Type 1 Pill Filters / Secondary Actions: `rounded-full`, `border-crimson-outline`, subtle crimson top-down gradient
  - Type 2 Primary Actions: `rounded-sm` (`rounded-none` on Home Hero), solid `bg-primary` (`#B50C0C`)
- **Navbar:** `Home`, `About Us`, `News`, `Events`, `Gallery`, `Dojos`, `More` (`Achievements`, `FAQs`, `Contact Us`), plus rounded theme toggle and disabled `Admin Login` visual placeholder. Never add a share icon to the navbar.

## 6. Data Accuracy & Business Rules

The **Website Data Fields** document is the authority for all content schemas:

1. **Never fabricate** athlete names, medal records, competition dates/venues, dojo names/addresses/coaches, member names/bios, official recognitions, phone numbers, or email addresses. Mark unverified content clearly with `[Sample Placeholder]` or `[Sample]`.
2. **Medal statistics** on Achievements must be computed dynamically from published achievement records (`Gold` / `Silver` / `Bronze` and level totals), never hardcoded.
3. **Empty achievement categories** must be hidden (never show empty level filter tabs or empty level sections).
4. **Homepage previews** must import and reuse the canonical section datasets (`src/data/`) rather than duplicating content.
5. **Event Calendar** must pull names, dates, and venues directly from Event Records and support hover (and click/focus) interaction to update the Event Information Frame.
6. **Sub-events** must preserve parent-event relationships; **Gallery media** must preserve album relationships; YouTube videos must support safe embed URLs.
7. **Never attach** a real person's name, quotation, designation, or official statement to sample content without association confirmation.
8. **Clearly mark** all unverified news and editorial content as `[Sample]`.
9. **Never present** an organization as an official affiliate, sponsor, or partner without confirmation from the association.
10. **Never publish** social media links unless their ownership by BDWA has been confirmed.
11. **When official information is unavailable**, hide the relevant section or leave the data empty rather than inventing information.
12. **Never invent fallback values** for missing website data. Do not display an unrelated address, map link, contact number, training schedule, discipline, or facility as a fallback. When a field is empty or unavailable, hide its corresponding line, label, button, or section. Preserve existing loading, error, and empty states.

## 7. Code & File Conventions

- Every applicable `.js`, `.jsx`, and `.css` source file under `client/src` and `server/src` must remain at or below 400 lines. **No file over 400 lines. No exceptions.** The rule applies to existing and newly created files. Large files must be decomposed into smaller components or appropriate utilities.
- Keep components single-purpose, semantic, accessible (`aria-*`, keyboard navigation, descriptive `alt` text), and responsive across mobile, tablet, laptop, and desktop.
- **Image & Asset Rules:**
  - Standard images must use WebP.
  - Images must be sized according to their display dimensions.
  - Standard images must remain below 200 KB.
  - Logos must remain below 30 KB.
  - Favicons should be small, approximately 32–64 px.
  - Preserve image proportions and transparency where applicable.
  - Never replace genuine association assets with invented or AI-generated assets without approval.
- Run `npm run check` (lint + format check + tests + production build) before marking any task or milestone complete.
- **Never hardcode dates** in components when the date depends on the current day, month, or year. Anything dependent on "now" must use the current date dynamically. Event status, calendar navigation, and upcoming-event selection must derive from actual date data.
- Only the `services/` layer should read from `data/` or `api/`, following the existing architecture. Pages and UI components must consume data through the appropriate service functions. Do not introduce new direct data imports into pages or components. Keep API access and the public API configuration centralized.
- **Every new automated check must be tested by deliberately creating a failing condition at least once.** Verify that the check returns a non-zero exit code when the condition is violated. Remove temporary test files after the negative test. Run the check again to confirm normal success.

## 8. Current Milestone Status

- **Milestone 0 (Project Foundation, Documentation & Architecture):** Completed — verified with `npm run check` from `client/` (oxlint, ESLint, Prettier, Vitest, Vite build)
- **Milestone 1 (Complete Public Visitor Website):** Under Review — all Visitor routes implemented; awaiting final review after Fixes 1–8. `Admin Login` remains a disabled visual placeholder only
- **Milestones 2–6:** **NOT STARTED — DO NOT BEGIN WITHOUT EXPLICIT USER APPROVAL.**

## 9. Teach your agent — Git Workflow

1. Never rewrite old commits.
2. Create a separate task-specific branch for each fix or task.
3. Do not work directly on `main`.
4. Commit once per fix using a clear and meaningful commit message.
5. Push the feature branch.
6. Open a Pull Request into `main`.
7. Fill in the Pull Request template.
8. Ask a fresh agent session to review the Pull Request against AGENTS.md, following SOP Appendix B.
9. Fix all findings before merging.
10. Check the GitHub Actions tab and ensure CI is green.
11. Never merge while required checks are failing.
12. Merge only after the review and required checks are complete.

## 10. Git Safety Rules

- Do not make changes directly to the `main` branch.
- Follow the repository's branch and pull-request workflow.
- Do not use destructive Git commands (`git reset`, `git clean`, `git checkout -f`, etc.) without explicit approval.
- Never discard unrelated user changes.
- Stage only files relevant to the current task.
- Never use `git add .` when unrelated changes may exist.
- Do not amend or overwrite previous commits without approval.
- Do not push without explicit approval.
- Review staged changes before committing.
- Do not commit editor-specific settings or temporary agent configuration folders. Do not commit unused images, duplicate assets, or generated temporary files. Keep `.gitignore` updated for local tooling and generated files. Remove obsolete files only after verifying they are unused. Preserve original assets outside the repository when required by the project owner.

## 11. Security Rules

- Never expose API keys, passwords, tokens or credentials in code, logs, or comments.
- Never commit `.env` files or secrets.
- Keep environment variables in the appropriate environment configuration (`.env.example` is the template only).
- Validate untrusted input before rendering or submitting.
- Use HTTPS for external links where required.
- Avoid unsafe HTML injection and insecure URL handling (only allow `https:` URLs for social links and external references).
- Follow the existing authentication and authorization architecture.
- Do not expose private admin functionality to public users (`Admin Login` remains a disabled visual placeholder only in Milestone 1).
- Never copy values from `.env` files into any file, report, commit or message. Write the variable name only, for example `MONGODB_URI`.

## 12. Architecture Update Rule

When you change the structure, update the architecture document in the same pull request.
