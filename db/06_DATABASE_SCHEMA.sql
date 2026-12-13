-- 06 — NEON POSTGRES SCHEMA (mirror this exactly in Drizzle: src/db/schema.ts)
-- Run once in the Neon SQL editor, or let `drizzle-kit push` create it from the Drizzle schema.

create extension if not exists "pgcrypto";

-- ───────────── Releases (discography) ─────────────
create table if not exists releases (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  title           text not null,
  type            text not null default 'single' check (type in ('single','ep','album','cover','video')),
  release_date    date,                       -- null = date TBA
  is_upcoming     boolean not null default false,
  is_featured     boolean not null default false,
  cover_url       text,
  youtube_id      text,
  spotify_url     text,
  apple_url       text,
  youtube_music_url text,
  deezer_url      text,
  tidal_url       text,
  amazon_url      text, 
  soundcloud_url  text,
  audiomack_url   text,
  presave_url     text,
  credits         jsonb default '{}'::jsonb,  -- {"written":"Guy Tyson","arranged":"Guy Tyson",...}
  description     jsonb default '{}'::jsonb,  -- {"fr":"...","ht":"...","en":"...","es":"..."}
  sort_order      int not null default 0,
  created_at      timestamptz not null default now()
);

-- ───────────── Shows ─────────────
create table if not exists shows (
  id           uuid primary key default gen_random_uuid(),
  starts_at    timestamptz not null,
  venue        text not null,
  city         text not null,
  country      text not null,
  ticket_url   text,
  status       text not null default 'on_sale' check (status in ('on_sale','sold_out','free','cancelled')),
  is_published boolean not null default true,
  created_at   timestamptz not null default now()
);
create index if not exists shows_starts_at_idx on shows (starts_at);

-- ───────────── Booking requests ─────────────
create table if not exists booking_requests (
  id                 uuid primary key default gen_random_uuid(),
  public_token       text unique not null,          -- used in /booking/pay/[token]
  status             text not null default 'new'
                     check (status in ('new','in_review','quoted','deposit_paid','balance_paid','completed','declined','expired','cancelled')),
  locale             text not null default 'fr' check (locale in ('fr','ht','en','es')),
  -- event
  event_type         text not null,
  event_date         date not null,
  start_time         text,
  venue_name         text,
  city               text not null,
  country            text not null,
  attendance_range   text,
  setting            text check (setting in ('indoor','outdoor')),
  -- performance & budget
  performance_format text not null,                 -- solo_tracks | acoustic | full_band
  set_length_min     int,
  budget_amount      numeric(12,2) not null,
  budget_currency    text not null default 'USD',
  included           text[] default '{}',
  message            text,
  -- contact
  contact_name       text not null,
  organization       text,
  email              text not null,
  phone              text,
  referral_source    text,
  ip_hash            text,                          -- for rate limiting, never store raw IP
  -- negotiation
  agreed_fee_cents   int,
  currency           text default 'USD',
  deposit_cents      int,
  balance_cents      int,
  balance_enabled    boolean not null default false,
  admin_notes        text,
  quoted_at          timestamptz,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists booking_status_idx on booking_requests (status);
create index if not exists booking_created_idx on booking_requests (created_at desc);

-- ───────────── Payments ─────────────
create table if not exists payments (
  id                 uuid primary key default gen_random_uuid(),
  booking_id         uuid not null references booking_requests(id) on delete cascade,
  kind               text not null check (kind in ('deposit','balance')),
  method             text not null default 'stripe' check (method in ('stripe','offline')),
  offline_method     text,                          -- cash | zelle | cashapp | moncash | wire | other
  reference          text,
  amount_cents       int not null,
  currency           text not null default 'USD',
  stripe_session_id  text unique,
  stripe_payment_intent text,
  paid_at            timestamptz not null default now()
);

-- ───────────── Newsletter ─────────────
create table if not exists subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text unique not null,
  locale     text not null default 'fr',
  city       text,
  source     text default 'site',
  created_at timestamptz not null default now()
);

-- ───────────── Seed ─────────────
insert into releases (slug, title, type, release_date, is_upcoming, is_featured, youtube_id, sort_order) values
  ('my-baby-man',         'My Baby Man',          'single', null,         true,  true,  null,          100),
  ('map-deplimen-w',      'MAP DEPLIMEN''W',      'single', '2026-11-27', false, true,  null,          90),
  ('bra-ouve',            'Bra ouvè',             'single', '2023-03-07', false, false, null,          80),
  ('gade-pa-boule-je',    'Gade pa boule je',     'single', '2020-03-07', false, false, null,          70),
  ('lanmou-fem-san-wont', 'Lanmou fèm san wont',  'single', '2017-10-03', false, false, '4tdHjr_JbQQ', 60),
  ('nwel-gou-fyel',       'Nwèl gou fyèl',        'single', '2016-12-17', false, false, null,          50),
  ('nan-lari-a',          'Nan lari a',           'single', '2013-09-23', false, false, null,          40),
  ('hero-adaptation',     'Hero (Kreyòl / English)', 'cover', null,       false, false, null,          30)
on conflict (slug) do nothing;
