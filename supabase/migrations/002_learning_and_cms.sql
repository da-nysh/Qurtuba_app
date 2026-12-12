create table public.people (
  id uuid primary key default gen_random_uuid(),
  person_type text not null check (person_type in ('speaker', 'author', 'scholar', 'instructor', 'staff')),
  slug text not null unique,
  profile_media_id uuid references public.media_assets(id),
  created_at timestamptz not null default now()
);

create table public.person_translations (
  person_id uuid not null references public.people(id) on delete cascade,
  locale public.locale_code not null,
  name text not null,
  title text,
  biography text,
  primary key (person_id, locale)
);

create table public.lectures (
  id uuid primary key references public.content_items(id) on delete cascade,
  speaker_id uuid references public.people(id),
  duration_seconds integer check (duration_seconds >= 0),
  format text not null check (format in ('audio', 'video', 'audio_video', 'external')),
  transcript text,
  download_allowed boolean not null default false,
  media_id uuid references public.media_assets(id),
  external_url text,
  difficulty text
);

create table public.playlists (
  id uuid primary key references public.content_items(id) on delete cascade,
  speaker_id uuid references public.people(id),
  cover_media_id uuid references public.media_assets(id)
);

create table public.playlist_lectures (
  playlist_id uuid not null references public.playlists(id) on delete cascade,
  lecture_id uuid not null references public.lectures(id) on delete cascade,
  position integer not null check (position >= 1),
  primary key (playlist_id, lecture_id),
  unique (playlist_id, position)
);

create table public.library_items (
  id uuid primary key references public.content_items(id) on delete cascade,
  item_type text not null check (item_type in ('book', 'pdf', 'document', 'reference')),
  author_id uuid references public.people(id),
  publisher text,
  publication_date date,
  edition text,
  isbn text,
  cover_media_id uuid references public.media_assets(id),
  file_media_id uuid references public.media_assets(id),
  download_allowed boolean not null default false
);

create table public.articles (
  id uuid primary key references public.content_items(id) on delete cascade,
  author_id uuid references public.people(id),
  references text,
  reading_time_minutes integer check (reading_time_minutes >= 1)
);

create table public.courses (
  id uuid primary key references public.content_items(id) on delete cascade,
  instructor_id uuid references public.people(id),
  difficulty text,
  enrollment_mode text not null check (enrollment_mode in ('public', 'registration', 'restricted')),
  cover_media_id uuid references public.media_assets(id)
);

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  position integer not null check (position >= 1),
  title text not null,
  description text,
  unique (course_id, position)
);

create table public.course_lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.course_modules(id) on delete cascade,
  position integer not null check (position >= 1),
  title text not null,
  lesson_type text not null check (lesson_type in ('audio', 'video', 'reading', 'quiz')),
  media_id uuid references public.media_assets(id),
  body text,
  unique (module_id, position)
);

create table public.course_enrollments (
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  primary key (course_id, student_id)
);

create table public.lesson_progress (
  lesson_id uuid not null references public.course_lessons(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  completed boolean not null default false,
  progress_seconds integer not null default 0,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (lesson_id, student_id)
);

create table public.bookmarks (
  content_id uuid not null references public.content_items(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (content_id, user_id)
);

create table public.learning_history (
  content_id uuid not null references public.content_items(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  progress_seconds integer not null default 0,
  last_viewed_at timestamptz not null default now(),
  primary key (content_id, user_id)
);

alter table public.people enable row level security;
alter table public.person_translations enable row level security;
alter table public.lectures enable row level security;
alter table public.playlists enable row level security;
alter table public.playlist_lectures enable row level security;
alter table public.library_items enable row level security;
alter table public.articles enable row level security;
alter table public.courses enable row level security;
alter table public.course_modules enable row level security;
alter table public.course_lessons enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.learning_history enable row level security;

create policy "Public people are visible"
  on public.people for select using (true);
create policy "Public person translations are visible"
  on public.person_translations for select using (true);

create policy "Management manages people"
  on public.people for all
  using (public.has_management_role())
  with check (public.has_management_role());
create policy "Management manages person translations"
  on public.person_translations for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public lectures are visible"
  on public.lectures for select
  using (exists (
    select 1 from public.content_items ci
    where ci.id = lectures.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages lectures"
  on public.lectures for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public playlists are visible"
  on public.playlists for select
  using (exists (
    select 1 from public.content_items ci
    where ci.id = playlists.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages playlists"
  on public.playlists for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Public playlist lectures are visible"
  on public.playlist_lectures for select using (true);
create policy "Management manages playlist lectures"
  on public.playlist_lectures for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public library items are visible"
  on public.library_items for select
  using (exists (
    select 1 from public.content_items ci
    where ci.id = library_items.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages library items"
  on public.library_items for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public articles are visible"
  on public.articles for select
  using (exists (
    select 1 from public.content_items ci
    where ci.id = articles.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages articles"
  on public.articles for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Published public courses are visible"
  on public.courses for select
  using (exists (
    select 1 from public.content_items ci
    where ci.id = courses.id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages courses"
  on public.courses for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Public course structure is visible"
  on public.course_modules for select
  using (exists (
    select 1
    from public.courses c
    join public.content_items ci on ci.id = c.id
    where c.id = course_modules.course_id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages course modules"
  on public.course_modules for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Public lesson structure is visible"
  on public.course_lessons for select
  using (exists (
    select 1
    from public.course_modules cm
    join public.courses c on c.id = cm.course_id
    join public.content_items ci on ci.id = c.id
    where cm.id = course_lessons.module_id
      and ci.publication_status = 'published'
      and ci.access_level = 'public'
  ));
create policy "Management manages course lessons"
  on public.course_lessons for all
  using (public.has_management_role())
  with check (public.has_management_role());

create policy "Students view their enrollments"
  on public.course_enrollments for select
  using (student_id = auth.uid());
create policy "Students manage their enrollments"
  on public.course_enrollments for insert
  with check (student_id = auth.uid());

create policy "Students manage lesson progress"
  on public.lesson_progress for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy "Users manage bookmarks"
  on public.bookmarks for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users manage learning history"
  on public.learning_history for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
