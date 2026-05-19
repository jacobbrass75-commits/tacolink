# TacoTech LA

Map-first sales MVP for finding Los Angeles taco stands and food trucks,
generating private demo kits, and selling vendor tech packages.

## What is built

- Next.js, TypeScript, Tailwind, shadcn-style local UI components.
- Public landing page, SGV directory, city pages, claimed merchant spot pages, and claim form.
- Admin dashboard with a Los Angeles taco prospect map, Google Places scanning,
  manual lead entry, owner-contact logging, lead scoring, and private demo kits.
- Vendor dashboard, bilingual menu builder, incoming order/catering queue, and QR code generator.
- Supabase Auth entrypoint with demo fallback when credentials are missing.
- Stripe Billing checkout, portal, webhook scaffolding, and plan-gated vendor tools.
- Supabase migration, TypeScript database types, and synthetic seed SQL.

## Compliance model

Google-sourced unclaimed leads store only:

- `google_place_id`
- `source`
- `search_query`
- `city_bucket`
- `lead_status`
- internal notes, contact history, scores, demo status/theme, and outreach timestamps

Google display data is fetched live in admin views when `GOOGLE_PLACES_API_KEY` is configured. Public directory pages use merchant-approved seed data only.
Manual leads may store salesperson-entered names, locations, phone numbers,
Instagram URLs, and contact hints because they are not copied from Google.

See `architecture.md` for the full data-boundary and RLS model.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add `GOOGLE_PLACES_API_KEY` only to `.env.local`. The app runs with synthetic fallback data if it is missing.

For live SaaS mode, also configure Supabase and Stripe:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
STRIPE_STARTER_PRICE_ID
STRIPE_GROWTH_PRICE_ID
STRIPE_PRO_PRICE_ID
```

Without those keys, auth, vendor saves, and billing actions stay in demo mode
and do not block local presentation.

## Database

Apply the schema in:

```text
supabase/migrations/20260517000100_foundation_schema.sql
```

Then seed synthetic demo data from:

```text
scripts/seed.sql
```
