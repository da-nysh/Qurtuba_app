create type public.question_status as enum (
  'pending',
  'under_review',
  'assigned',
  'answered',
  'published'
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references public.profiles(id) on delete cascade,
  question_text text not null,
  status public.question_status not null default 'pending',
  assigned_scholar_id uuid references public.people(id),
  answer_text text,
  references text,
  published_content_id uuid references public.content_items(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quotes (
  id uuid primary key references public.content_items(id) on delete cascade,
  original_arabic text,
  attribution text,
  source_reference text,
  share_image_media_id uuid references public.media_assets(id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.campuses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  address text,
  latitude numeric,
  longitude numeric,
  cover_media_id uuid references public.media_assets(id),
  created_at timestamptz not null default now()
);

create table public.campus_translations (
  campus_id uuid not null references public.campuses(id) on delete cascade,
  locale public.locale_code not null,
  name text not null,
  description text,
  primary key (campus_id, locale)
);

create table public.academic_programs (
  id uuid primary key references public.content_items(id) on delete cascade,
  campus_id uuid references public.campuses(id),
  program_type text not null check (program_type in ('school', 'madrassa', 'academic')),
  duration text,
  admission_open boolean not null default false
);

create table public.events (
  id uuid primary key references public.content_items(id) on delete cascade,
  campus_id uuid references public.campuses(id),
  start_at timestamptz not null,
  end_at timestamptz,
  location_text text,
  cover_media_id uuid references public.media_assets(id)
);

create table public.social_services (
  id uuid primary key references public.content_items(id) on delete cascade,
  campus_id uuid references public.campuses(id),
  is_ongoing boolean not null default true
);

create table public.projects (
  id uuid primary key references public.content_items(id) on delete cascade,
  campus_id uuid references public.campuses(id),
  start_date date,
  end_date date,
  status text not null check (status in ('planned', 'active', 'completed', 'paused')),
  objectives text,
  outcomes text,
  progress_percent integer not null default 0 check (progress_percent between 0 and 100)
);

create table public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  body text,
  media_id uuid references public.media_assets(id),
  created_at timestamptz not null default now()
);

create table public.search_index (
  content_id uuid primary key references public.content_items(id) on delete cascade,
  locale public.locale_code not null,
  document tsvector not null
);

alter table public.questions enable row level security;
alter table public.quotes enable row level security;
alter table public.notifications enable row level security;
alter table public.campuses enable row level security;
alter table public.campus_translations enable row level security;
alter table public.academic_programs enable row level security;
alter table public.events enable row level security;
alter table public.social_services enable row level security;
alter table public.projects enable row level security;
alter table public.project_updates enable row level security;
alter table public.search_index enable row level security;

create policy "Users manage submitted questions"
  on public.questions for all
  using (
    submitted_by = auth.uid()
    or public.has_role('scholar')
    or public.has_role('reviewer')
    or public.has_management_role()
  )
  with check (
    submitted_by = auth.uid()
    or public.has_role('scholar')
    or public.has_role('reviewer')
    or public.has_management_role()
  );

create policy "Published public quotes are visible"
  on public.quotes for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = quotes.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages quotes"
  on public.quotes for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Users read their notifications"
  on public.notifications for select
  using (user_id = auth.uid());
create policy "Users update their notifications"
  on public.notifications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
create policy "System and management create notifications"
  on public.notifications for insert
  with check (
    user_id = auth.uid()
    or public.has_management_role()
  );

create policy "Public campuses are visible"
  on public.campuses for select using (true);
create policy "Management manages campuses"
  on public.campuses for all
  using (public.has_management_role())
  with check (public.has_management_role());
create policy "Public campus translations are visible"
  on public.campus_translations for select using (true);
create policy "Management manages campus translations"
  on public.campus_translations for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public academic programs are visible"
  on public.academic_programs for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = academic_programs.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages academic programs"
  on public.academic_programs for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public events are visible"
  on public.events for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = events.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages events"
  on public.events for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public social services are visible"
  on public.social_services for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = social_services.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages social services"
  on public.social_services for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public projects are visible"
  on public.projects for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = projects.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages projects"
  on public.projects for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Public project updates are visible"
  on public.project_updates for select
  using (exists (
    select 1
    from public.projects p
    join public.content_items ci on ci.id = p.id
    where p.id = project_updates.project_id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages project updates"
  on public.project_updates for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Search index is readable publicly"
  on public.search_index for select
  using (exists (
    select 1
    from public.content_items ci
    where ci.id = search_index.content_id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages search index"
  on public.search_index for all
  using (public.has_management_role())
  with check (public.has_management_role());

create index questions_status_created_idx
  on public.questions(status, created_at desc);
create index notifications_user_created_idx
  on public.notifications(user_id, created_at desc);
create index events_start_at_idx
  on public.events(start_at);
create index projects_status_progress_idx
  on public.projects(status, progress_percent);
create index search_index_document_idx
  on public.search_index using gin(document);
