-- SolarBoli pilot lead-capture schema for Supabase
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.buyer_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  area text not null,
  house_type text not null,
  roof_type text not null,
  usable_roof_area_sqft numeric,
  usable_roof_not_sure boolean not null default false,
  roof_ownership_confirmed boolean not null,
  monthly_bill_pkr integer not null,
  sanctioned_load_kw numeric,
  sanctioned_load_not_sure boolean not null default false,
  system_type text not null,
  budget_band text not null,
  financing_interest boolean not null,
  timing text not null,
  whatsapp text not null,
  consent_given boolean not null,
  estimator_suggested_kw text
);

alter table public.buyer_requests enable row level security;

create table if not exists public.installer_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null,
  contact_name text not null,
  whatsapp text not null,
  aedb_class text not null,
  pec_engineer boolean not null,
  areas_served text not null,
  monthly_installs integer not null,
  notes text,
  consent_given boolean not null
);

alter table public.installer_applications enable row level security;
