-- TacoTech LA synthetic seed data.
-- Merchant records below are demo merchant-approved data, not copied Google data.

insert into public.users (id, email, role)
values
  ('10000000-0000-4000-8000-000000000001', 'admin@tacotech.test', 'admin'),
  ('10000000-0000-4000-8000-000000000002', 'owner@elpastororo.test', 'merchant')
on conflict (id) do update
set email = excluded.email,
    role = excluded.role;

insert into public.leads (
  id,
  google_place_id,
  source,
  search_query,
  city_bucket,
  lead_status,
  internal_notes,
  last_contacted_at,
  next_follow_up_at,
  lead_score,
  score_reasons,
  contact_history,
  manual_business_name,
  manual_location_label,
  manual_vendor_type,
  manual_latitude,
  manual_longitude,
  demo_status,
  demo_theme,
  demo_generated_at
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    'mock-place-sgv-001',
    'google_places_text_search',
    'street tacos in Alhambra CA',
    'Alhambra',
    'reviewed',
    'Synthetic lead. Do not store Google-derived name/address/rating/reviews/photos here.',
    null,
    '2026-05-21T17:00:00Z',
    82,
    array['No clear website', 'Catering potential', 'Owner-operated'],
    array['2026-05-17: Reviewed from synthetic Google Places fallback.'],
    null,
    null,
    null,
    null,
    null,
    'generated',
    'late_night_stand',
    '2026-05-17T19:00:00Z'
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    'mock-place-sgv-002',
    'google_places_text_search',
    'taco truck in El Monte CA',
    'El Monte',
    'contacted',
    'Synthetic prospect row used for CRM layout.',
    '2026-05-14T16:00:00Z',
    '2026-05-22T16:00:00Z',
    68,
    array['Late-night demand', 'Instagram presence'],
    array['2026-05-17: Logged phone outreach script for owner contact.'],
    null,
    null,
    null,
    null,
    null,
    'not_started',
    'taco_truck',
    null
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    null,
    'manual',
    'manual field find',
    'Boyle Heights',
    'new',
    'Manual lead from a drive-by note. This row intentionally stores only salesperson-entered details.',
    null,
    '2026-05-24T18:00:00Z',
    74,
    array['Food truck', 'Owner likely on-site', 'Catering angle'],
    array['2026-05-19: Added from field prospecting note.'],
    'Manual Boyle Heights taco truck',
    'Near Whittier Blvd and Soto St',
    'taco truck',
    34.023900,
    -118.205100,
    'not_started',
    'taco_truck',
    null
  )
on conflict (id) do update
set google_place_id = excluded.google_place_id,
    source = excluded.source,
    search_query = excluded.search_query,
    city_bucket = excluded.city_bucket,
    lead_status = excluded.lead_status,
    internal_notes = excluded.internal_notes,
    last_contacted_at = excluded.last_contacted_at,
    next_follow_up_at = excluded.next_follow_up_at,
    lead_score = excluded.lead_score,
    score_reasons = excluded.score_reasons,
    contact_history = excluded.contact_history,
    manual_business_name = excluded.manual_business_name,
    manual_location_label = excluded.manual_location_label,
    manual_vendor_type = excluded.manual_vendor_type,
    manual_latitude = excluded.manual_latitude,
    manual_longitude = excluded.manual_longitude,
    demo_status = excluded.demo_status,
    demo_theme = excluded.demo_theme,
    demo_generated_at = excluded.demo_generated_at;

insert into public.merchants (
  id,
  owner_user_id,
  lead_id,
  slug,
  business_name,
  public_description,
  public_description_es,
  phone,
  email,
  address_line,
  city,
  service_area,
  instagram_url,
  tiktok_url,
  ordering_link,
  payment_link,
  catering_available,
  catering_modes,
  sms_keyword,
  weekly_special,
  hero_image_url,
  google_place_id,
  yelp_business_id,
  is_claimed,
  plan,
  status
)
values
  (
    '30000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000002',
    null,
    'el-pastor-oro',
    'El Pastor Oro',
    'Merchant-approved demo profile for trompo pastor, grilled onions, and party trays.',
    'Perfil demo aprobado por el comerciante para pastor de trompo, cebollitas asadas y charolas para eventos.',
    '+1-626-555-0198',
    'hola@elpastororo.test',
    'Merchant-approved demo address, Alhambra, CA',
    'Alhambra',
    'Alhambra, Monterey Park, San Gabriel',
    'https://instagram.com/elpastororo-demo',
    null,
    'https://tacotech.test/spot/el-pastor-oro#order',
    null,
    true,
    array['Taco bar', 'Tray pickup'],
    'TACOS',
    '3 tacos + agua fresca special',
    'https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1400&q=85',
    null,
    null,
    true,
    'growth',
    'live'
  )
on conflict (id) do update
set owner_user_id = excluded.owner_user_id,
    lead_id = excluded.lead_id,
    slug = excluded.slug,
    business_name = excluded.business_name,
    public_description = excluded.public_description,
    public_description_es = excluded.public_description_es,
    phone = excluded.phone,
    email = excluded.email,
    address_line = excluded.address_line,
    city = excluded.city,
    service_area = excluded.service_area,
    instagram_url = excluded.instagram_url,
    tiktok_url = excluded.tiktok_url,
    ordering_link = excluded.ordering_link,
    payment_link = excluded.payment_link,
    catering_available = excluded.catering_available,
    catering_modes = excluded.catering_modes,
    sms_keyword = excluded.sms_keyword,
    weekly_special = excluded.weekly_special,
    hero_image_url = excluded.hero_image_url,
    google_place_id = excluded.google_place_id,
    yelp_business_id = excluded.yelp_business_id,
    is_claimed = excluded.is_claimed,
    plan = excluded.plan,
    status = excluded.status;

insert into public.menus (id, merchant_id, title, language, is_active)
values
  ('40000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000001', 'Main Menu', 'en', true),
  ('40000000-0000-4000-8000-000000000002', '30000000-0000-4000-8000-000000000001', 'Menu Principal', 'es', true)
on conflict (id) do update
set title = excluded.title,
    language = excluded.language,
    is_active = excluded.is_active;

insert into public.menu_items (id, menu_id, category, name, description, price, image_url, is_available)
values
  (
    '50000000-0000-4000-8000-000000000001',
    '40000000-0000-4000-8000-000000000001',
    'Tacos',
    'Trompo Pastor Taco',
    'Marinated pork, pineapple, onion, cilantro, house salsa.',
    3.25,
    null,
    true
  ),
  (
    '50000000-0000-4000-8000-000000000002',
    '40000000-0000-4000-8000-000000000001',
    'Catering',
    'Pastor Party Tray',
    'Taco tray for 12-15 guests with tortillas and salsas.',
    96.00,
    null,
    true
  ),
  (
    '50000000-0000-4000-8000-000000000003',
    '40000000-0000-4000-8000-000000000002',
    'Tacos',
    'Taco de Pastor',
    'Puerco adobado, pina, cebolla, cilantro y salsa de la casa.',
    3.25,
    null,
    true
  )
on conflict (id) do update
set category = excluded.category,
    name = excluded.name,
    description = excluded.description,
    price = excluded.price,
    image_url = excluded.image_url,
    is_available = excluded.is_available;

insert into public.merchant_photos (id, merchant_id, image_url, caption, sort_order)
values
  (
    '60000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'https://images.example.test/tacotech/el-pastor-oro-hero.jpg',
    'Merchant-approved hero photo placeholder.',
    1
  )
on conflict (id) do update
set image_url = excluded.image_url,
    caption = excluded.caption,
    sort_order = excluded.sort_order;

insert into public.orders (
  id,
  merchant_id,
  customer_name,
  customer_phone,
  items_json,
  total_estimate,
  status,
  payment_status
)
values
  (
    '70000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'Ana M.',
    '+1-626-555-0141',
    '[{"name":"Trompo Pastor Taco","quantity":6,"price":3.25}]',
    19.50,
    'new',
    'unpaid'
  )
on conflict (id) do update
set customer_name = excluded.customer_name,
    customer_phone = excluded.customer_phone,
    items_json = excluded.items_json,
    total_estimate = excluded.total_estimate,
    status = excluded.status,
    payment_status = excluded.payment_status;

insert into public.catering_requests (
  id,
  merchant_id,
  customer_name,
  customer_phone,
  event_date,
  guest_count,
  message,
  status
)
values
  (
    '80000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'Miguel R.',
    '+1-626-555-0188',
    '2026-06-07',
    75,
    'Corporate lunch taco bar. Needs callback after 3 PM.',
    'new'
  )
on conflict (id) do update
set customer_name = excluded.customer_name,
    customer_phone = excluded.customer_phone,
    event_date = excluded.event_date,
    guest_count = excluded.guest_count,
    message = excluded.message,
    status = excluded.status;

insert into public.qr_codes (id, merchant_id, qr_type, destination_url, image_url)
values
  (
    '90000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'menu',
    'https://tacotech.test/spot/el-pastor-oro',
    null
  ),
  (
    '90000000-0000-4000-8000-000000000002',
    '30000000-0000-4000-8000-000000000001',
    'catering',
    'https://tacotech.test/spot/el-pastor-oro#catering',
    null
  )
on conflict (id) do update
set qr_type = excluded.qr_type,
    destination_url = excluded.destination_url,
    image_url = excluded.image_url;

insert into public.campaigns (id, merchant_id, title, message, channel, sent_at)
values
  (
    'a0000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'Weekend pastor special',
    'Tonight only: 3 tacos + agua fresca special.',
    'sms',
    null
  )
on conflict (id) do update
set title = excluded.title,
    message = excluded.message,
    channel = excluded.channel,
    sent_at = excluded.sent_at;

insert into public.subscriptions (
  id,
  merchant_id,
  stripe_customer_id,
  stripe_subscription_id,
  plan,
  status
)
values
  (
    'b0000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    'cus_synthetic_demo',
    'sub_synthetic_demo',
    'growth',
    'active'
  )
on conflict (id) do update
set stripe_customer_id = excluded.stripe_customer_id,
    stripe_subscription_id = excluded.stripe_subscription_id,
    plan = excluded.plan,
    status = excluded.status;
