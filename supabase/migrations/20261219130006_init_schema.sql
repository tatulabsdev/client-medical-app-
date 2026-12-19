-- =========================================================
-- client-medical-app : init schema
-- =========================================================
create extension if not exists "pgcrypto";

-- ---------- helpers ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid());
$$;

-- ---------- content hierarchy ----------
create table public.years (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  order_index int not null,
  created_at timestamptz not null default now()
);

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  year_id uuid not null references public.years(id) on delete cascade,
  name text not null,
  colour text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  unique (year_id, name)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  name text not null,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  unique (subject_id, name)
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  code text not null,
  title text,
  diagram_url text,
  key_points text,
  answer text,
  books_reference text,
  is_free boolean not null default false,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  version int not null default 1,
  created_by uuid references auth.users(id),
  approved_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, code)
);

-- ---------- profiles (8 registration fields) ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  age int,
  sex text check (sex in ('male','female','other')),
  college text,
  batch text,
  joining_year int,
  current_year text check (current_year in ('1st','2nd','3rd','4th')),
  phone text,
  email text,
  user_id text unique,            -- custom User ID used for login
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, phone)
  values (new.id, new.email, new.phone)
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- devices / progress / actions ----------
create table public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id text not null,
  platform text,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, device_id)
);

create table public.user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  status text not null default 'viewed' check (status in ('viewed','completed')),
  answer_revealed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create table public.user_actions (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  liked boolean not null default false,
  disliked boolean not null default false,
  bookmarked boolean not null default false,
  flagged boolean not null default false,
  reported boolean not null default false,
  report_reason text,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid references public.questions(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- community ----------
create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  subject_id uuid references public.subjects(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.community_likes (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.community_reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.community_posts(id) on delete cascade,
  comment_id uuid references public.community_comments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now()
);

-- ---------- plans / coupons ----------
create table public.plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_inr numeric(10,2) not null default 0,
  duration_days int not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id uuid references public.plans(id),
  status text not null default 'active' check (status in ('active','expired','cancelled')),
  valid_from timestamptz not null default now(),
  valid_to timestamptz,
  payment_ref text,
  created_at timestamptz not null default now()
);

create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  kind text not null check (kind in ('referral','single_use','progressive')),
  discount_percent int,
  max_uses int,
  used_count int not null default 0,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid not null references public.coupons(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  redeemed_at timestamptz not null default now(),
  unique (coupon_id, user_id)
);

-- ---------- notifications / study ----------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null,
  title text,
  body text,
  payload jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  token text not null unique,
  platform text,
  created_at timestamptz not null default now()
);

create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_seconds int not null default 0,
  questions_completed int not null default 0
);

create table public.streak_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  questions_completed int not null default 0,
  minutes_studied int not null default 0,
  primary key (user_id, day)
);

-- ---------- admin / support ----------
create table public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin','content_editor','content_reviewer','support','analyst')),
  created_at timestamptz not null default now()
);

create table public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.bug_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  description text not null,
  screen text,
  screenshot_url text,
  status text not null default 'open' check (status in ('open','in_progress','resolved','closed')),
  created_at timestamptz not null default now()
);

-- ---------- indexes ----------
create index on public.subjects(year_id);
create index on public.categories(subject_id);
create index on public.questions(category_id);
create index on public.questions(status);
create index on public.user_progress(user_id);
create index on public.user_actions(user_id);
create index on public.community_posts(created_at desc);
create index on public.community_comments(post_id);
create index on public.notifications(user_id, created_at desc);
create index on public.study_sessions(user_id, started_at desc);

-- ---------- updated_at triggers ----------
create trigger trg_questions_updated before update on public.questions for each row execute function public.set_updated_at();
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger trg_user_progress_updated before update on public.user_progress for each row execute function public.set_updated_at();
create trigger trg_user_actions_updated before update on public.user_actions for each row execute function public.set_updated_at();
create trigger trg_notes_updated before update on public.notes for each row execute function public.set_updated_at();
create trigger trg_community_posts_updated before update on public.community_posts for each row execute function public.set_updated_at();

-- =========================================================
-- ROW LEVEL SECURITY
-- =========================================================
alter table public.years enable row level security;
alter table public.subjects enable row level security;
alter table public.categories enable row level security;
alter table public.questions enable row level security;
alter table public.profiles enable row level security;
alter table public.devices enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_actions enable row level security;
alter table public.notes enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_likes enable row level security;
alter table public.community_reports enable row level security;
alter table public.plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.coupons enable row level security;
alter table public.coupon_redemptions enable row level security;
alter table public.notifications enable row level security;
alter table public.push_tokens enable row level security;
alter table public.study_sessions enable row level security;
alter table public.streak_days enable row level security;
alter table public.admin_roles enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.bug_reports enable row level security;

-- content tree: authenticated read, admin write
create policy years_read on public.years for select to authenticated using (true);
create policy years_admin on public.years for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy subjects_read on public.subjects for select to authenticated using (true);
create policy subjects_admin on public.subjects for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy categories_read on public.categories for select to authenticated using (true);
create policy categories_admin on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy questions_read on public.questions for select to authenticated using (status = 'published' or public.is_admin());
create policy questions_admin on public.questions for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- profiles
create policy profiles_select on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid());

-- devices
create policy devices_own on public.devices for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy devices_admin_read on public.devices for select to authenticated using (public.is_admin());

-- user_progress
create policy progress_own on public.user_progress for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy progress_admin_read on public.user_progress for select to authenticated using (public.is_admin());

-- user_actions
create policy actions_own on public.user_actions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy actions_admin_read on public.user_actions for select to authenticated using (public.is_admin());

-- notes (private by default)
create policy notes_own on public.notes for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- community
create policy posts_read on public.community_posts for select to authenticated using (true);
create policy posts_insert on public.community_posts for insert to authenticated with check (user_id = auth.uid());
create policy posts_update on public.community_posts for update to authenticated using (user_id = auth.uid() or public.is_admin());
create policy posts_delete on public.community_posts for delete to authenticated using (user_id = auth.uid() or public.is_admin());

create policy comments_read on public.community_comments for select to authenticated using (true);
create policy comments_insert on public.community_comments for insert to authenticated with check (user_id = auth.uid());
create policy comments_delete on public.community_comments for delete to authenticated using (user_id = auth.uid() or public.is_admin());

create policy likes_read on public.community_likes for select to authenticated using (true);
create policy likes_insert on public.community_likes for insert to authenticated with check (user_id = auth.uid());
create policy likes_delete on public.community_likes for delete to authenticated using (user_id = auth.uid());

create policy reports_insert on public.community_reports for insert to authenticated with check (user_id = auth.uid());
create policy reports_admin_read on public.community_reports for select to authenticated using (public.is_admin());

-- plans / subscriptions / coupons
create policy plans_read on public.plans for select to authenticated using (true);
create policy plans_admin on public.plans for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy subs_select on public.subscriptions for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy subs_admin on public.subscriptions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy coupons_read on public.coupons for select to authenticated using (true);
create policy coupons_admin on public.coupons for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy redemptions_own on public.coupon_redemptions for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy redemptions_insert on public.coupon_redemptions for insert to authenticated with check (user_id = auth.uid());

-- notifications / push / study
create policy notif_own on public.notifications for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy push_own on public.push_tokens for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy sessions_own on public.study_sessions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy sessions_admin_read on public.study_sessions for select to authenticated using (public.is_admin());
create policy streak_own on public.streak_days for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy streak_admin_read on public.streak_days for select to authenticated using (public.is_admin());

-- admin
create policy admin_roles_self on public.admin_roles for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy admin_roles_admin on public.admin_roles for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy audit_admin_only on public.admin_audit_logs for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- bug reports
create policy bugs_insert on public.bug_reports for insert to authenticated with check (user_id = auth.uid());
create policy bugs_select on public.bug_reports for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy bugs_admin_update on public.bug_reports for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- =========================================================
-- SEED: years -> subjects -> categories (from client PDF)
-- =========================================================
insert into public.years (name, order_index) values
 ('1st Year',1),('2nd Year',2),('3rd Year',3),('4th Year',4);

insert into public.subjects (year_id, name, order_index)
select y.id, s.name, s.ord
from (values
 ('1st Year','Anatomy',1),('1st Year','Biochemistry',2),('1st Year','Physiology',3),
 ('2nd Year','Microbiology',1),('2nd Year','Pathology',2),('2nd Year','Pharmacology',3),
 ('3rd Year','Preventive and Social Medicine',1),('3rd Year','Forensic Medicine & Toxicology',2),('3rd Year','Ophthalmology',3),('3rd Year','Otorhinolaryngology [ENT]',4),
 ('4th Year','General Medicine',1),('4th Year','General Surgery',2),('4th Year','Obstetrics and Gynaecology',3),('4th Year','Pediatrics',4),('4th Year','Orthopedics',5),('4th Year','Anesthesia',6),('4th Year','Psychiatry',7),('4th Year','Dermatology',8),('4th Year','Radiology',9)
) as s(year_name, name, ord)
join public.years y on y.name = s.year_name;

insert into public.categories (subject_id, name, order_index)
select sub.id, c.name, c.ord
from (values
 ('Anatomy','Must Master / Exam Essentials',1),('Anatomy','Spotter',2),('Anatomy','OSCE',3),('Anatomy','Histology',4),('Anatomy','Embryology',5),('Anatomy','Bones',6),('Anatomy','Surface Markings',7),('Anatomy','X-Ray',8),
 ('Biochemistry','Must Master / Exam Essentials',1),('Biochemistry','Spotter',2),('Biochemistry','OSCE',3),('Biochemistry','Lab Stations',4),('Biochemistry','Instruments',5),
 ('Physiology','Must Master / Exam Essentials',1),('Physiology','Spotter',2),('Physiology','OSCE',3),('Physiology','Tests',4),('Physiology','Case Performa',5),
 ('Microbiology','Must Master / Exam Essentials',1),('Microbiology','Spotter',2),('Microbiology','OSCE',3),('Microbiology','Microscopy',4),
 ('Pathology','Must Master / Exam Essentials',1),('Pathology','Gross Specimens',2),('Pathology','Histology and Cytology Slides',3),('Pathology','OSCE',4),
 ('Pharmacology','Must Master / Exam Essentials',1),('Pharmacology','OSCE',2),('Pharmacology','Prescription Form & Audit',3),('Pharmacology','OSPE',4),
 ('Preventive and Social Medicine','Must Master / Exam Essentials',1),('Preventive and Social Medicine','Spotter',2),('Preventive and Social Medicine','OSCE',3),('Preventive and Social Medicine','Case Perform',4),('Preventive and Social Medicine','Nutrition',5),
 ('Forensic Medicine & Toxicology','Must Master / Exam Essentials',1),('Forensic Medicine & Toxicology','Spotter',2),('Forensic Medicine & Toxicology','OSCE',3),('Forensic Medicine & Toxicology','Certificate Writing',4),('Forensic Medicine & Toxicology','Bones and X-Ray',5),
 ('Ophthalmology','Must Master / Exam Essentials',1),('Ophthalmology','Spotter',2),('Ophthalmology','OSCE',3),('Ophthalmology','Case Perform',4),('Ophthalmology','Instruments',5),
 ('Otorhinolaryngology [ENT]','Must Master / Exam Essentials',1),('Otorhinolaryngology [ENT]','Spotter',2),('Otorhinolaryngology [ENT]','OSCE',3),('Otorhinolaryngology [ENT]','Case Perform',4),('Otorhinolaryngology [ENT]','Instruments',5),
 ('General Medicine','Must Master / Exam Essentials',1),('General Medicine','Spotter',2),('General Medicine','OSCE',3),('General Medicine','Case Performa',4),('General Medicine','X-Rays',5),('General Medicine','Drugs',6),
 ('General Surgery','Must Master / Exam Essentials',1),('General Surgery','Spotter',2),('General Surgery','OSCE',3),('General Surgery','Instruments and X-Rays',4),('General Surgery','Case Performa',5),
 ('Obstetrics and Gynaecology','Must Master / Exam Essentials',1),('Obstetrics and Gynaecology','Spotter',2),('Obstetrics and Gynaecology','Drugs',3),('Obstetrics and Gynaecology','OSCE',4),('Obstetrics and Gynaecology','Labor',5),('Obstetrics and Gynaecology','Case Performa',6),('Obstetrics and Gynaecology','Instruments',7),
 ('Pediatrics','Must Master / Exam Essentials',1),('Pediatrics','Spotter',2),('Pediatrics','OSCE',3),('Pediatrics','Instruments and X-Rays',4),('Pediatrics','Case Performa',5),('Pediatrics','Nutrition',6),('Pediatrics','Vaccine',7),('Pediatrics','Drugs',8),
 ('Orthopedics','Must Master / Exam Essentials',1),('Orthopedics','Spotter',2),('Orthopedics','OSCE',3),('Orthopedics','Instruments and X-Rays',4),('Orthopedics','Case Perform',5),
 ('Anesthesia','Must Master / Exam Essentials',1),('Anesthesia','Instruments',2),('Anesthesia','Drugs',3),
 ('Psychiatry','Must Master / Exam Essentials',1),
 ('Dermatology','Must Master / Exam Essentials',1),('Dermatology','Spotter',2),
 ('Radiology','Must Master / Exam Essentials',1),('Radiology','X-Ray',2),('Radiology','USG',3),('Radiology','CT',4),('Radiology','MRI',5)
) as c(subject_name, name, ord)
join public.subjects sub on sub.name = c.subject_name;
