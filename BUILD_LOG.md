# TacoTech LA Build Log

## 2026-05-17 11:40:27 EDT

- What changed: Created `GOAL.md`, inspected the day-four repo state, and established the long-running goal checkpoint plan.
- Files changed: `GOAL.md`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully with 33 generated static pages.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Complete missing vendor management surfaces for profile, photos, preview, ordering links, catering settings, and QR links.
- Assumptions: Existing untracked files are the current repo baseline from the day-four build and should be preserved.

## 2026-05-17 11:42:32 EDT

- What changed: Added `/vendor/profile`, `/vendor/photos`, and `/vendor/preview`; updated the vendor dashboard and vendor navigation so the workspace covers profile copy, ordering links, catering settings, SMS promo keyword, merchant-approved photos, launch checklist, public preview, and QR links.
- Files changed: `src/app/vendor/layout.tsx`, `src/app/vendor/page.tsx`, `src/app/vendor/profile/page.tsx`, `src/app/vendor/photos/page.tsx`, `src/app/vendor/preview/page.tsx`, `src/components/vendor/profile-editor.tsx`, `src/components/vendor/photos-manager.tsx`, `src/components/vendor/microsite-preview.tsx`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully with 36 generated static pages including the new vendor routes.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Deepen the admin CRM with lead scoring, notes, next follow-up, and convert-to-merchant workflow.
- Assumptions: Vendor edits are demo-local UI state until Supabase auth/write flows are connected in a later milestone.

## 2026-05-17 11:44:19 EDT

- What changed: Added admin CRM sales fields to lead records in code, expanded the `/admin/leads` Kanban cards with score and next follow-up, and added `/admin/leads/[id]` forms for status, notes, scoring reasons, next follow-up, and converting a signed lead into a merchant with vendor-approved details only.
- Files changed: `src/lib/leads.ts`, `src/app/admin/leads/actions.ts`, `src/app/admin/leads/page.tsx`, `src/app/admin/leads/[id]/page.tsx`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Align Supabase SQL migration, TypeScript database types, and seed data with lead scoring, follow-up, ordering links, catering settings, and photo workflow fields.
- Assumptions: `lead_score`, `score_reasons`, and `next_follow_up_at` are internal sales metadata, not Google-derived business data.

## 2026-05-17 11:45:17 EDT

- What changed: Updated Supabase migration, generated-style database types, and seed SQL for `lead_score`, `score_reasons`, `next_follow_up_at`, merchant ordering/payment links, catering settings, SMS keyword, weekly special, and hero image URL.
- Files changed: `supabase/migrations/20260517000100_foundation_schema.sql`, `src/lib/database.types.ts`, `scripts/seed.sql`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`, and a schema text check around the `public.leads` table plus keyword scan for forbidden Google-derived lead fields.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully; `public.leads` contains only place ID, source/query/city/status, internal notes, contact/follow-up timestamps, score metadata, and creation timestamp.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Run final route and mobile browser smoke tests, verify dev server health, then close the goal if the stop condition is satisfied.
- Assumptions: Merchant-level address/photo/business fields are allowed only for claimed or merchant-approved profiles and seed data remains synthetic.

## 2026-05-17 11:47:06 EDT

- What changed: Added a structured heading to the lead detail workspace and completed final validation across public, vendor, and admin routes.
- Files changed: `src/app/admin/leads/[id]/page.tsx`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`, `curl http://localhost:3000`, browser smoke test for `/`, `/sgv`, `/city/alhambra`, `/spot/el-pastor-oro`, `/claim`, `/vendor`, `/vendor/profile`, `/vendor/menu`, `/vendor/photos`, `/vendor/preview`, `/vendor/orders`, `/admin`, `/admin/leads`, `/admin/leads/lead_mock_001`, and `/admin/merchants`; browser mobile smoke test at 390x844 for public, vendor, and admin routes.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully; dev server returned HTTP 200; all smoke-tested routes rendered without app errors or horizontal overflow; browser console had no errors.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Goal stop condition is satisfied. Recommended next goal is connecting authenticated Supabase persistence and Stripe subscription onboarding behind the current demo flows.
- Assumptions: Live integrations remain env-gated and the demo continues to run with synthetic fallback data when credentials are absent.

## 2026-05-17 12:01:42 EDT

- What changed: Started the follow-on persistence and billing goal; updated `GOAL.md` with the active Supabase Auth, persisted writes, Stripe Billing, and plan gating milestone.
- Files changed: `GOAL.md`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully with 36 generated static pages.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Add Supabase Auth/session helpers and login/logout routes while preserving demo fallback mode.
- Assumptions: Adding the Stripe SDK to `package.json` is acceptable because webhook signature verification and checkout/portal session creation need the official server SDK.

## 2026-05-17 12:03:22 EDT

- What changed: Added typed Supabase server/admin clients, auth/session helper with demo fallback, `/login` sign-in/sign-up page and actions, `/auth/callback`, login link in the site header, and session badges/sign-out controls in vendor/admin layouts.
- Files changed: `src/lib/supabase/server.ts`, `src/lib/supabase/admin.ts`, `src/lib/auth.ts`, `src/app/login/page.tsx`, `src/app/login/actions.ts`, `src/app/auth/callback/route.ts`, `src/components/layout/site-header.tsx`, `src/app/vendor/layout.tsx`, `src/app/admin/layout.tsx`, `src/lib/leads.ts`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors after tightening Supabase insert/update types; production build completed successfully with 38 generated pages/routes.
- What failed: Initial typecheck/build failed after adding typed Supabase clients because existing lead upsert/update payloads were too loose; fixed by typing the lead insert and normalizing score reasons to an array.
- Next checkpoint: Add Supabase-backed vendor/admin write flows with no-credential fallback redirects.
- Assumptions: With Supabase env vars missing, auth intentionally routes to demo mode rather than blocking the demo.

## 2026-05-17 12:05:33 EDT

- What changed: Added vendor server actions for saving profile, menu, and photos. The actions persist to Supabase when service credentials are configured and redirect with demo-save messaging when credentials are absent. Updated vendor profile/menu/photos screens to submit controlled draft state and added save/error banners.
- Files changed: `src/app/vendor/actions.ts`, `src/components/vendor/profile-editor.tsx`, `src/components/vendor/menu-builder.tsx`, `src/components/vendor/photos-manager.tsx`, `src/app/vendor/profile/page.tsx`, `src/app/vendor/menu/page.tsx`, `src/app/vendor/photos/page.tsx`, `supabase/migrations/20260517000100_foundation_schema.sql`, `src/lib/database.types.ts`, `scripts/seed.sql`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: ESLint completed with no warnings or errors; TypeScript completed with no errors; production build completed successfully. Vendor profile, menu, and photos are now dynamic routes because they accept save status query params.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Add Stripe Billing checkout, billing portal, webhook scaffolding, and plan gating.
- Assumptions: Menu/photo saves replace the current merchant menu/gallery for that merchant when Supabase is configured; this is acceptable for the vendor-owned edit workflow.

## 2026-05-17 12:09:18 EDT

- What changed: Added the official Stripe SDK, plan definitions, plan gating UI, `/vendor/billing`, checkout and billing portal server actions, `/api/stripe/webhook`, Stripe env validation, billing nav/dashboard links, and billing documentation.
- Files changed: `package.json`, `package-lock.json`, `.env.example`, `README.md`, `src/lib/env.ts`, `src/lib/plans.ts`, `src/lib/stripe/server.ts`, `src/components/vendor/plan-gate.tsx`, `src/app/vendor/billing/page.tsx`, `src/app/vendor/billing/actions.ts`, `src/app/api/stripe/webhook/route.ts`, `src/app/vendor/layout.tsx`, `src/app/vendor/page.tsx`, `src/lib/merchants.ts`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npm run build`, `npx tsc --noEmit`.
- What passed: ESLint completed with no warnings or errors; production build completed successfully with `/vendor/billing` and `/api/stripe/webhook`; rerunning TypeScript after the build completed with no errors.
- What failed: The first TypeScript run was started in parallel with `next build` and saw stale generated Next route types. After the build regenerated `.next/types`, `npx tsc --noEmit` passed.
- Next checkpoint: Final full validation and browser smoke tests across auth, billing, public, vendor, and admin routes.
- Assumptions: `stripe` was added because checkout session creation, billing portal creation, and webhook signature verification should use the official server SDK.

## 2026-05-17 12:10:19 EDT

- What changed: Completed final validation for the Supabase Auth, persisted write, Stripe Billing, and plan-gating milestone.
- Files changed: `BUILD_LOG.md` plus the files listed in the prior checkpoint entries for this milestone.
- Tests/checks run: `npm run lint && npm run build && npx tsc --noEmit`, `curl http://localhost:3000`, `curl -X POST http://localhost:3000/api/stripe/webhook`, `npm audit --audit-level=moderate --omit=dev`, and browser smoke tests for `/`, `/login`, `/sgv`, `/spot/el-pastor-oro`, `/vendor`, `/vendor/profile`, `/vendor/menu`, `/vendor/photos`, `/vendor/preview`, `/vendor/billing`, `/admin/leads`, and `/admin/leads/lead_mock_001`, including mobile checks at 390x844.
- What passed: Lint, production build, and TypeScript all passed; dev server returned HTTP 200; Stripe webhook returned demo JSON without credentials; browser route checks found no app errors, console errors, or horizontal overflow.
- What failed: `npm audit --audit-level=moderate --omit=dev` still reports the existing Next/PostCSS moderate advisory. npm suggests `npm audit fix --force`, but that would install an old breaking Next version, so it was not applied.
- Next checkpoint: Goal stop condition is satisfied. Recommended next goal is to wire real Supabase row-level security policies, connect live Supabase project credentials, create Stripe products/prices, and run a live test checkout in Stripe test mode.
- Assumptions: No live credentials are available in this repo; all live integrations remain env-gated and demo-safe.

## 2026-05-19 10:10:23 EDT

- What changed: Reframed `GOAL.md` around the user's corrected product direction: a salesperson-first Los Angeles taco stand and food truck prospecting engine with a map-first admin flow, Google Places discovery, manual lead entry, owner-contact workflow, private demo kits, and public directory as a secondary surface.
- Files changed: `GOAL.md`, `BUILD_LOG.md`.
- Tests/checks run: Not run; this checkpoint only updates the written build goal/spec before implementation.
- What passed: The new goal captures the map, scan, manual add, contact owner, dedupe, demo generation, and private-before-sale requirements.
- What failed: No implementation or validation has been run for the new milestone yet.
- Next checkpoint: Run `/goal Implement GOAL.md completely...` to build the map-first sales MVP and validate with lint, typecheck, build, and browser smoke tests.
- Assumptions: Google-sourced data remains live/attributed for admin/demo previews, while persisted merchant profiles remain manual, synthetic, or merchant-approved.

## 2026-05-19 10:22:06 EDT

- What changed: Implemented the first map-first sales MVP checkpoint. Added LA prospect city/query configuration, manual lead fields, demo-kit status/theme fields, contact history, mock Places results with map coordinates, a map-first `/admin`, a scan/manual-add `/admin/leads`, richer lead detail owner-contact workflow, private `/admin/leads/[id]/demo`, and a server-side Google Place photo proxy for private demo previews.
- Files changed: `src/lib/prospecting.ts`, `src/lib/leads.ts`, `src/lib/lead-display.ts`, `src/lib/google/places.ts`, `src/components/admin/prospect-map.tsx`, `src/app/admin/page.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/leads/page.tsx`, `src/app/admin/leads/actions.ts`, `src/app/admin/leads/[id]/page.tsx`, `src/app/admin/leads/[id]/demo/page.tsx`, `src/app/api/google/place-photo/route.ts`, `supabase/migrations/20260517000100_foundation_schema.sql`, `src/lib/database.types.ts`, `scripts/seed.sql`, `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`, then reran `npx tsc --noEmit` and `npm run lint`.
- What passed: ESLint passed; production build passed with new `/admin/leads/[id]/demo` and `/api/google/place-photo` routes; TypeScript passed after build regenerated Next route types.
- What failed: The first standalone TypeScript run saw stale `.next/types` route validators for the new routes. `npm run build` regenerated them, and the rerun passed.
- Next checkpoint: Start/reuse the dev server and browser-smoke-test `/admin`, `/admin/leads`, lead detail, private demo, public routes, and vendor route on desktop and mobile. Also continue Google Cloud sign-in only if the user completes the passkey challenge.
- Assumptions: Manual lead fields are salesperson-entered data and may be persisted; Google-sourced place details/photos remain live, attributed, and private to admin/demo surfaces.

## 2026-05-19 10:25:01 EDT

- What changed: Completed validation for the map-first sales MVP. Exercised the admin route, lead map, batch scan, manual lead creation, Contact Owner logging, private demo generation, public SGV routes, merchant spot page, and vendor dashboard in demo mode.
- Files changed: `BUILD_LOG.md` plus the implementation files listed in the previous checkpoint.
- Tests/checks run: `npm run lint`, `npm run build`, `npx tsc --noEmit`, `curl http://localhost:3000/admin/leads`, `curl http://localhost:3000/admin/leads/lead_mock_001/demo`, browser desktop smoke tests for `/admin`, `/admin/leads`, `/admin/leads/lead_mock_001`, `/admin/leads/lead_mock_001/demo`, `/`, `/sgv`, `/spot/el-pastor-oro`, and `/vendor`; browser mobile smoke tests at 390x844 for `/admin`, `/admin/leads`, `/admin/leads/lead_mock_001`, `/admin/leads/lead_mock_001/demo`, and `/vendor`; browser interaction tests for small batch scan, manual lead add, demo generation, and Contact Owner logging.
- What passed: Lint passed; production build passed; TypeScript passed; curl checks returned HTTP 200; browser checks found no app errors, console errors, or horizontal overflow; the scan saved/deduped 8 synthetic fallback results; manual lead creation redirected to the new lead; demo generation opened the private demo route; Contact Owner logging updated lead status/history.
- What failed: Google Cloud key setup could not complete because the account sign-in reached a passkey/security challenge that requires the user to act directly in Chrome.
- Next checkpoint: Add live credentials to `.env.local`, run a real Google Places scan, then add persistence/RLS policy coverage for the new manual/demo/contact lead fields in a live Supabase project.
- Assumptions: Demo-mode in-memory writes are acceptable for local sales demos; live Google keys should stay in `.env.local` and never be printed in chat or committed.

## 2026-05-19 10:40:49 EDT

- What changed: Created `architecture.md`, enabled Google Places API (New) in Google Cloud, created a local Google Maps/Places API key, saved it only in ignored `.env.local`, restarted the dev server, ran a real live El Monte taco truck scan, verified live Google attribution, generated a private demo for a live Google-sourced lead, verified the Google place photo proxy returned HTTP 200, and added Supabase RLS/helper policies covering manual leads, contact history, demo-kit status, merchant ownership, and public live merchant reads.
- Files changed: `architecture.md`, `README.md`, `supabase/migrations/20260517000100_foundation_schema.sql`, `.env.local` (ignored, not committed), `BUILD_LOG.md`.
- Tests/checks run: `npm run lint`, `npx tsc --noEmit`, `npm run build`, dev server restart with `.env.local`, browser live scan from `/admin/leads`, live lead detail verification, private demo generation, Google place photo proxy verification.
- What passed: Lint passed; TypeScript passed; production build passed; Google Places scan saved/deduped 10 real El Monte results with `mock=0`; live lead detail showed Google attribution and no mock warning; private demo route rendered a live Google-sourced lead; `/api/google/place-photo` returned HTTP 200 for the live place photo.
- What failed: The Google API key appeared in the Google Cloud onboarding dialog while being created; it was saved to `.env.local` and remains ignored by git. The user already said they will rotate it later.
- Next checkpoint: Commit and push the repo to `git@github.com:jacobbrass75-commits/tacolink.git`, then rotate/restrict the Google key and connect live Supabase credentials when ready.
- Assumptions: The created Google key is temporary for local validation and should be rotated/restricted before production use.

## 2026-05-19 10:43:28 EDT

- What changed: Ran the final pre-commit audit. Confirmed `.env.local` is ignored, `.env.example` is staged, and no staged/source candidate contains a Google API key pattern.
- Files changed: `BUILD_LOG.md`.
- Tests/checks run: `git status --short --branch`, `git diff --cached --name-only`, `git check-ignore -v .env.local .env.example tsconfig.tsbuildinfo .next node_modules`, secret-pattern scan for `AIza...`, `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- What passed: Secret-pattern scan returned no matches in tracked-source candidates; lint passed; TypeScript passed; production build passed.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Commit all staged source/docs/schema files and push `main` to `git@github.com:jacobbrass75-commits/tacolink.git`.
- Assumptions: `.env.local` remains local-only and should be rotated/restricted before production.

## 2026-05-19 10:45:52 EDT

- What changed: Committed the repository and pushed `main` to `git@github.com:jacobbrass75-commits/tacolink.git`.
- Files changed: `BUILD_LOG.md`.
- Tests/checks run: `git commit -m "Build TacoTech LA prospecting MVP"`, `git remote add origin git@github.com:jacobbrass75-commits/tacolink.git`, `git push -u origin main`.
- What passed: Root commit was created and `main` was pushed to GitHub with upstream tracking.
- What failed: Nothing in this checkpoint.
- Next checkpoint: Push this final build-log checkpoint, then rotate/restrict the temporary Google key and configure live Supabase credentials when ready.
- Assumptions: The pushed repo intentionally excludes `.env.local`; live keys remain local only.
