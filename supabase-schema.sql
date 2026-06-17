-- Run this in your Supabase SQL Editor (SQL Editor → New query)

create table profiles (
  id uuid references auth.users primary key,
  email text,
  plan text default 'free',
  credits_used int default 0,
  stripe_customer_id text,
  created_at timestamptz default now()
);

create table brand_kits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id),
  niche text,
  tone text default 'professional',
  voice_id text,
  storyline text,
  created_at timestamptz default now()
);

create table videos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id),
  title text,
  script text,
  audio_url text,
  video_url text,
  thumbnail_url text,
  status text default 'draft',
  scheduled_at timestamptz,
  posted_at timestamptz,
  created_at timestamptz default now()
);

create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles(id, email)
  values(new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();
