# Balangir District Wushu Association (BDWA) — Official Website

Official responsive public portal for the **Balangir District Wushu Association (B.D.W.A.), Odisha, India**, built with the MERN stack following a documentation-first, design-first workflow grounded in the approved Google Stitch design system, Data Fields specification, and Admin Permission Table.

> **Current Milestone:** Milestone 0 (Completed) & Milestone 1 — Complete Public Visitor Website (Under Review). Milestones 2–6 require explicit approval before starting.

## Technology Stack

- **Frontend:** React 19, Vite 8, React Router DOM, Tailwind CSS v3, Leaflet
- **Backend (Milestone 2+):** Node.js, Express 5, Mongoose 9, MongoDB
- **Quality & Testing:** ESLint, Oxlint, Prettier, Vitest, React Testing Library, jsdom, GitHub Actions CI

## Folder Structure

```text
Balangir-Wushu-Website/
├── AGENTS.md                   # Persistent developer & AI guidelines
├── DESIGN.md                   # Extracted BDWA Stitch design system
├── ASSET_INVENTORY.md          # Image inventory & authenticity tracking
├── README.md
├── client/.env.example           # Frontend environment template (no secrets)
├── server/.env.example           # Backend environment template (no secrets)
├── .prettierrc                 # Prettier formatting configuration
├── .github/workflows/ci.yml    # GitHub Actions quality pipeline
├── docs/
│   ├── architecture/           # System architecture & access boundaries
│   ├── requirements/           # Data fields & conflict log
│   └── milestones/             # MILESTONE_0..6.md + MILESTONE_TRACKER.md
├── client/                     # React + Vite frontend
│   ├── public/assets/images/   # Organised static image assets
│   └── src/
│       ├── api/                # Public API client (future backend integration)
│       ├── components/         # Reusable layout, common, home & event components
│       ├── context/            # ThemeContext (dark/light)
│       ├── data/               # Canonical public datasets matching Data Fields PDF
│       ├── hooks/              # Custom hooks (useFetch, useDocumentTitle)
│       ├── pages/              # Public visitor pages
│       └── test/               # Vitest setup & component/page tests
└── server/                     # Express + Mongoose skeleton (Milestone 2+)
```

## Prerequisites

- **Node.js** v20+ (verified on v24.16.0)
- **npm** v10+ (verified on 11.13.0)
- **MongoDB** (required in Milestone 2+; not required for Milestone 1 static/visitor experience)

## Installation & Environment Configuration

1. Inspect the environment templates:

   - `client/.env.example` — frontend variables (copy to `client/.env`).
   - `server/.env.example` — backend variables (copy to `server/.env`).

   Keep `VITE_ENABLE_PUBLIC_API=false` during Milestone 1 so the visitor portal
   uses verified fallback datasets without requiring the Milestone 2 backend.

   Never commit real secrets, MongoDB credentials, or API keys.

2. Install frontend dependencies:

   ```bash
   cd client
   npm install
   ```

3. Install backend dependencies (optional for Milestone 1):
   ```bash
   cd server
   npm install
   ```

## Running the Application

### Frontend (Milestone 1)

```bash
cd client
npm run dev
```

Vite serves the frontend at `http://localhost:5173`.

### Backend (Admin & CMS API)

```bash
cd server
npm run dev
```

Requires a valid `MONGODB_URI` and `JWT_SECRET` in `server/.env`.

### Platform Admin Bootstrap & Password Recovery

- **First-time Platform Admin bootstrap** (only when no Platform Admin exists in MongoDB):
  ```bash
  cd server
  node src/seed/bootstrapPlatformAdmin.js
  ```
- **Platform Admin password recovery** (preserves existing user ID, role, and permissions; reads password interactively without echoing):
  ```bash
  cd server
  node src/seed/recoverPlatformAdmin.js
  ```
- **Idempotent permissions & system roles seed**:
  ```bash
  cd server
  npm run seed
  ```

### External Service Dependencies

- **MongoDB Atlas**: Ensure `MONGODB_URI` is set in `server/.env` and your current IP address is whitelisted in MongoDB Atlas Network Access.
- **JWT**: Set a strong `JWT_SECRET` in `server/.env` (required; no hardcoded fallback).
- **SMTP** (optional, required for Forgot Password emails): Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` in `server/.env`.
- **Cloudinary** (optional, required for Admin media uploads): Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `server/.env`.

## Quality Checks, Linting, Formatting & Testing

From `client/`, run the single unified check command:

```bash
cd client
npm run check
```

Individual commands:

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run lint`         | Run Oxlint across `client/src`              |
| `npm run lint:eslint`  | Run ESLint with React hooks & refresh rules |
| `npm run format`       | Format source files with Prettier           |
| `npm run format:check` | Verify Prettier formatting                  |
| `npm run test`         | Run Vitest unit & component tests           |
| `npm run build`        | Build production bundle with Vite           |
