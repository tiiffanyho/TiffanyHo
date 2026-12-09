-- Run once in the Supabase SQL editor (Project → SQL Editor → New query).
-- Visitors can read entries and add new ones, but can't edit or delete anything.
-- To remove an entry, delete its row in Table Editor → guestbook.

create table if not exists public.guestbook (
  id          bigint generated always as identity primary key,
  name        text not null default '' check (char_length(name) <= 40),
  message     text not null check (char_length(message) between 1 and 280),
  created_at  timestamptz not null default now()
);

alter table public.guestbook enable row level security;

create policy "anyone can read the guestbook"
  on public.guestbook for select
  using (true);

create policy "anyone can sign the guestbook"
  on public.guestbook for insert
  with check (char_length(message) between 1 and 280 and char_length(name) <= 40);
