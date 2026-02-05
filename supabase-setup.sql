create extension if not exists "uuid-ossp";

create table if not exists subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id text,
  service_name text not null,
  amount decimal not null,
  currency text default 'USD',
  frequency text not null,
  monthly_amount decimal not null,
  category text,
  next_billing_date date,
  cancel_url text,
  status text default 'active',
  email_sender text,
  logo_url text,
  detected_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists scan_history (
  id uuid primary key default uuid_generate_v4(),
  scanned_at timestamptz default now(),
  emails_scanned int,
  subscriptions_found int
);
