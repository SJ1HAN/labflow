# Development log — PRD v1.1
- User created the existing GitHub and Vercel connection. AI rechecked repo permissions and updated Vercel to Vite / Node 22.x.
- Initial README-only commit: 8e1d0d87af91d780f8d748b97cce5ce561f1c376.
- First implementation commit: a78810590e7db5cd7b22df186facb8292841f68b. Eight routes, shared typed data, F-01–09, F-10/11/13/14, responsive CSS, model tests and initial documents.
- Vercel automatically built that commit from main, deployment dpl_48wqX2h6rQBoPZ6tJbQhXJV4PiqZ; READY with production alias labflow-zeta.vercel.app. Build logs: tsc --noEmit && vite build succeeded; 28 modules transformed; npm install reported 1 high severity vulnerability.
- Local Node and npm present; GitHub DNS resolution failed. Public web fetch of / and /tasks was inaccessible via available web tool; no browser tests claimed.
- Second checkpoint: upgrade Vite 6.4.1 to 6.4.6 to address published advisories; run model tests in the Vercel build, add filtered CSV export with formula protection, collect real npm-generated lockfile from build logs. Official calendar labels use blue/navy. Korean localization deferred, not exposed as an inert button.
- Next: confirm new build/test results, commit genuine lockfile if retrieval works, verify actual browser interactions and screenshots. Final PDF deferred until user review.

- Second commit 79ed5c9ef6e743b5dbfeb0b5f8004606cec4e86b: auto-build dpl_CJSvm2Y7tRUp7MjShURjBgWLNuaW. Vite 6.4.6, npm audit 0 vulnerabilities, 5 model tests passed, TypeScript and Vite production build passed. Retrieved 14959-byte npm-generated lockfile from build log chunks, parsed and checked root dependency versions. Third checkpoint commits lockfile and switches to npm ci, removes temporary lock logging, retains automated checks.

- User review requested English/Korean switching and a separate usage guide. Added a React language context and explicit translation dictionary, persistent setting, header EN/KO controls, settings control, /guide route and dashboard guide link. Preserved canonical enum values and user-entered text. Added guide as an enhancement to the eight PRD routes; baseline document unchanged. Build and browser checks pending.

- Localization commit b0374c3 triggered Vercel build dpl_EZgcg7D5b1ecfPFhZ22gXwnTrvoS. Five existing tests passed, then TypeScript TS2345 at main.tsx:41:1379 failed because a numeric calendar React key was mistakenly translated. Restored stable unlocalized keys in both calendar and linked records. Added localization and settings serialization test; corrected remaining dashboard milestone label and official calendar event accent. Rebuild pending.
