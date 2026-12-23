create table classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price integer not null,
  starts_at timestamptz not null
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references classes(id),
  user_id uuid,
  name text,
  email text,
  paid boolean default false,
  session_id text
);

create table profiles (
  id uuid primary key,
  full_name text,
  phone text,
  medical_notes text
);
