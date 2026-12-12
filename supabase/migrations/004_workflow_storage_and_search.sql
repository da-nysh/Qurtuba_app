alter table public.content_items
  add column if not exists scheduled_publish_at timestamptz;

create table if not exists public.workflow_events (
  id bigint generated always as identity primary key,
  content_id uuid not null references public.content_items(id) on delete cascade,
  actor_id uuid references public.profiles(id),
  from_status public.publication_status,
  to_status public.publication_status not null,
  note text,
  created_at timestamptz not null default now()
);

alter table public.workflow_events enable row level security;

create or replace function public.can_publish()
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
      and role in ('reviewer', 'administrator', 'super_administrator')
  );
$$;

create or replace function public.enforce_publication_workflow()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' and old.publication_status is distinct from new.publication_status then
    if new.publication_status = 'approved'
      and not public.can_publish() then
      raise exception 'Only reviewers and administrators may approve content';
    end if;

    if new.publication_status = 'published'
      and not public.can_publish() then
      raise exception 'Only reviewers and administrators may publish content';
    end if;

    if new.publication_status = 'archived'
      and not public.can_publish() then
      raise exception 'Only reviewers and administrators may archive content';
    end if;

    if old.publication_status = 'published'
      and new.publication_status = 'draft' then
      raise exception 'Published content must be archived before returning to draft';
    end if;

    insert into public.workflow_events (
      content_id,
      actor_id,
      from_status,
      to_status
    )
    values (
      new.id,
      auth.uid(),
      old.publication_status,
      new.publication_status
    );
  end if;

  if new.publication_status = 'published' then
    new.published_at = coalesce(new.published_at, now());
  end if;

  return new;
end;
$$;

drop trigger if exists enforce_publication_workflow on public.content_items;
create trigger enforce_publication_workflow
  before update on public.content_items
  for each row execute function public.enforce_publication_workflow();

create policy "Management reads workflow events"
  on public.workflow_events for select
  using (public.has_management_role());

create policy "Management creates workflow events"
  on public.workflow_events for insert
  with check (public.has_management_role());

alter table public.search_index
  drop constraint if exists search_index_pkey;

alter table public.search_index
  add constraint search_index_pkey
  primary key (content_id, locale);

create or replace function public.refresh_content_search_index()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.search_index (content_id, locale, document)
  values (
    new.content_id,
    new.locale,
    setweight(to_tsvector('simple', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(new.summary, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(new.body, '')), 'C')
  )
  on conflict (content_id, locale)
  do update set document = excluded.document;

  return new;
end;
$$;

drop trigger if exists refresh_content_search_index on public.content_translations;
create trigger refresh_content_search_index
  after insert or update on public.content_translations
  for each row execute function public.refresh_content_search_index();

drop policy if exists "Users manage submitted questions" on public.questions;

create policy "Users submit questions"
  on public.questions for insert
  with check (submitted_by = auth.uid());

create policy "Users read their submitted questions"
  on public.questions for select
  using (submitted_by = auth.uid());

create policy "Moderators read and manage questions"
  on public.questions for all
  using (
    public.has_role('scholar')
    or public.has_role('reviewer')
    or public.has_management_role()
  )
  with check (
    public.has_role('scholar')
    or public.has_role('reviewer')
    or public.has_management_role()
  );

create policy "Published public answers are visible"
  on public.questions for select
  using (status = 'published');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('public-media', 'public-media', true, 52428800, array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'audio/mpeg',
    'audio/mp4',
    'video/mp4',
    'application/pdf'
  ]),
  ('private-media', 'private-media', false, 52428800, array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'audio/mpeg',
    'audio/mp4',
    'video/mp4',
    'application/pdf'
  ])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public media objects are readable"
  on storage.objects for select
  using (bucket_id = 'public-media');

create policy "Management uploads public media"
  on storage.objects for insert
  with check (
    bucket_id = 'public-media'
    and public.has_management_role()
  );

create policy "Management manages public media"
  on storage.objects for update
  using (
    bucket_id = 'public-media'
    and public.has_management_role()
  )
  with check (
    bucket_id = 'public-media'
    and public.has_management_role()
  );

create policy "Authenticated users read private media"
  on storage.objects for select
  using (
    bucket_id = 'private-media'
    and auth.uid() is not null
  );

create policy "Management uploads private media"
  on storage.objects for insert
  with check (
    bucket_id = 'private-media'
    and public.has_management_role()
  );

create policy "Management manages private media"
  on storage.objects for update
  using (
    bucket_id = 'private-media'
    and public.has_management_role()
  )
  with check (
    bucket_id = 'private-media'
    and public.has_management_role()
  );
