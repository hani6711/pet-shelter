-- Run this once in the Supabase SQL Editor.
create table pets (
  id           bigint generated always as identity primary key,
  name         text not null,
  species      text not null,
  age          integer,
  arrival_date date,
  status       text not null default 'Available',
  notes        text default '',
  created_at   timestamptz not null default now()
);

-- Row Level Security on, with no policies: the public key can read nothing.
-- Only our API, which holds the secret key, can use the table.
alter table pets enable row level security;

-- Give the role behind the secret key permission to use the table.
grant select, insert, update, delete on public.pets to service_role;

insert into pets (name, species, age, arrival_date, status, notes) values
  ('Mishu',  'Cat',    2, '2026-09-12', 'Available', 'Loves fish'),
  ('Tommy',  'Dog',    4, '2026-08-01', 'Adopted',   'Very loyal'),
  ('Coco',   'Rabbit', 1, '2026-10-02', 'Available', ''),
  ('Mitthu', 'Bird',   3, '2026-07-20', 'Available', 'Talks a lot');
