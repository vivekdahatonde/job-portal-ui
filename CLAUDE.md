# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

React 19 job portal SPA (Vite 7, Tailwind CSS 4, React Router 7), plain JSX. It uses mock data with localStorage persistence; there is no real backend.

## Commands

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run lint` — ESLint (flat config, JS/JSX only). Run before committing
- `npm run preview` — Preview production build

## Repository Structure

```
job-portal-ui/
├── public/               # Static assets (favicons, company logos)
├── src/
│   ├── components/       # Reusable UI components (Navbar, Footer, Layout, ProtectedRoute, etc.)
│   ├── context/          # Core React contexts: Auth, Job, Theme, Consent
│   ├── contexts/         # Data-fetching contexts: JobsDataContext, CompaniesContext
│   ├── data/             # mockData.js — all seed data (jobs, companies, users)
│   ├── pages/            # Route-level page components
│   │   └── admin/        # Admin-only pages (Dashboard, CompanyManagement, etc.)
│   ├── services/         # Simulated async API service functions
│   ├── utils/            # Shared utilities (delay.js)
│   ├── App.jsx           # Root component — router + provider tree
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles (Tailwind imports)
├── eslint.config.js      # ESLint flat config
├── vite.config.js        # Vite configuration
└── index.html            # HTML entry point
```

## Rules

Detailed conventions live in `.claude/rules/`. Claude Code loads them automatically, so add new conventions there rather than here.

| File                  | Covers                               | Loads                       |
| --------------------- | ------------------------------------ | --------------------------- |
| `architecture.md`     | Stack, providers, where to look      | Every session               |
| `git-conventions.md`  | Branches, commits, pull requests     | Every session               |
| `coding-standards.md` | Components, styling, naming, ESLint  | `src/**/*.{js,jsx}`         |
| `data-layer.md`       | Contexts, services, localStorage     | Services, contexts, data    |
| `routing-roles.md`    | Routes, roles, navigation            | Pages, `ProtectedRoute`, `App.jsx` |
