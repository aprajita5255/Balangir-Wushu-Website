# DESIGN.md — Balangir District Wushu Association (BDWA) Design System

Source of truth: Approved Google Stitch export (`bdwa_design_system.md` + 18 Stitch screens) and Master Prompt Section 5.

## 1. Visual Direction

**High-Contrast Editorial / Martial Arts**: stark obsidian-black default canvas (`#000000`) and warm rose-tinted light canvas (`#FBEEEE`), crisp 1px structural borders, generous negative space, subtle blurred crimson atmospheric radial lighting on dark surfaces, zero decorative clutter, and strict two-tier CTA hierarchy.

## 2. Colour Palette

Only **Red, White, and Black** family tokens are permitted.

| Token                    | Dark Theme | Light Theme | Usage                                        |
| ------------------------ | ---------- | ----------- | -------------------------------------------- |
| `background`             | `#000000`  | `#FBEEEE`   | Page canvas                                  |
| `surface`                | `#000000`  | `#FFFFFF`   | Header / footer / input surfaces             |
| `surface-container`      | `#0A0A0A`  | `#FFFFFF`   | Cards, panels, modals                        |
| `surface-container-high` | `#141414`  | `#F5E4E4`   | Hover states, nested tiles, skeletons        |
| `on-surface`             | `#FFFFFF`  | `#111111`   | Primary text                                 |
| `on-surface-variant`     | `#B8B8B8`  | `#525252`   | Secondary/body text                          |
| `primary`                | `#B50C0C`  | `#B50C0C`   | Type 2 primary CTAs, active borders          |
| `on-primary`             | `#FFFFFF`  | `#FFFFFF`   | Text on primary crimson buttons              |
| `crimson-text`           | `#FF6B6B`  | `#B50C0C`   | Eyebrow labels, metadata accents             |
| `crimson-glow`           | `#6E0000`  | —           | Soft radial background glow (dark mode only) |
| `crimson-outline`        | `#8C1515`  | `#8C1515`   | Type 1 pill CTA 1px border                   |
| `outline`                | `#404040`  | `#D8C5C5`   | Structural control borders                   |
| `outline-variant`        | `#262626`  | `#EAD8D8`   | Card & section dividers                      |
| `error`                  | `#BA1A1A`  | `#BA1A1A`   | Validation & error banners                   |

> **Documented Discrepancy Note:** The Data Fields PDF (p. 12) and `bdwa_design_system.md` list light background `#FAEEEE`, whereas Master Prompt Section 5 and the existing Tailwind config specify `#FBEEEE`. Per Master Prompt Section 5, `#FBEEEE` is preserved as the active light-theme background token.

## 3. Typography

| Token                    | Font Family            | Desktop Size / Line Height            | Weight  | Usage                               |
| ------------------------ | ---------------------- | ------------------------------------- | ------- | ----------------------------------- |
| Home Hero Title          | `Bebas Neue`, `Oswald` | `clamp(68px, 12.4vw, 206px)` / `0.90` | 400–500 | `WUSHU ASSOCIATION.` hero display   |
| `display-lg`             | `Oswald`               | `52px` / `60px` (`30px/36px` mobile)  | 500     | Page `<h1>` titles                  |
| `display-md`             | `Oswald`               | `42px` / `48px` (`26px/32px` mobile)  | 500     | Detail page `<h1>` titles           |
| `headline-lg`            | `Oswald`               | `32px` / `38px` (`22px/28px` mobile)  | 500     | Major section headings              |
| `headline-md` / `sm`     | `DM Sans`              | `24px` / `32px`, `20px` / `28px`      | 600     | Sub-section headings                |
| `title-lg` / `md`        | `DM Sans`              | `18px` / `26px`, `16px` / `24px`      | 700     | Card & accordion headings           |
| `body-lg` / `md` / `sm`  | `DM Sans`              | `16px/26px`, `14px/22px`, `12px/18px` | 400     | Paragraphs, descriptions, captions  |
| `label-lg` / `md` / `sm` | `DM Sans`              | `14px`, `12px`, `11px`                | 500     | Nav links, pills, buttons, eyebrows |
| `mono-sm`                | `Source Code Pro`      | `12px` / `18px`                       | 400     | Plus codes, coordinates             |

> **Documented Discrepancy Note:** `bdwa_design_system.md` YAML references `Montserrat` while its prose and every Stitch HTML `<head>` load `Oswald`, `DM Sans`, `Bebas Neue`, and `Source Code Pro`. The implementation follows the Stitch HTML screens (`DM Sans`).

## 4. Layout & Spacing System

- **Grid Container:** `max-w-7xl` (`1280px`) centered with `px-6` horizontal gutter (`max-w-[1680px]` for full-bleed home hero).
- **Spacing Scale:** `4px` (`gutter-xs`), `8px` (`gutter-sm`), `16px` (`gutter-md`), `24px` (`gutter-lg`), `32px` (`gutter-xl`), `48px` (`section`).
- **Card Grids:** 3-column (`lg:grid-cols-3`), 2-column (`md:grid-cols-2`), or 4-column (`lg:grid-cols-4`) responsive grids; horizontal snap/scroll carousels on Dojos and Events; 3D perspective curved stage on Gallery.

## 5. Components & CTA Hierarchy

- **Type 1 Pill CTA / Filter:** `rounded-full`, `border border-crimson-outline`, `bg-gradient-to-b from-primary/20 via-primary/5 to-transparent` (active state: `border-primary bg-primary/15`).
- **Type 2 Primary CTA:** `rounded-sm` (`4px`, or `rounded-none` on Home Hero), `bg-primary text-on-primary`, `hover:opacity-90`.
- **Cards:** `rounded-md` (`12px`), `border border-light-outline-variant dark:border-dark-outline`, `bg-light-surface-container dark:bg-dark-surface-container`. Interactive cards elevate subtly (`translateY(-4px)` + crimson border/shadow glow) on hover.
- **Navbar:** Sticky header (`h-20` subpages, `h-24` home), circular BDWA logo on left, centered links (`Home`, `About Us`, `News`, `Events`, `Gallery`, `Dojos`, `More` dropdown with `Achievements`, `FAQs`, `Contact Us`), right-side circular theme toggle + `Admin Login` disabled visual placeholder + mobile hamburger menu. No share icon in navbar.
- **Footer:** 4-column layout (BDWA identity, Quick Links, Association links, Address + Contact + `Share Website` pill button) and copyright bar.
- **Global Back Chevron (`BackChevron`):** Top-left minimal chevron button above page headers, navigating back via browser history with route fallback.

## 6. Theme & Motion

- **Default Theme:** Dark (`html.dark`), persisted in `localStorage` (`bdwa_theme`), pre-hydrated in `index.html` to prevent flash of wrong theme.
- **Theme Toggle:** Minimal rounded circular icon button (`light_mode` / `dark_mode`).
- **Transitions:** `150ms ease-out` state changes, `200ms cubic-bezier(0.2, 0, 0, 1)` modal/drawer entry, `320ms` page fade-slide entrance, and full `@media (prefers-reduced-motion: reduce)` support.
