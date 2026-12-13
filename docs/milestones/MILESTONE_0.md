# Milestone 0 — Project Foundation, Documentation & Architecture

- **Status:** Completed
- **Objective:** Inspect existing repository, read Data Fields and Admin Permission Table documents, extract Google Stitch design system and assets, establish architecture, configure linting/formatting/testing/CI, and document milestones.
- **Scope:** Repository audit, documentation (`AGENTS.md`, `DESIGN.md`, `ASSET_INVENTORY.md`, `README.md`, `docs/`), environment templates (`.env.example`), frontend tooling (Tailwind CSS, React Router, Leaflet, ESLint, Oxlint, Prettier, Vitest), GitHub Actions CI, and asset organisation.
- **Dependencies:** Node.js, npm, Git, Data Fields PDF, Admin Permission Table PDF, Google Stitch export archive.

## Requirements & Task Checklist

- [x] Inspect existing `client/` and `server/` repository structure
- [x] Read complete Data Fields document (12 pages) and Admin Permission Table (7 pages)
- [x] Inspect Google Stitch export (`bdwa_design_system.md` and all 18 HTML screens)
- [x] Document conflicts/discrepancies in `docs/requirements/DATA_FIELDS_AND_CONFLICTS.md`
- [x] Create `AGENTS.md`, `DESIGN.md`, `ASSET_INVENTORY.md`, `README.md`, `.env.example`
- [x] Create `docs/architecture/SYSTEM_ARCHITECTURE.md` and `docs/milestones/MILESTONE_0..6.md` + `MILESTONE_TRACKER.md`
- [x] Organise images under `client/public/assets/images/` categories (verified: logo, association, wushu, dojos, achievements, sponsors populated; athletes/events/gallery/members reserved for verified BDWA uploads)
- [x] Configure ESLint, Prettier, Vitest, and GitHub Actions CI (`.github/workflows/ci.yml`)
- [x] Verify lint, format check, test runner, and Vite build pass — `npm run check` from `client/` passes cleanly (oxlint, eslint, `prettier --check`, `vitest run` 35 tests, `vite build`). Fixed `useFetch` `set-state-in-effect` lint error and added `.git/` to `.prettierignore` so the repo-wide format check is reliable.

## Deliverables

- Persistent project instructions (`AGENTS.md`), design system (`DESIGN.md`), asset inventory (`ASSET_INVENTORY.md`), architecture & requirements docs, `.env.example`, CI workflow, and verified dev toolchain.

## Acceptance Criteria

- All documentation reflects actual inspected documents and repository files without fabricated claims.
- `npm run lint`, `npm run lint:eslint`, `npm run format:check`, `npm run test`, and `npm run build` execute cleanly.

## Testing Requirements

- Smoke test execution via Vitest + React Testing Library.

## Known Issues

- Live Google Stitch MCP server is not configured in this environment; full Stitch export archive (`stitch_balangir_wushu_association_portal (6).zip`) was inspected directly instead.
