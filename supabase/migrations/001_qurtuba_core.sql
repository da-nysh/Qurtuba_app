create extension if not exists pgcrypto;

create type public.locale_code as enum ('ur', 'ar', 'en');
create type public.user_role as enum (
  'visitor',
  'member',
  'student',
  'instructor',
  'scholar',
  'editor',
  'reviewer',
  'administrator',
  'super_administrator'
);
create type public.publication_status as enum (
  'draft',
  'in_review',
  'approved',
  'published',
  'archived'
);
create type public.access_level as enum ('public', 'registered', 'enrolled', 'restricted');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  avatar_url text,
  preferred_locale public.locale_code not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null,
  granted_by uuid references public.profiles(id),
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.category_translations (
  category_id uuid not null references public.categories(id) on delete cascade,
  locale public.locale_code not null,
  title text not null,
  description text,
  primary key (category_id, locale)
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.tag_translations (
  tag_id uuid not null references public.tags(id) on delete cascade,
  locale public.locale_code not null,
  title text not null,
  primary key (tag_id, locale)
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_bucket text not null,
  storage_path text not null,
  media_type text not null,
  file_name text not null,
  file_size bigint,
  uploaded_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  unique (storage_bucket, storage_path)
);

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  content_type text not null,
  slug text not null,
  original_locale public.locale_code not null,
  publication_status public.publication_status not null default 'draft',
  access_level public.access_level not null default 'public',
  cover_media_id uuid references public.media_assets(id),
  created_by uuid not null references public.profiles(id),
  published_at timestamptz,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (content_type, slug)
);

create table public.content_translations (
  content_id uuid not null references public.content_items(id) on delete cascade,
  locale public.locale_code not null,
  title text not null,
  summary text,
  body text,
  seo_title text,
  seo_description text,
  updated_at timestamptz not null default now(),
  primary key (content_id, locale)
);

create table public.content_categories (
  content_id uuid not null references public.content_items(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  primary key (content_id, category_id)
);

create table public.content_tags (
  content_id uuid not null references public.content_items(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (content_id, tag_id)
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index content_items_status_access_idx
  on public.content_items(publication_status, access_level);
create index content_translations_locale_idx
  on public.content_translations(locale);
create index audit_logs_actor_created_idx
  on public.audit_logs(actor_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.categories enable row level security;
alter table public.category_translations enable row level security;
alter table public.tags enable row level security;
alter table public.tag_translations enable row level security;
alter table public.media_assets enable row level security;
alter table public.content_items enable row level security;
alter table public.content_translations enable row level security;
alter table public.content_categories enable row level security;
alter table public.content_tags enable row level security;
alter table public.audit_logs enable row level security;

create or replace function public.has_role(required_role public.user_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = required_role
  );
$$;

create or replace function public.has_management_role()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role in ('editor', 'reviewer', 'administrator', 'super_administrator')
  );
$$;

create policy "Public profiles are visible"
  on public.profiles for select
  using (true);

create policy "Users update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Management reads user roles"
  on public.user_roles for select
  using (auth.uid() = user_id or public.has_management_role());

create policy "Administrators manage user roles"
  on public.user_roles for all
  using (
    public.has_role('administrator') or public.has_role('super_administrator')
  )
  with check (
    public.has_role('administrator') or public.has_role('super_administrator')
  );

create policy "Public categories are visible"
  on public.categories for select using (true);
create policy "Public category translations are visible"
  on public.category_translations for select using (true);
create policy "Public tags are visible"
  on public.tags for select using (true);
create policy "Public tag translations are visible"
  on public.tag_translations for select using (true);
create policy "Public content taxonomy links are visible"
  on public.content_categories for select using (true);
create policy "Public content tag links are visible"
  on public.content_tags for select using (true);

create policy "Public published content is visible"
  on public.content_items for select
  using (
    publication_status = 'published'
    and access_level = 'public'
  );

create policy "Registered users read registered content"
  on public.content_items for select
  using (
    auth.uid() is not null
    and publication_status = 'published'
    and access_level in ('registered', 'public')
  );

create policy "Management reads and manages content"
  on public.content_items for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public translations are visible"
  on public.content_translations for select
  using (
    exists (
      select 1
      from public.content_items ci
      where ci.id = content_id
        and ci.publication_status = 'published'
        and ci.access_level = 'public'
    )
  );

create policy "Management manages translations"
  on public.content_translations for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Media owners and management read media"
  on public.media_assets for select
  using (uploaded_by = auth.uid() or public.has_management_role());

create policy "Authenticated users upload media"
  on public.media_assets for insert
  with check (auth.uid() = uploaded_by);

create policy "Media owners and management update media"
  on public.media_assets for update
  using (uploaded_by = auth.uid() or public.has_management_role())
  with check (uploaded_by = auth.uid() or public.has_management_role());

create policy "Management reads audit logs"
  on public.audit_logs for select
  using (
    public.has_role('administrator') or public.has_role('super_administrator')
  );

create policy "Authenticated users create audit logs"
  on public.audit_logs for insert
  with check (auth.uid() = actor_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', ''));
  insert into public.user_roles (user_id, role)
  values (new.id, 'member');
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
