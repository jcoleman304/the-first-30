-- The First 30 — initial schema.
-- Safety invariants (spec §2, §7):
--   * RLS on EVERY user-content table, enforcing auth.uid() = user_id.
--   * NO tables for posts, comments, messages, connections, or any user-to-user data.
--   * Static content tables are readable by authenticated users, writable only by service role.
-- Supabase provides encryption in transit and at rest by default.

-- ---------------------------------------------------------------------------
-- USER DATA
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  clean_date          date,
  current_program_day int         not null default 1,
  age_confirmed       boolean     not null default false,
  terms_accepted_at   timestamptz,
  reminder_pref       text        not null default 'email'
                        check (reminder_pref in ('email', 'none')),
  created_at          timestamptz not null default now()
);

create table if not exists public.journal_entries (
  id         uuid        primary key default gen_random_uuid(),
  user_id    uuid        not null references auth.users (id) on delete cascade,
  content    text        not null,
  created_at timestamptz not null default now()
);
create index if not exists journal_entries_user_created_idx
  on public.journal_entries (user_id, created_at desc);

create table if not exists public.evening_inventory (
  id         uuid        primary key default gen_random_uuid(),
  user_id    uuid        not null references auth.users (id) on delete cascade,
  entry_date date        not null,
  responses  jsonb       not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, entry_date)
);
create index if not exists evening_inventory_user_date_idx
  on public.evening_inventory (user_id, entry_date desc);

create table if not exists public.daily_progress (
  id           uuid        primary key default gen_random_uuid(),
  user_id      uuid        not null references auth.users (id) on delete cascade,
  program_day  int         not null,
  completed_at timestamptz not null default now(),
  unique (user_id, program_day)
);

-- ---------------------------------------------------------------------------
-- STATIC CONTENT (no user_id; read-only to authenticated users)
-- ---------------------------------------------------------------------------

create table if not exists public.program_content (
  day_number int  primary key check (day_number between 1 and 30),
  phase      text not null,
  title      text not null,
  body_text  text not null,
  audio_path text
);

create table if not exists public.milestone_content (
  day_number int  primary key check (day_number in (7, 14, 21, 30)),
  title      text not null,
  body_text  text not null,
  audio_path text
);

create table if not exists public.emergency_content (
  key        text primary key check (key in ('immediate', 'path1', 'path3', 'followup')),
  title      text not null,
  body_text  text not null,
  audio_path text
);

create table if not exists public.story_content (
  chapter_order int     primary key,
  title         text    not null,
  audio_path    text,
  is_sensitive  boolean not null default false
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------

alter table public.profiles          enable row level security;
alter table public.journal_entries   enable row level security;
alter table public.evening_inventory enable row level security;
alter table public.daily_progress    enable row level security;
alter table public.program_content   enable row level security;
alter table public.milestone_content enable row level security;
alter table public.emergency_content enable row level security;
alter table public.story_content     enable row level security;

-- Per-user data: a user can only ever see and write their own rows.
-- (own_select / own_insert / own_update / own_delete for each table.)

create policy profiles_select on public.profiles
  for select using (auth.uid() = id);
create policy profiles_insert on public.profiles
  for insert with check (auth.uid() = id);
create policy profiles_update on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy profiles_delete on public.profiles
  for delete using (auth.uid() = id);

create policy journal_select on public.journal_entries
  for select using (auth.uid() = user_id);
create policy journal_insert on public.journal_entries
  for insert with check (auth.uid() = user_id);
create policy journal_update on public.journal_entries
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy journal_delete on public.journal_entries
  for delete using (auth.uid() = user_id);

create policy inventory_select on public.evening_inventory
  for select using (auth.uid() = user_id);
create policy inventory_insert on public.evening_inventory
  for insert with check (auth.uid() = user_id);
create policy inventory_update on public.evening_inventory
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy inventory_delete on public.evening_inventory
  for delete using (auth.uid() = user_id);

create policy progress_select on public.daily_progress
  for select using (auth.uid() = user_id);
create policy progress_insert on public.daily_progress
  for insert with check (auth.uid() = user_id);
create policy progress_update on public.daily_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy progress_delete on public.daily_progress
  for delete using (auth.uid() = user_id);

-- Static content: readable by any authenticated user, never writable by them.
-- Writes happen only via the service role (which bypasses RLS) during seeding.

create policy program_read on public.program_content
  for select to authenticated using (true);
create policy milestone_read on public.milestone_content
  for select to authenticated using (true);
create policy emergency_read on public.emergency_content
  for select to authenticated using (true);
create policy story_read on public.story_content
  for select to authenticated using (true);

-- ---------------------------------------------------------------------------
-- STORAGE: public 'audio' bucket for daily / milestone / emergency / story clips.
-- Audio is non-personal content; the bucket is public-read. Create it in the
-- dashboard or via: insert into storage.buckets (id, name, public) values ('audio','audio',true);
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('audio', 'audio', true)
on conflict (id) do nothing;
