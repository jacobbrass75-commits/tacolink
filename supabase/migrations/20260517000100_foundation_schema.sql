-- TacoTech LA foundation schema.
-- Compliance rule: unclaimed leads store only google_place_id plus sales workflow metadata.

create extension if not exists pgcrypto;

create type public.user_role as enum ('admin', 'merchant');
create type public.lead_status as enum ('new', 'reviewed', 'contacted', 'interested', 'signed', 'rejected');
create type public.merchant_plan as enum ('starter', 'growth', 'pro');
create type public.merchant_status as enum ('draft', 'live', 'paused');
create type public.language_code as enum ('en', 'es');
create type public.order_status as enum ('new', 'accepted', 'completed', 'cancelled');
create type public.catering_request_status as enum ('new', 'reviewed', 'quoted', 'booked', 'completed', 'cancelled');
create type public.qr_type as enum ('menu', 'order', 'catering', 'review');
create type public.campaign_channel as enum ('sms', 'email', 'instagram');
create type public.subscription_status as enum ('trialing', 'active', 'past_due', 'canceled', 'incomplete');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role public.user_role not null default 'merchant',
  created_at timestamptz not null default now(),
  constraint users_email_shape check (position('@' in email) > 1)
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  google_place_id text,
  source text not null default 'google_places_text_search',
  search_query text not null,
  city_bucket text not null,
  lead_status public.lead_status not null default 'new',
  internal_notes text,
  last_contacted_at timestamptz,
  next_follow_up_at timestamptz,
  lead_score integer,
  score_reasons text[] not null default '{}',
  contact_history text[] not null default '{}',
  manual_business_name text,
  manual_location_label text,
  manual_phone text,
  manual_instagram_url text,
  manual_contact_hint text,
  manual_vendor_type text,
  manual_latitude numeric(9, 6),
  manual_longitude numeric(9, 6),
  demo_status text not null default 'not_started',
  demo_theme text not null default 'taco_truck',
  demo_generated_at timestamptz,
  created_at timestamptz not null default now(),
  constraint leads_source_nonempty check (length(trim(source)) > 0),
  constraint leads_city_nonempty check (length(trim(city_bucket)) > 0),
  constraint leads_score_range check (lead_score is null or (lead_score >= 0 and lead_score <= 100)),
  constraint leads_google_source_has_place_id check (
    source <> 'google_places_text_search' or google_place_id is not null
  ),
  constraint leads_manual_source_has_manual_name check (
    source <> 'manual' or manual_business_name is not null
  ),
  constraint leads_manual_latitude_range check (
    manual_latitude is null or (manual_latitude >= -90 and manual_latitude <= 90)
  ),
  constraint leads_manual_longitude_range check (
    manual_longitude is null or (manual_longitude >= -180 and manual_longitude <= 180)
  ),
  constraint leads_demo_status_value check (
    demo_status in ('not_started', 'generated', 'reviewed', 'ready_to_show')
  ),
  constraint leads_demo_theme_value check (
    demo_theme in (
      'late_night_stand',
      'birria_specialist',
      'taco_truck',
      'family_taqueria',
      'catering_taquero',
      'tijuana_style'
    )
  )
);

create table public.merchants (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid references public.users(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  slug text not null unique,
  business_name text not null,
  public_description text,
  public_description_es text,
  phone text,
  email text,
  address_line text,
  city text,
  service_area text,
  instagram_url text,
  tiktok_url text,
  ordering_link text,
  payment_link text,
  catering_available boolean not null default false,
  catering_modes text[] not null default '{}',
  sms_keyword text,
  weekly_special text,
  hero_image_url text,
  google_place_id text,
  yelp_business_id text,
  is_claimed boolean not null default false,
  plan public.merchant_plan not null default 'starter',
  status public.merchant_status not null default 'draft',
  created_at timestamptz not null default now(),
  constraint merchants_slug_shape check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table public.menus (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  title text not null,
  language public.language_code not null default 'en',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  menu_id uuid not null references public.menus(id) on delete cascade,
  category text not null,
  name text not null,
  description text,
  price numeric(10, 2) not null default 0,
  image_url text,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint menu_items_price_nonnegative check (price >= 0)
);

create table public.merchant_photos (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  items_json jsonb not null default '[]'::jsonb,
  total_estimate numeric(10, 2),
  status public.order_status not null default 'new',
  payment_status text not null default 'unpaid',
  created_at timestamptz not null default now(),
  constraint orders_total_nonnegative check (total_estimate is null or total_estimate >= 0),
  constraint orders_items_array check (jsonb_typeof(items_json) = 'array')
);

create table public.catering_requests (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  event_date date,
  guest_count integer,
  message text,
  status public.catering_request_status not null default 'new',
  created_at timestamptz not null default now(),
  constraint catering_guest_count_positive check (guest_count is null or guest_count > 0)
);

create table public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  qr_type public.qr_type not null,
  destination_url text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  title text not null,
  message text not null,
  channel public.campaign_channel not null,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text unique,
  plan public.merchant_plan not null,
  status public.subscription_status not null default 'incomplete',
  created_at timestamptz not null default now()
);

create index leads_status_idx on public.leads(lead_status);
create index leads_city_status_idx on public.leads(city_bucket, lead_status);
create unique index leads_google_place_id_idx
  on public.leads(google_place_id)
  where google_place_id is not null;
create index leads_demo_status_idx on public.leads(demo_status);
create index merchants_slug_idx on public.merchants(slug);
create index merchants_city_status_idx on public.merchants(city, status);
create index menus_merchant_language_idx on public.menus(merchant_id, language);
create index menu_items_menu_category_idx on public.menu_items(menu_id, category);
create index orders_merchant_status_idx on public.orders(merchant_id, status);
create index catering_requests_merchant_status_idx on public.catering_requests(merchant_id, status);
create index qr_codes_merchant_type_idx on public.qr_codes(merchant_id, qr_type);
create index campaigns_merchant_channel_idx on public.campaigns(merchant_id, channel);
create index subscriptions_merchant_status_idx on public.subscriptions(merchant_id, status);

-- Row-level security.
-- Server actions that use the service role bypass RLS; browser/client access is constrained below.

create or replace function public.current_app_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select u.role
  from public.users u
  where u.id = auth.uid()
     or u.email = (auth.jwt() ->> 'email')
  limit 1
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_app_role() = 'admin', false)
$$;

create or replace function public.owns_merchant(merchant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.merchants m
    where m.id = merchant_id
      and (
        m.owner_user_id = auth.uid()
        or exists (
          select 1
          from public.users u
          where u.id = m.owner_user_id
            and u.email = (auth.jwt() ->> 'email')
        )
      )
  )
$$;

alter table public.users enable row level security;
alter table public.leads enable row level security;
alter table public.merchants enable row level security;
alter table public.menus enable row level security;
alter table public.menu_items enable row level security;
alter table public.merchant_photos enable row level security;
alter table public.orders enable row level security;
alter table public.catering_requests enable row level security;
alter table public.qr_codes enable row level security;
alter table public.campaigns enable row level security;
alter table public.subscriptions enable row level security;

create policy users_read_self_or_admin
on public.users for select
using (public.is_admin() or id = auth.uid() or email = (auth.jwt() ->> 'email'));

create policy users_admin_manage
on public.users for all
using (public.is_admin())
with check (public.is_admin());

create policy leads_admin_manage
on public.leads for all
using (public.is_admin())
with check (public.is_admin());

create policy merchants_public_read_live
on public.merchants for select
using (status = 'live' and is_claimed = true);

create policy merchants_admin_manage
on public.merchants for all
using (public.is_admin())
with check (public.is_admin());

create policy merchants_owner_read
on public.merchants for select
using (public.owns_merchant(id));

create policy merchants_owner_update
on public.merchants for update
using (public.owns_merchant(id))
with check (public.owns_merchant(id));

create policy menus_public_read_live
on public.menus for select
using (
  is_active = true
  and exists (
    select 1
    from public.merchants m
    where m.id = menus.merchant_id
      and m.status = 'live'
      and m.is_claimed = true
  )
);

create policy menus_admin_manage
on public.menus for all
using (public.is_admin())
with check (public.is_admin());

create policy menus_owner_manage
on public.menus for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy menu_items_public_read_live
on public.menu_items for select
using (
  is_available = true
  and exists (
    select 1
    from public.menus mn
    join public.merchants m on m.id = mn.merchant_id
    where mn.id = menu_items.menu_id
      and mn.is_active = true
      and m.status = 'live'
      and m.is_claimed = true
  )
);

create policy menu_items_admin_manage
on public.menu_items for all
using (public.is_admin())
with check (public.is_admin());

create policy menu_items_owner_manage
on public.menu_items for all
using (
  exists (
    select 1
    from public.menus mn
    where mn.id = menu_items.menu_id
      and public.owns_merchant(mn.merchant_id)
  )
)
with check (
  exists (
    select 1
    from public.menus mn
    where mn.id = menu_items.menu_id
      and public.owns_merchant(mn.merchant_id)
  )
);

create policy merchant_photos_public_read_live
on public.merchant_photos for select
using (
  exists (
    select 1
    from public.merchants m
    where m.id = merchant_photos.merchant_id
      and m.status = 'live'
      and m.is_claimed = true
  )
);

create policy merchant_photos_admin_manage
on public.merchant_photos for all
using (public.is_admin())
with check (public.is_admin());

create policy merchant_photos_owner_manage
on public.merchant_photos for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy orders_admin_manage
on public.orders for all
using (public.is_admin())
with check (public.is_admin());

create policy orders_owner_manage
on public.orders for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy orders_public_create_for_live_merchants
on public.orders for insert
with check (
  exists (
    select 1
    from public.merchants m
    where m.id = orders.merchant_id
      and m.status = 'live'
      and m.is_claimed = true
  )
);

create policy catering_requests_admin_manage
on public.catering_requests for all
using (public.is_admin())
with check (public.is_admin());

create policy catering_requests_owner_manage
on public.catering_requests for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy catering_requests_public_create_for_live_merchants
on public.catering_requests for insert
with check (
  exists (
    select 1
    from public.merchants m
    where m.id = catering_requests.merchant_id
      and m.status = 'live'
      and m.is_claimed = true
      and m.catering_available = true
  )
);

create policy qr_codes_admin_manage
on public.qr_codes for all
using (public.is_admin())
with check (public.is_admin());

create policy qr_codes_owner_manage
on public.qr_codes for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy campaigns_admin_manage
on public.campaigns for all
using (public.is_admin())
with check (public.is_admin());

create policy campaigns_owner_manage
on public.campaigns for all
using (public.owns_merchant(merchant_id))
with check (public.owns_merchant(merchant_id));

create policy subscriptions_admin_manage
on public.subscriptions for all
using (public.is_admin())
with check (public.is_admin());

create policy subscriptions_owner_read
on public.subscriptions for select
using (public.owns_merchant(merchant_id));
