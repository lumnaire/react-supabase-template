-- schema.sql — paste this into Supabase Dashboard -> SQL Editor -> Run.
-- Creates the table used by the Contact page.

create table if not exists public.messages (
  id         bigint generated always as identity primary key, -- auto number
  name       text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz not null default now()               -- auto timestamp
);

-- Row Level Security (RLS): blocks all access unless a policy allows it
alter table public.messages enable row level security;

-- Policy: anyone (even not logged in) may INSERT a message, but nobody can read them from the browser
create policy "Anyone can send a message"
  on public.messages for insert
  to anon, authenticated
  with check (true);
