# TacoTech LA Build Goal

## North Star

Build TacoTech LA into a salesperson-first prospecting and demo-generation engine for Los Angeles taco stands and food trucks.

The customer is the taco vendor, not the taco fan. The public directory is secondary. The primary product workflow is:

1. Find taco stands and taco trucks across Los Angeles.
2. Review them on a map.
3. Add missing leads manually.
4. Generate a private tech demo kit for each promising vendor.
5. Use that demo to sell website, QR menu, ordering, catering, review, SMS, and analytics services.

The paid product is still a monthly tech package for vendors, but the app should first help the salesperson identify leads and show each vendor what they could buy.

## Current Build State

The app already has a working Next.js SaaS demo foundation:

- Tailwind styling and app shell.
- Supabase schema/types and synthetic seed data.
- Public guide, city pages, claimed merchant spot pages, and claim form.
- Vendor dashboard, profile/menu/photos/preview/orders surfaces.
- Admin lead lookup and merchant management.
- Supabase Auth helpers, demo-mode fallback, Stripe Billing scaffolding, and plan gating.
- Production build, lint, and type checks have passed.

Continue from the current repo state. Do not restart unless the repo is truly unrecoverable.

## Product Reframe

Rework the next milestone around an internal map-first prospecting flow:

- The admin dashboard should open with a Los Angeles taco lead map.
- Pins should represent taco stand and taco truck prospects.
- The salesperson can click a pin, inspect live details, score the lead, add notes, and decide whether to build a demo.
- The salesperson can add a manual lead when Google misses a stand, truck, pop-up, or Instagram-only vendor.
- A scan button should run city/query discovery through Google Places when an API key exists and use synthetic fallback leads when it does not.
- The app must deduplicate leads by `google_place_id` when Google data is available.
- The public taco directory remains secondary and should only show claimed or merchant-approved/demo-safe data.

## Target Geography

Start broader than SGV: Los Angeles-area taco stands and food trucks.

Keep SGV as the first sales territory, but make the system support broader LA city/query buckets. Seed or configure the first discovery buckets around:

- Pasadena
- South Pasadena
- Alhambra
- Monterey Park
- San Gabriel
- Rosemead
- El Monte
- South El Monte
- Baldwin Park
- West Covina
- Covina
- Azusa
- Duarte
- Arcadia
- Monrovia
- Pomona
- La Puente
- East Los Angeles
- Boyle Heights
- Highland Park
- Lincoln Heights
- Downtown Los Angeles
- Koreatown
- South LA
- Huntington Park
- Bell
- Bell Gardens
- Cudahy
- Maywood
- Lynwood
- Compton
- Long Beach

Useful query patterns:

- `taco stand in {city} CA`
- `taco truck in {city} CA`
- `street tacos in {city} CA`
- `late night taco truck in {city} CA`
- `birria tacos in {city} CA`
- `tacos al pastor in {city} CA`
- `tacos estilo Tijuana in {city} CA`
- `taquero catering in {city} CA`

## Compliance Rules

Do not scrape Google.

For unclaimed leads, persist only sales/prospecting metadata:

- `google_place_id`
- `source`
- `search_query`
- `city_bucket`
- `lead_status`
- `internal_notes`
- `last_contacted_at`
- `next_follow_up_at`
- `lead_score`
- `score_reasons`
- `created_at`
- manually entered non-Google fields for manual leads, clearly marked as manual

For Google-sourced leads, do not persist Google-derived:

- business name
- address
- rating
- reviews
- photos
- phone number
- website
- hours

Google details may be fetched live server-side for internal review and private sales demos with Google attribution. Do not treat live Google data as merchant-approved profile data. Public merchant pages must use merchant-approved, manually entered, or synthetic demo-safe data.

For private demos, it is acceptable to show live Google Place details/photos with attribution when an API key exists, but the app should clearly separate:

- live Google-sourced preview data
- manually entered salesperson notes
- merchant-approved profile data

## Immediate Milestone

Ship a stable map-first sales MVP.

### Admin Map

Build or refactor `/admin` and `/admin/leads` around:

- Los Angeles taco lead map.
- Pins for taco stands and food trucks.
- Lead list beside/below the map for mobile.
- City/query scan controls.
- Manual lead add form.
- Deduplication by `google_place_id`.
- Lead detail drawer or page.
- Status, score, notes, and next follow-up.
- Summary cards: found leads, reviewed leads, demos ready, follow-ups due.

### Discovery

Discovery should:

- Use Google Places Text Search server-side when `GOOGLE_PLACES_API_KEY` exists.
- Use a mock/synthetic fallback when the API key is missing.
- Save only compliant lead fields for Google-sourced results.
- Allow manual leads for taco stands, taco trucks, pop-ups, Instagram-only vendors, and in-person finds.
- Support scan buttons for one city/query and a small batch scan for multiple city/query combinations.

### Owner Contact

Add a simple `Contact Owner` workflow:

- Store contact attempts as internal sales notes or a lightweight contact-history model.
- Provide editable outreach copy in English and Spanish.
- Include a checklist to help find the owner without scraping: call listed number, visit stand, check vendor signage, check Instagram bio, ask for manager/owner.
- Do not automate spam.

### Private Demo Kit

Add a private demo-generation flow from a lead:

- `Generate Demo` button on lead detail.
- Demo kit status: not started, generated, reviewed, ready to show.
- Private demo route or admin-only preview surface.
- Demo kit should show what the vendor could buy:
  - mobile mock website
  - digital menu
  - QR menu
  - ordering link/page concept
  - catering request form
  - review prompt/QR concept
  - SMS signup concept
  - simple analytics/report concept
- Use theme options to make demos feel less identical:
  - late-night street stand
  - birria specialist
  - taco truck
  - family taqueria
  - catering-focused taquero
  - Tijuana-style stand
- Infer a suggested theme from query/city/manual tags where practical, but allow salesperson override.
- Keep brand kit as a later option, but leave placeholders for colors, logo, hero image, and CTA focus.

### Public And Vendor Areas

Keep existing public and vendor routes working:

- `/`
- `/sgv`
- `/city/[slug]`
- `/spot/[merchantSlug]`
- `/claim`
- `/vendor`
- `/vendor/profile`
- `/vendor/menu`
- `/vendor/photos`
- `/vendor/preview`
- `/vendor/orders`
- `/vendor/billing`

The public directory should stay secondary and should not show unclaimed Google-sourced leads as public merchant profiles.

## Design Standard

The app should feel like a field sales operating system for LA taco vendor acquisition:

- map-first
- fast lead review
- mobile-friendly for driving/walking prospecting
- clear pin/list/detail interaction
- warm LA taco identity without making every generated demo look identical
- high-contrast sales actions: scan, add manual lead, contact owner, generate demo, mark follow-up
- bilingual-ready English/Spanish copy

## Business Priorities

Prioritize features that help close vendors:

1. Finding real stands and trucks.
2. Building a useful private demo quickly.
3. Showing the vendor QR menus, ordering, catering, and SMS/customer-list value.
4. Contacting the owner and tracking follow-up.
5. Avoiding duplicate leads.
6. Keeping Google-derived data out of permanent merchant profiles until manually confirmed or merchant-approved.

## Validation

Run after each implementation checkpoint:

- `npm run lint`
- `npx tsc --noEmit` or the repo typecheck script if present
- `npm run build`
- Start or reuse the dev server
- Browser smoke test:
  - `/admin`
  - `/admin/leads`
  - a lead detail/demo flow
  - `/`
  - `/sgv`
  - one `/spot/[merchantSlug]`
  - `/vendor`

Check desktop and mobile layouts for obvious breakage, console errors, blank maps, unusable drawers, or horizontal overflow.

## Progress Log

Maintain `BUILD_LOG.md`. After every checkpoint, append:

- Timestamp
- What changed
- Files changed
- Tests/checks run
- What passed
- What failed
- Next checkpoint
- Any assumptions

## Stop Condition

Stop only when:

- The app builds successfully.
- The main routes render.
- The admin map-first lead workflow works in demo mode without API keys.
- Google Places discovery works behind env vars or has a safe mock fallback.
- Leads deduplicate by `google_place_id`.
- Manual leads can be added.
- A salesperson can generate and view a private demo kit for a lead.
- Existing public/vendor routes are not broken.
- `BUILD_LOG.md` is updated.
- The final summary includes changed files, passing commands, missing credentials, and the next recommended goal.
