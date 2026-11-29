-- KAYO — Supabase PostgreSQL schema
-- Run in Supabase SQL Editor, or: supabase db push
-- Auth uses Supabase Auth (auth.users). profiles.id references auth.users(id).
create extension if not exists pgcrypto;

create type series_type as enum ('manga','manhwa','manhua','novel');
create type series_status as enum ('Ongoing','Completed','Hiatus');
create type chapter_status as enum ('draft','published','scheduled');
create type submission_status as enum ('pending','approved','rejected');

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, avatar_url text, role text not null default 'reader' check (role in ('reader','creator','admin')),
  bio text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists genres (id uuid primary key default gen_random_uuid(), name text unique not null, slug text unique not null);
create table if not exists series (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title text not null, alt_titles text[] not null default '{}',
  type series_type not null, status series_status not null default 'Ongoing',
  author text not null, artist text not null, description text not null default '',
  cover_url text, palette_bg text, palette_accent text, motif text,
  year int, origin text, rating numeric(3,2) not null default 0, ratings_count int not null default 0,
  views bigint not null default 0, featured boolean not null default false, editors_pick boolean not null default false,
  published boolean not null default true, owner_id uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists series_genres (series_id uuid references series(id) on delete cascade, genre_id uuid references genres(id) on delete cascade, primary key (series_id, genre_id));
create table if not exists chapters (
  id uuid primary key default gen_random_uuid(), series_id uuid not null references series(id) on delete cascade,
  number int not null, title text not null, status chapter_status not null default 'draft',
  scheduled_at timestamptz, published_at timestamptz, created_at timestamptz not null default now(),
  unique (series_id, number)
);
-- Cinematic panels: one row per block in a chapter, ordered. kind: hero|wide|tall|image|narrative|dialogue|quote|red|black|white|split
create table if not exists chapter_panels (
  id uuid primary key default gen_random_uuid(), chapter_id uuid not null references chapters(id) on delete cascade,
  position int not null, kind text not null, text text, speaker text, caption text, motif text,
  image_url text, width text not null default 'full', aspect text, bg text,
  unique (chapter_id, position)
);
-- Classic-mode pages: image URLs only — never store image bytes in the DB.
create table if not exists chapter_images (
  id uuid primary key default gen_random_uuid(), chapter_id uuid not null references chapters(id) on delete cascade,
  position int not null, image_url text not null, alt_text text,
  unique (chapter_id, position)
);
create table if not exists chapter_texts (chapter_id uuid primary key references chapters(id) on delete cascade, content text not null default '');
create table if not exists bookmarks (user_id uuid not null references profiles(id) on delete cascade, series_id uuid not null references series(id) on delete cascade, created_at timestamptz not null default now(), primary key (user_id, series_id));
create table if not exists favourites (user_id uuid not null references profiles(id) on delete cascade, series_id uuid not null references series(id) on delete cascade, created_at timestamptz not null default now(), primary key (user_id, series_id));
create table if not exists reading_history (id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles(id) on delete cascade, series_id uuid not null references series(id) on delete cascade, chapter_id uuid references chapters(id) on delete set null, chapter_number int, created_at timestamptz not null default now());
create table if not exists reading_progress (user_id uuid not null references profiles(id) on delete cascade, series_id uuid not null references series(id) on delete cascade, chapter_id uuid references chapters(id) on delete cascade, progress_pct int not null default 0 check (progress_pct between 0 and 100), updated_at timestamptz not null default now(), primary key (user_id, chapter_id));
create table if not exists creators (id uuid primary key default gen_random_uuid(), user_id uuid unique references profiles(id) on delete cascade, display_name text not null, bio text, approved boolean not null default false, created_at timestamptz not null default now());
create table if not exists creator_submissions (id uuid primary key default gen_random_uuid(), creator_id uuid not null references creators(id) on delete cascade, series_id uuid references series(id) on delete set null, title text not null, type series_type not null, description text, status submission_status not null default 'pending', reviewer_note text, created_at timestamptz not null default now());
create table if not exists ratings (user_id uuid not null references profiles(id) on delete cascade, series_id uuid not null references series(id) on delete cascade, score int not null check (score between 1 and 5), created_at timestamptz not null default now(), primary key (user_id, series_id));
create table if not exists notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles(id) on delete cascade, title text not null, body text, read boolean not null default false, created_at timestamptz not null default now());
create table if not exists reports (id uuid primary key default gen_random_uuid(), reporter_id uuid references profiles(id) on delete set null, series_id uuid references series(id) on delete cascade, reason text not null, detail text, created_at timestamptz not null default now());

create index if not exists idx_series_type on series(type);
create index if not exists idx_series_status on series(status);
create index if not exists idx_series_views on series(views desc);
create index if not exists idx_chapters_series on chapters(series_id, number);
create index if not exists idx_panels_chapter on chapter_panels(chapter_id, position);
create index if not exists idx_images_chapter on chapter_images(chapter_id, position);
create index if not exists idx_history_user on reading_history(user_id, created_at desc);
create index if not exists idx_series_title_trgm on series using gin (title gin_trgm_ops);

alter table profiles enable row level security;
alter table series enable row level security;
alter table chapters enable row level security;
alter table chapter_panels enable row level security;
alter table chapter_images enable row level security;
alter table chapter_texts enable row level security;
alter table bookmarks enable row level security;
alter table favourites enable row level security;
alter table reading_history enable row level security;
alter table reading_progress enable row level security;
alter table creator_submissions enable row level security;
alter table ratings enable row level security;
alter table notifications enable row level security;

-- Public read for published content; writes restricted to owner/admin.
create policy "public read published series" on series for select using (published = true);
create policy "admin manage series" on series for all using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
create policy "public read published chapters" on chapters for select using (status = 'published');
create policy "public read panels" on chapter_panels for select using (true);
create policy "public read images" on chapter_images for select using (true);
create policy "public read texts" on chapter_texts for select using (true);
create policy "own bookmarks" on bookmarks for all using (auth.uid() = user_id);
create policy "own favourites" on favourites for all using (auth.uid() = user_id);
create policy "own history" on reading_history for all using (auth.uid() = user_id);
create policy "own progress" on reading_progress for all using (auth.uid() = user_id);
create policy "own submissions" on creator_submissions for all using (exists (select 1 from creators where id = creator_submissions.creator_id and user_id = auth.uid()));
create policy "own ratings" on ratings for all using (auth.uid() = user_id);
create policy "own notifications" on notifications for select using (auth.uid() = user_id);

insert into genres (name, slug) values
('Action','action'),('Adventure','adventure'),('Fantasy','fantasy'),('Romance','romance'),('Thriller','thriller'),
('Horror','horror'),('Sci-Fi','sci-fi'),('Drama','drama'),('Mystery','mystery'),('Slice of Life','slice-of-life'),
('Supernatural','supernatural'),('Historical','historical'),('Comedy','comedy'),('Psychological','psychological')
on conflict (name) do nothing;
