# LabFlow.
Integrated Research Management Workspace — Less Administration, More Research.

LabFlow is a local-first research administration workspace for individual research assistants, graduate researchers and project coordinators. Baseline: PRD v1.1.

## Features
Eight routes: Dashboard, Projects, Tasks, Milestones, Deliverables, Budget, Calendar and Settings. Project-linked records, dual deadlines and review buffers, required-item readiness, milestone timeline, expense and budget calculations, monthly calendar, versioned LocalStorage, fictional demo data, JSON backups and dark theme.

## Technology and structure
React 18, TypeScript, Vite, CSS, browser History API and LocalStorage. No backend or API keys.
- src/model.ts — types, validation, derived calculations, persistence, demo data
- src/components.tsx — accessible reusable forms, progress and tables
- src/main.tsx — shared React state, routes and page views
- src/style.css — brand tokens and responsive layouts
- tests/model.test.mjs — calculation and validation tests
- docs/ — development evidence and outstanding checks

## Run locally
Node.js 22.x. Run npm install, then npm run dev. Run npm test for model checks and npm run build for type checking and production bundling. npm run preview serves dist locally. A generated lockfile is not yet available; do not use npm ci until one is created.

## Storage and limitations
Data stays in this browser. Export JSON before clearing storage or switching devices. Import validates linked records and requires confirmation. Demo data is fictional. Readiness does not mean formal submission. Budget tracking is not institutional accounting. English interface only; Korean localization is deferred. Task and expense CSV export uses current filters.

## Deployment
Existing Vercel project: labflow. Assigned domain: https://labflow-zeta.vercel.app (production accessibility pending verification). SPA fallback configured in vercel.json. First production build and Git-triggered deployment confirmed. Browser checks remain pending; see docs/Testing_Report.md.
