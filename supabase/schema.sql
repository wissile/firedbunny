-- FiredBunny accounts: the database side.
--
-- Paste this whole file into Supabase → SQL Editor → New query, and press Run. It is safe to run again: it only
-- creates what is missing and replaces the rules and functions below with this version.
--
-- What it sets up
--   user_data            one row per saved item per person: the profile (goals, net worth, household, lesson
--                        progress), each assessment result, and every other thing the site saves (trade journal,
--                        FIRE plan, spreadsheet rows, preferences...). key = what it is, value = the item as JSON.
--   row-level security   a signed-in person can read, add, change and delete only their own rows. Visitors who are
--                        not signed in (the "anon" role) cannot touch the table at all.
--   limits               keys up to 200 characters, one item up to 512 KB, at most 300 items per person.
--   delete_my_account()  lets a signed-in person delete their own account; their saved rows go with it.
--   feedback             notes visitors send from the About page and the help chat (src/feedback.js). Anyone can send
--                        one, signed in or not; nobody can read them through the website. Read them in the Table
--                        Editor (table feedback), newest first.
--   brokerage_links      one row per person who connected a brokerage on the Portfolio page: their SnapTrade user id
--                        and SnapTrade secret, encrypted by the site's Worker. No holdings or transactions are stored.
--   waitlist             people who want to hear when the optional paid plan on the Plans page opens (src/mod-y-plans.js):
--                        an account id or an email, the extras they ticked, an optional short note. Anyone can join;
--                        only a signed-in person can see and remove their own sign-up. Read it in the Table Editor.
--   email_subscribers    the email list: who asked for which emails (calendar reminders, the Sunday email, company
--                        reports, courses by email, personal date reminders). Only the site's Worker can touch it.
--   email_companies      the companies someone asked to be told about, and the last report the Worker saw.
--   email_sends          one line per email sent, for the daily limit and to stop abuse; deleted after 60 days.
--
-- The website talks to this with the project's publishable (anon) key, which is public by design. These rules are
-- what keep each person's data private, so do not turn row-level security off.

create table if not exists public.user_data (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  key        text        not null,
  value      jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key),
  constraint user_data_key_length check (char_length(key) between 1 and 200),
  constraint user_data_value_size check (pg_column_size(value) <= 524288)
);

comment on table public.user_data is 'FiredBunny: everything a signed-in person saves, one row per item (see supabase/schema.sql in the site repo).';

alter table public.user_data enable row level security;

-- Only signed-in people, and only their own rows.
revoke all on table public.user_data from anon;
grant select, insert, update, delete on table public.user_data to authenticated;

drop policy if exists "user_data: read own"   on public.user_data;
drop policy if exists "user_data: add own"    on public.user_data;
drop policy if exists "user_data: change own" on public.user_data;
drop policy if exists "user_data: delete own" on public.user_data;

create policy "user_data: read own" on public.user_data
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "user_data: add own" on public.user_data
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "user_data: change own" on public.user_data
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "user_data: delete own" on public.user_data
  for delete to authenticated using ((select auth.uid()) = user_id);

-- The server's clock decides updated_at, so devices agree on which copy is newer; and one person can keep at most
-- 300 items, so a single account cannot fill the database.
create or replace function public.user_data_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' and (select count(*) from public.user_data where user_id = new.user_id) >= 300 then
    raise exception 'FiredBunny: this account already has the maximum of 300 saved items' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists user_data_before_write on public.user_data;
create trigger user_data_before_write
  before insert or update on public.user_data
  for each row execute function public.user_data_before_write();

-- A signed-in person deletes their own account (the app stores and Europe's GDPR both expect this to be possible).
-- Runs with the function owner's rights so it may remove the login itself; it can only ever remove the caller.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    raise exception 'FiredBunny: not signed in' using errcode = 'insufficient_privilege';
  end if;
  delete from public.user_data where user_id = me;
  if to_regclass('public.brokerage_links') is not null then
    execute 'delete from public.brokerage_links where user_id = $1' using me;
  end if;
  if to_regclass('public.waitlist') is not null then
    execute 'delete from public.waitlist where user_id = $1' using me;
  end if;
  if to_regclass('public.email_subscribers') is not null then
    execute 'delete from public.email_subscribers where email = (select lower(u.email) from auth.users u where u.id = $1)' using me;
  end if;
  delete from auth.users where id = me;
end;
$$;

revoke all on function public.delete_my_account() from public;
revoke all on function public.delete_my_account() from anon;
grant execute on function public.delete_my_account() to authenticated;

-- ---------------------------------------------------------------------------------------------------------------------
-- Feedback: notes from the About page form and the help chat (src/feedback.js).
--
-- Visitors (signed in or not) can only add a note: no one can read, change or delete notes through the website, not even
-- the person who sent one. The owner reads them in Table Editor → feedback and can set status (new, done...) there.
--   kind        Idea, Something to improve, Correct an inaccuracy, Question or Other
--   message     what they wrote (up to 4,000 characters)
--   email       only if they chose to give one for a reply
--   page        the page they were on, or the page they picked on the About form
--   source      'chat' or 'about'
--   user_agent  their browser, to help reproduce a problem
--   user_id     their account, when they were signed in (filled by the database, never by the browser)
create table if not exists public.feedback (
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind       text        not null,
  message    text        not null,
  email      text,
  page       text,
  source     text,
  user_agent text,
  user_id    uuid        default auth.uid() references auth.users (id) on delete set null,
  status     text        not null default 'new',
  constraint feedback_kind_length    check (char_length(kind) between 1 and 40),
  constraint feedback_message_length check (char_length(message) <= 4000 and message ~ '[^[:space:]]'),
  constraint feedback_email_shape    check (email is null or (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$')),
  constraint feedback_page_length    check (page is null or char_length(page) <= 300),
  constraint feedback_source_length  check (source is null or char_length(source) <= 20),
  constraint feedback_ua_length      check (user_agent is null or char_length(user_agent) <= 300),
  constraint feedback_status_length  check (char_length(status) between 1 and 20)
);

comment on table public.feedback is 'FiredBunny: notes visitors send from the About page and the help chat. Visitors can only add rows (see supabase/schema.sql in the site repo).';

create index if not exists feedback_created_at on public.feedback (created_at desc);

alter table public.feedback enable row level security;

-- Add a note, and only the columns a visitor writes. No reading, changing or deleting.
revoke all on table public.feedback from anon, authenticated;
grant insert (kind, message, email, page, source, user_agent) on table public.feedback to anon, authenticated;

drop policy if exists "feedback: anyone can send" on public.feedback;
create policy "feedback: anyone can send" on public.feedback
  for insert to anon, authenticated with check (user_id is null or user_id = (select auth.uid()));

-- The database fills in the time, the status and who sent it (the signed-in account, or nobody), whatever the browser
-- sends; and it turns notes away once 120 have arrived in ten minutes from everyone together, so a flood of junk cannot
-- fill the table. Runs with the owner's rights so it may count the notes, which visitors cannot see.
create or replace function public.feedback_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.created_at := now();
  new.status := 'new';
  new.user_id := auth.uid();
  if (select count(*) from public.feedback where created_at > now() - interval '10 minutes') >= 120 then
    raise exception 'FiredBunny: too much feedback right now, try again in a few minutes' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists feedback_before_insert on public.feedback;
create trigger feedback_before_insert
  before insert on public.feedback
  for each row execute function public.feedback_before_insert();

-- ---------------------------------------------------------------------------------------------------------------------
-- Brokerage links: the Portfolio page's read-only connection through SnapTrade (worker/brokerage.js,
-- src/mod-y-portfolio.js, docs/portfolio/README.md).
--
-- One row per person who connected a brokerage. Holdings, balances and transactions are never stored here: the Worker
-- fetches them from SnapTrade when the person opens the Portfolio page, and only their own device keeps a copy.
--   snaptrade_user_id  the person's user id at SnapTrade: 'fb-' followed by their account id (plus a short suffix if
--                      SnapTrade had to give them a new one)
--   secret_box         their SnapTrade user secret, encrypted by the Worker (AES-256-GCM, with a key only the Worker
--                      holds and bound to this snaptrade_user_id). Useless without that key, and opens for no one else.
-- The Worker reads and writes the row with the person's own sign-in token, so the rules below bind it as well: each
-- person sees, adds, changes and deletes only their own row; visitors who are not signed in cannot touch the table.
-- Deleting the account deletes the row (and Settings asks the Worker to delete the SnapTrade user first).
create table if not exists public.brokerage_links (
  user_id           uuid        primary key default auth.uid() references auth.users (id) on delete cascade,
  snaptrade_user_id text        not null,
  secret_box        text        not null,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  constraint brokerage_links_user_id_shape check (
    snaptrade_user_id = 'fb-' || user_id::text
    or (snaptrade_user_id like ('fb-' || user_id::text || '-%') and char_length(snaptrade_user_id) <= 56)),
  constraint brokerage_links_box_length check (char_length(secret_box) between 20 and 1000)
);

comment on table public.brokerage_links is 'FiredBunny: each person''s SnapTrade user id and encrypted SnapTrade secret for the Portfolio page. No holdings are stored (see supabase/schema.sql in the site repo).';

alter table public.brokerage_links enable row level security;

revoke all on table public.brokerage_links from anon, authenticated;
grant select on table public.brokerage_links to authenticated;
-- (update includes user_id because an upsert sets every column it sends; the policy keeps it the person's own)
grant insert (user_id, snaptrade_user_id, secret_box), update (user_id, snaptrade_user_id, secret_box), delete on table public.brokerage_links to authenticated;

drop policy if exists "brokerage_links: read own"   on public.brokerage_links;
drop policy if exists "brokerage_links: add own"    on public.brokerage_links;
drop policy if exists "brokerage_links: change own" on public.brokerage_links;
drop policy if exists "brokerage_links: delete own" on public.brokerage_links;

create policy "brokerage_links: read own" on public.brokerage_links
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "brokerage_links: add own" on public.brokerage_links
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "brokerage_links: change own" on public.brokerage_links
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "brokerage_links: delete own" on public.brokerage_links
  for delete to authenticated using ((select auth.uid()) = user_id);

-- The server's clock keeps the dates.
create or replace function public.brokerage_links_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then new.created_at := now(); else new.created_at := old.created_at; end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists brokerage_links_before_write on public.brokerage_links;
create trigger brokerage_links_before_write
  before insert or update on public.brokerage_links
  for each row execute function public.brokerage_links_before_write();

-- ---------------------------------------------------------------------------------------------------------------------
-- Waitlist: people who would like to hear when the optional paid plan on the Plans page opens (src/mod-y-plans.js).
--
-- Anyone can join. Nobody can read the list through the website, except that a signed-in person can see and remove
-- their own sign-up (Plans page → Leave the waitlist); visitors who were not signed in ask by sending a note. The owner
-- reads the list in Table Editor → waitlist (supabase/README.md has the export query for when the plan opens).
--   email       only for people who were not signed in; used only to say when the plan opens
--   user_id     the account, for people who were signed in (filled by the database, never by the browser). Their
--               email address stays in their account and is not copied here. Deleting the account deletes the row.
--   extras      the extras they said they would use, from a fixed list: review, coach, report, history (or none)
--   note        an optional short note, up to 280 characters
-- One sign-up per email address and per account. Joining again quietly changes nothing and looks exactly like joining
-- the first time, so the website never reveals whether an address is already on the list.
create table if not exists public.waitlist (
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email      text,
  user_id    uuid        default auth.uid() references auth.users (id) on delete cascade,
  extras     text[]      not null default '{}',
  note       text,
  constraint waitlist_who          check (num_nonnulls(email, user_id) = 1),
  constraint waitlist_email_shape  check (email is null or (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$')),
  constraint waitlist_extras_known check (extras <@ array['review', 'coach', 'report', 'history']::text[]),
  constraint waitlist_note_length  check (note is null or char_length(note) <= 280)
);

comment on table public.waitlist is 'FiredBunny: the Plans page waitlist. Visitors can only add a row; signed-in people can see and delete their own (see supabase/schema.sql in the site repo).';

create unique index if not exists waitlist_one_per_email   on public.waitlist (lower(email)) where email is not null;
create unique index if not exists waitlist_one_per_account on public.waitlist (user_id) where user_id is not null;
create index if not exists waitlist_created_at on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;

-- Join (only the columns a visitor writes); a signed-in person may also read and delete their own row. No changes.
-- The email column is never readable through the website.
revoke all on table public.waitlist from anon, authenticated;
grant insert (email, extras, note) on table public.waitlist to anon, authenticated;
grant select (id, created_at, user_id, extras, note), delete on table public.waitlist to authenticated;

drop policy if exists "waitlist: anyone can join" on public.waitlist;
drop policy if exists "waitlist: see own"         on public.waitlist;
drop policy if exists "waitlist: leave own"       on public.waitlist;

create policy "waitlist: anyone can join" on public.waitlist
  for insert to anon, authenticated with check (user_id is null or user_id = (select auth.uid()));
create policy "waitlist: see own" on public.waitlist
  for select to authenticated using (user_id = (select auth.uid()));
create policy "waitlist: leave own" on public.waitlist
  for delete to authenticated using (user_id = (select auth.uid()));

-- The database fills in the time and the account (whatever the browser sends), keeps no email for a signed-in person,
-- tidies the extras and the note, turns sign-ups away once 120 have arrived in ten minutes from everyone together, and
-- quietly skips a second sign-up for the same email or account (no error, so nothing is revealed). The flood check comes
-- first, so during a flood a known and an unknown address get the same answer. Runs with the owner's rights so it may
-- look at the list, which visitors cannot see.
create or replace function public.waitlist_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.created_at := now();
  new.user_id := auth.uid();
  if new.user_id is not null then
    new.email := null;
  else
    new.email := nullif(btrim(new.email), '');
  end if;
  new.extras := coalesce((select array_agg(distinct x order by x) from unnest(new.extras) as x where x is not null), '{}');
  new.note := nullif(btrim(new.note), '');
  if (select count(*) from public.waitlist where created_at > now() - interval '10 minutes') >= 120 then
    raise exception 'FiredBunny: too many waitlist sign-ups right now, try again in a few minutes' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.waitlist w
             where (new.user_id is not null and w.user_id = new.user_id)
                or (new.email is not null and lower(w.email) = lower(new.email))) then
    return null;
  end if;
  return new;
end;
$$;

drop trigger if exists waitlist_before_insert on public.waitlist;
create trigger waitlist_before_insert
  before insert on public.waitlist
  for each row execute function public.waitlist_before_insert();

-- ---------------------------------------------------------------------------------------------------------------------
-- Emails people ask for (worker/email.js, src/mod-y-emails.js, docs/email/README.md).
--
-- The Worker is the only one that reads or writes these tables, with the project's secret key; visitors have no access
-- at all, signed in or not. Someone is on the list only once confirmed_at is set (they pressed the button in an email we
-- sent them) and unsubscribed_at is empty. Read the list in Table Editor → email_list.
--   source        where they first signed up: calendar, earnings, course, washsale, longterm, zeroapr, home, emails
--   cal_groups    calendar reminders: fed, inflation, jobs, growth, markets, tax, benefits
--   cal_when      days before the date: 7, 1 and 0 (the morning of)
--   weekly        the Sunday week-ahead email
--   watch         tickers: an email when the company files its next quarterly or yearly report
--   course        a course sent one lesson each weekday, and course_pos, the next lesson to send
--   dates         personal date reminders: [{"k": "wash" | "long" | "apr", "d": "2027-01-15", "s": "AAPL"}]
--   pending       what they asked for and have not confirmed yet
--   daily_on      the last day (New York time) the daily email was worked out for them; weekly_on, the Sunday one
create table if not exists public.email_subscribers (
  id              uuid        primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  email           text        not null unique,
  source          text,
  confirmed_at    timestamptz,
  unsubscribed_at timestamptz,
  cal_groups      text[]      not null default '{}',
  cal_when        smallint[]  not null default '{1,0}',
  weekly          boolean     not null default false,
  watch           text[]      not null default '{}',
  course          text,
  course_pos      smallint    not null default 0,
  dates           jsonb       not null default '[]',
  pending         jsonb,
  daily_on        date,
  weekly_on       date,
  constraint email_subscribers_email  check (email = lower(email) and char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  constraint email_subscribers_groups check (cal_groups <@ array['fed', 'inflation', 'jobs', 'growth', 'markets', 'tax', 'benefits']::text[]),
  constraint email_subscribers_when   check (cal_when <@ array[7, 1, 0]::smallint[]),
  constraint email_subscribers_sizes  check (cardinality(watch) <= 30 and pg_column_size(dates) <= 4096 and (pending is null or pg_column_size(pending) <= 8192) and char_length(source) <= 20 and char_length(course) <= 40)
);
comment on table public.email_subscribers is 'FiredBunny: who asked for which emails. Only the Worker reads or writes it (see supabase/schema.sql in the site repo).';
create index if not exists email_subscribers_watch on public.email_subscribers using gin (watch);
create index if not exists email_subscribers_daily on public.email_subscribers (daily_on) where confirmed_at is not null and unsubscribed_at is null;

create table if not exists public.email_companies (
  ticker     text        primary key,
  cik        bigint      not null,
  name       text        not null,
  last_filed text,                              -- accession number of the newest report seen
  checked_at timestamptz
);
create table if not exists public.email_sends (
  id    bigint      generated always as identity primary key,
  at    timestamptz not null default now(),
  email text        not null,
  kind  text        not null,
  ip    text                                    -- a keyed hash, only for emails someone asked for on the site
);
create index if not exists email_sends_at    on public.email_sends (at desc);
create index if not exists email_sends_email on public.email_sends (email, at desc);

alter table public.email_subscribers enable row level security;
alter table public.email_companies   enable row level security;
alter table public.email_sends       enable row level security;
revoke all on table public.email_subscribers, public.email_companies, public.email_sends from anon, authenticated;
grant select, insert, update, delete on table public.email_subscribers, public.email_companies, public.email_sends to service_role;

-- The list as the owner reads it: only people who confirmed and have not unsubscribed.
create or replace view public.email_list with (security_invoker = true) as
  select email, confirmed_at, source, cal_groups, cal_when, weekly, watch, course, dates
  from public.email_subscribers where confirmed_at is not null and unsubscribed_at is null
  order by confirmed_at desc;
revoke all on public.email_list from anon, authenticated;
grant select on public.email_list to service_role;

-- After the daily or Sunday email: note the day, move the course on, drop dates that have passed. Changes only rows that
-- still exist, so someone who deletes their sign-up in the same second stays deleted.
create or replace function public.email_mark(p jsonb)
returns void
language sql
set search_path = ''
as $$
  update public.email_subscribers s set
    daily_on   = coalesce(x.daily_on, s.daily_on),
    weekly_on  = coalesce(x.weekly_on, s.weekly_on),
    course     = case when x.course_done then null else s.course end,
    course_pos = case when x.course_done then 0 else coalesce(x.course_pos, s.course_pos) end,
    dates      = case when x.drop_dates is null then s.dates else
                   coalesce((select jsonb_agg(d) from jsonb_array_elements(s.dates) d where not x.drop_dates @> jsonb_build_array(d)), '[]') end
  from jsonb_to_recordset(p) as x(id uuid, daily_on date, weekly_on date, course_pos smallint, course_done boolean, drop_dates jsonb)
  where s.id = x.id;
$$;
revoke all on function public.email_mark(jsonb) from public, anon, authenticated;
grant execute on function public.email_mark(jsonb) to service_role;

-- Housekeeping, once a day: old send records, and sign-ups nobody confirmed within 30 days.
create or replace function public.email_tidy()
returns void
language sql
set search_path = ''
as $$
  delete from public.email_sends where at < now() - interval '60 days';
  delete from public.email_subscribers where confirmed_at is null and created_at < now() - interval '30 days';
  delete from public.email_companies c where not exists (select 1 from public.email_subscribers s where c.ticker = any (s.watch));
$$;
revoke all on function public.email_tidy() from public, anon, authenticated;
grant execute on function public.email_tidy() to service_role;
