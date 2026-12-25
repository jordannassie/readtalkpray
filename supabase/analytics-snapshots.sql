-- Public GA4 snapshot row for /stats (payload written by an external refresher).
-- Safe to re-run.

create table if not exists public.site_analytics_snapshots (
  id text primary key,
  property_id text not null default '',
  measurement_id text not null default '',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_analytics_snapshots enable row level security;

revoke all on public.site_analytics_snapshots from anon, authenticated;
grant select on public.site_analytics_snapshots to anon, authenticated;
grant all on public.site_analytics_snapshots to service_role;

drop policy if exists "Public read site_analytics_snapshots" on public.site_analytics_snapshots;
create policy "Public read site_analytics_snapshots" on public.site_analytics_snapshots
  for select to anon, authenticated using (true);

-- Public-safe count of queued English calendar topics for /stats (no row leakage).
create or replace function public.rtp_queued_english_count()
returns bigint
language sql
stable
security definer
set search_path = public
as $$
  select count(*)::bigint
  from public.rtp_content_calendar
  where status = 'queued'
    and locale = 'en';
$$;

revoke all on function public.rtp_queued_english_count() from public;
grant execute on function public.rtp_queued_english_count() to anon, authenticated;
