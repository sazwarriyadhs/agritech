-- NUSA DHIPA partnership inquiries
-- Run this migration in the Supabase SQL Editor before enabling the form.

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  job_title text not null default '',
  organization text not null check (char_length(organization) between 2 and 160),
  email text not null,
  phone text not null,
  country text not null,
  city text not null default '',
  collaboration_type text not null,
  sector text not null,
  project_name text not null default '',
  message text not null check (char_length(message) between 20 and 3000),
  budget_range text not null default '',
  timeline text not null,
  contact_preference text not null default 'Email',
  consent boolean not null check (consent = true),
  source text not null default 'website_contact_form',
  status text not null default 'new' check (status in ('new','reviewing','contacted','qualified','closed','spam')),
  internal_notes text not null default ''
);

create index if not exists partnership_inquiries_created_at_idx
  on public.partnership_inquiries (created_at desc);
create index if not exists partnership_inquiries_status_idx
  on public.partnership_inquiries (status, created_at desc);

alter table public.partnership_inquiries enable row level security;
alter table public.partnership_inquiries force row level security;
-- No anon/authenticated policies: only the server-side service role can write/read.
revoke all on public.partnership_inquiries from anon, authenticated;
grant all on public.partnership_inquiries to service_role;

create table if not exists public.partnership_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.partnership_rate_limits enable row level security;
alter table public.partnership_rate_limits force row level security;
revoke all on public.partnership_rate_limits from anon, authenticated;
grant all on public.partnership_rate_limits to service_role;

create or replace function public.check_partnership_rate_limit(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  allowed boolean;
begin
  insert into public.partnership_rate_limits (ip_hash)
  values (p_ip_hash)
  on conflict (ip_hash) do update
    set request_count = case
          when public.partnership_rate_limits.window_started_at < now() - interval '1 hour' then 1
          else public.partnership_rate_limits.request_count + 1
        end,
        window_started_at = case
          when public.partnership_rate_limits.window_started_at < now() - interval '1 hour' then now()
          else public.partnership_rate_limits.window_started_at
        end,
        updated_at = now()
  returning request_count <= 5 into allowed;

  return allowed;
end;
$$;

revoke all on function public.check_partnership_rate_limit(text) from public, anon, authenticated;
grant execute on function public.check_partnership_rate_limit(text) to service_role;
