# TacoTech LA Architecture

## Product Shape

TacoTech LA is a salesperson-first prospecting and demo-generation system for Los Angeles taco stands and food trucks.

The app is not primarily a consumer taco directory. The public directory is a supporting lead magnet. The core operator workflow is:

1. Scan Los Angeles city/query buckets for taco stands and taco trucks.
2. Review prospects on an internal map.
3. Add missing field finds manually.
4. Score leads, log owner contact attempts, and schedule follow-up.
5. Generate a private demo kit showing the vendor what they could buy.
6. Convert signed vendors into merchant-approved microsites and SaaS plans.

## Runtime Stack

- Framework: Next.js App Router with TypeScript.
- Styling: Tailwind CSS and local shadcn-style UI primitives.
- Database: Supabase Postgres.
- Auth: Supabase Auth with demo fallback when env vars are missing.
- Storage: Supabase Storage is planned for merchant-approved photos.
- Maps and places: Google Places API server-side only.
- Payments: Stripe Billing scaffolding.
- SMS/email: Twilio and Resend placeholders.
- Hosting target: Vercel.

## Main Route Groups

### Public

- `/`: Landing page for taco fans and vendors.
- `/sgv`: Secondary public directory using claimed or seed merchant-approved data.
- `/city/[slug]`: City guide pages.
- `/spot/[merchantSlug]`: Merchant-approved public microsites.
- `/claim`: Vendor claim form.

Public pages must not publish unclaimed Google-sourced leads.

### Admin Sales OS

- `/admin`: Sales dashboard with lead-map summary.
- `/admin/leads`: Map-first lead finder, scan controls, manual lead entry, lead list, and pipeline.
- `/admin/leads/[id]`: Lead workspace with live preview, stored lead record, scoring, owner contact, and demo controls.
- `/admin/leads/[id]/demo`: Private sales demo kit.
- `/admin/merchants`: Merchant management.

### Vendor

- `/vendor`: Vendor dashboard.
- `/vendor/profile`: Business profile editor.
- `/vendor/menu`: Menu builder.
- `/vendor/photos`: Merchant-approved photo workflow.
- `/vendor/preview`: Microsite preview.
- `/vendor/orders`: Orders and catering queue.
- `/vendor/billing`: Stripe Billing surface.

## Data Boundaries

### Google-Sourced Leads

For unclaimed Google-sourced leads, the app stores only:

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
- `contact_history`
- `demo_status`
- `demo_theme`
- `demo_generated_at`
- `created_at`

The app does not persist Google-derived business names, addresses, ratings, reviews, photos, phone numbers, websites, or hours on unclaimed Google leads.

Live Google details are fetched server-side for internal admin review and private demos. Any Google display surface should show attribution. Live Google photos route through `/api/google/place-photo` and are not cached as merchant-owned assets.

### Manual Leads

Manual leads may store salesperson-entered data because it is not copied from Google:

- `manual_business_name`
- `manual_location_label`
- `manual_phone`
- `manual_instagram_url`
- `manual_contact_hint`
- `manual_vendor_type`
- `manual_latitude`
- `manual_longitude`

Manual data should still be treated as internal sales data until the vendor approves public content.

### Merchant Profiles

Merchant records are permanent public/business data only after vendor approval or direct manual entry. They can store:

- approved business name and description
- phone/email/address/service area
- menu items
- merchant-approved photos
- social links
- ordering/payment/catering settings
- plan and subscription state

## Lead Discovery

Discovery is driven by city/query combinations configured in `src/lib/prospecting.ts`.

Useful query patterns include:

- `taco stand in {city} CA`
- `taco truck in {city} CA`
- `street tacos in {city} CA`
- `late night taco truck in {city} CA`
- `birria tacos in {city} CA`
- `tacos al pastor in {city} CA`
- `tacos estilo Tijuana in {city} CA`
- `taquero catering in {city} CA`

When `GOOGLE_PLACES_API_KEY` is missing, `src/lib/google/places.ts` returns synthetic fallback results with realistic coordinates so the sales demo still works.

Google-sourced lead deduplication uses `google_place_id`. Manual leads are separate because they may not have a Google place ID.

## Demo Kit

The private demo kit is intentionally sales-oriented. It shows:

- mobile website mockup
- digital menu
- QR menu concept
- ordering link/page concept
- catering request form
- review QR prompt
- SMS signup concept
- simple analytics/report concept

Demo themes live in `src/lib/prospecting.ts`:

- late-night street stand
- birria specialist
- taco truck
- family taqueria
- catering-focused taquero
- Tijuana-style stand

The system infers a suggested theme from search query, manual vendor type, and score reasons, but the salesperson can override it.

## Supabase Model

Core tables:

- `users`: app roles for admin and merchant.
- `leads`: compliant prospect records, manual lead fields, contact history, and demo kit status.
- `merchants`: vendor-approved business profiles.
- `menus` and `menu_items`: bilingual digital menu data.
- `merchant_photos`: approved photo gallery.
- `orders`: simple order queue.
- `catering_requests`: catering lead capture.
- `qr_codes`: QR destination records.
- `campaigns`: SMS/email/Instagram campaign planning.
- `subscriptions`: Stripe subscription state.

The service role client is used for trusted server actions. Browser/client access should rely on Supabase RLS policies.

## RLS Posture

The migration enables row-level security and helper functions:

- admins can manage sales data, including leads, manual lead fields, contact history, and demo statuses
- merchants can read and edit their own merchant profile-related data
- public read access is limited to live claimed merchant profiles and their active public menu/photo surfaces
- service role remains available for server-only trusted workflows

## Environment Variables

Required for local demo:

- `NEXT_PUBLIC_SITE_URL`

Optional live integrations:

- `GOOGLE_PLACES_API_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_STARTER_PRICE_ID`
- `STRIPE_GROWTH_PRICE_ID`
- `STRIPE_PRO_PRICE_ID`
- `RESEND_API_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- analytics keys

Secrets belong in `.env.local`, never in source control.

## Validation Loop

Before shipping a checkpoint:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Then smoke test:

- `/admin`
- `/admin/leads`
- one lead detail route
- one private demo route
- `/`
- `/sgv`
- one `/spot/[merchantSlug]`
- `/vendor`

For frontend changes, check desktop and mobile layouts for blank states, console errors, horizontal overflow, and unusable map/detail interactions.
