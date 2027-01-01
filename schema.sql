-- Home Shelf: paste this whole file into Supabase → SQL Editor → New query, then Run.

create table if not exists public.items (
  id          uuid primary key default gen_random_uuid(),
  cat         text not null check (cat in ('records','cds','tapes','books','games','video','movies')),
  title       text not null,
  creator     text,          -- artist, author, publisher or studio
  year        int,
  genre       text,
  platform    text,          -- video games; for movies, every format or service it's owned on
  players     text,          -- games, e.g. '2-4'
  minutes     int,           -- board game play time
  descr       text,
  rules       text,          -- board games: how to play
  cover_url   text,
  barcode     text,
  location    text,          -- board games: clear bin number
  created_at  timestamptz default now()
);

alter table public.items enable row level security;

-- Guests (no sign-in) can browse.
drop policy if exists "anyone can view" on public.items;
create policy "anyone can view" on public.items for select using (true);

-- Only signed-in owners can change things. Turn OFF new sign-ups in Supabase Auth
-- so the only accounts are the ones you add yourself.
drop policy if exists "owners can add" on public.items;
create policy "owners can add" on public.items for insert to authenticated with check (true);
drop policy if exists "owners can edit" on public.items;
create policy "owners can edit" on public.items for update to authenticated using (true) with check (true);
drop policy if exists "owners can remove" on public.items;
create policy "owners can remove" on public.items for delete to authenticated using (true);

-- Live sync between phones.
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null; end $$;

-- Your first item, carried over from the demo.
insert into public.items (cat, title, creator, year, genre, descr)
select 'records', '...from the "Hungry i"', 'The Kingston Trio', 1959, 'Folk',
       'A live album recorded at the Hungry i nightclub in San Francisco. Folk-revival favorites on acoustic guitar and banjo.'
where not exists (select 1 from public.items where title = '...from the "Hungry i"');

-- Added later: board game bin numbers (safe to run more than once).
alter table public.items add column if not exists location text;

-- Added later: cover photos you take yourself (free Supabase Storage, 1 GB).
insert into storage.buckets (id, name, public) values ('covers', 'covers', true) on conflict (id) do nothing;
drop policy if exists "owners add covers" on storage.objects;
create policy "owners add covers" on storage.objects for insert to authenticated with check (bucket_id = 'covers');
drop policy if exists "owners change covers" on storage.objects;
create policy "owners change covers" on storage.objects for update to authenticated using (bucket_id = 'covers');
drop policy if exists "owners remove covers" on storage.objects;
create policy "owners remove covers" on storage.objects for delete to authenticated using (bucket_id = 'covers');

-- Added later: page count for books.
alter table public.items add column if not exists pages int;

-- Added later: song lists for music (from Discogs) and the Discogs release number.
alter table public.items add column if not exists tracks jsonb;
alter table public.items add column if not exists discogs_id int;

-- Added later: board game details from BoardGameGeek.
alter table public.items add column if not exists min_minutes int;
alter table public.items add column if not exists weight real;
alter table public.items add column if not exists best_players text;
alter table public.items add column if not exists coop boolean;
alter table public.items add column if not exists min_age int;

-- BoardGameGeek ID, so a game links straight to its page and rulebook files
alter table items add column if not exists bgg_id text;

-- Lending: who has the book and since when
alter table items add column if not exists lent_to text;
alter table items add column if not exists lent_on date;

-- Loan history: every lend and return
alter table items add column if not exists loan_log jsonb;

-- Movies shelf: let the database accept it (safe to run more than once)
alter table public.items drop constraint if exists items_cat_check;
alter table public.items add constraint items_cat_check check (cat in ('records','cds','tapes','books','games','video','movies'));

-- Settings page: choices shared by everyone, such as which shelves the home page hides (safe to run more than once)
create table if not exists public.settings (
  key   text primary key,
  value jsonb not null
);
alter table public.settings enable row level security;
grant select on public.settings to anon, authenticated;
grant insert, update on public.settings to authenticated;
drop policy if exists "anyone can view settings" on public.settings;
create policy "anyone can view settings" on public.settings for select using (true);
drop policy if exists "owners can add settings" on public.settings;
create policy "owners can add settings" on public.settings for insert to authenticated with check (true);
drop policy if exists "owners can change settings" on public.settings;
create policy "owners can change settings" on public.settings for update to authenticated using (true) with check (true);
do $$ begin
  alter publication supabase_realtime add table public.settings;
exception when duplicate_object then null; end $$;
