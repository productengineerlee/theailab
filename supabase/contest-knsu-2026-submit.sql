-- ============================================================
-- 2026 한국체육대학교 AI 활용 사례 공모전 2차: 작품 제출
-- contest-knsu-2026.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요. 여러 번 실행해도 안전합니다.
--
-- 파일은 비공개 저장소(contest)에 둡니다. 신청자는 접수번호와 연락처로 받은 자리에만 올릴 수 있고,
-- 내려받기와 삭제는 관리자만 합니다. 제출 기간은 사이트(src/content/site.ts)가 확인하고,
-- DB는 제출 시각을 남깁니다. 마감 뒤에 바뀐 제출은 관리자 화면에 표시됩니다.
-- ============================================================

create table if not exists public.contest_submissions (
  entry_id      uuid primary key references public.contest_entries (id) on delete cascade,
  created_at    timestamptz not null default now(),   -- 처음 제출한 시각
  submitted_at  timestamptz not null default now(),   -- 마지막으로 제출한 시각 (서약 동의 시각)
  title         text not null check (char_length(title) between 1 and 100),
  topic         text not null check (char_length(topic) between 1 and 100),
  summary       text not null check (char_length(summary) between 1 and 300),
  result_url    text check (result_url ~ '^https?://' and char_length(result_url) <= 500),
  video_url     text check (video_url ~ '^https?://' and char_length(video_url) <= 500)
);

-- attached = false: 올릴 자리만 받았거나, 다시 제출하면서 뺀 파일
create table if not exists public.contest_files (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  entry_id    uuid not null references public.contest_entries (id) on delete cascade,
  kind        text not null check (kind in ('report', 'result', 'extra')),
  name        text not null check (char_length(name) between 1 and 200),
  path        text not null unique,
  size        bigint not null check (size > 0),
  attached    boolean not null default false
);
create index if not exists contest_files_entry_idx on public.contest_files (entry_id);

alter table public.contest_submissions enable row level security;
alter table public.contest_files enable row level security;

drop policy if exists "contest_submissions: 관리자" on public.contest_submissions;
create policy "contest_submissions: 관리자" on public.contest_submissions
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "contest_files: 관리자" on public.contest_files;
create policy "contest_files: 관리자" on public.contest_files
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 신청자용 함수 ─────────────

-- 종류별 파일 크기 제한 (src/lib/contest.ts의 CONTEST_FILE_RULES와 같게 둡니다)
create or replace function public.contest_file_max(p_kind text)
returns bigint language sql immutable set search_path = public
as $$ select case when p_kind = 'extra' then 52428800 else 209715200 end::bigint; $$;

-- 파일 올릴 자리 받기 → {"id", "path"}. 자리는 2시간 동안 쓸 수 있습니다.
create or replace function public.contest_upload_slot(p_receipt text, p_phone text, p_kind text, p_name text, p_size bigint)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.contest_entry_id(p_receipt, p_phone);
  f uuid := gen_random_uuid();
  ext text := lower(substring(p_name from '\.([A-Za-z0-9]{1,5})$'));
  p text;
begin
  if e is null then return jsonb_build_object('error', 'not_found'); end if;
  if ext is null or p_size > public.contest_file_max(p_kind) then return jsonb_build_object('error', 'bad_file'); end if;
  perform 1 from public.contest_entries where id = e for update;
  if (select count(*) from public.contest_files where entry_id = e) >= 60 then return jsonb_build_object('error', 'limit'); end if;
  p := 'knsu-2026/' || e || '/' || f || '.' || ext;
  insert into public.contest_files (id, entry_id, kind, name, path, size) values (f, e, p_kind, p_name, p, p_size);
  return jsonb_build_object('id', f, 'path', p);
end;
$$;

-- 저장소 정책에서 쓰는 확인: 방금 받은 자리인가
create or replace function public.contest_upload_allowed(p_path text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.contest_files
    where path = p_path and not attached and created_at > now() - interval '2 hours');
$$;

-- 제출 (다시 제출하면 내용을 바꿉니다). p_files에 없는 파일은 제출물에서 빠집니다.
create or replace function public.contest_submit(
  p_receipt text, p_phone text, p_title text, p_topic text, p_summary text,
  p_result_url text, p_video_url text, p_files uuid[]
) returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.contest_entry_id(p_receipt, p_phone);
  n_report int; n_result int; n_extra int; n_all int;
begin
  if e is null then return 'not_found'; end if;
  perform 1 from public.contest_entries where id = e for update;

  -- 실제로 올라온 파일만 셉니다.
  select count(*) filter (where f.kind = 'report'), count(*) filter (where f.kind = 'result'),
         count(*) filter (where f.kind = 'extra'), count(*)
    into n_report, n_result, n_extra, n_all
  from public.contest_files f
  join storage.objects o on o.bucket_id = 'contest' and o.name = f.path
  where f.entry_id = e and f.id = any (p_files)
    and coalesce((o.metadata ->> 'size')::bigint, f.size) <= public.contest_file_max(f.kind);

  if n_all <> coalesce(array_length(p_files, 1), 0) then return 'file_missing'; end if;
  if n_report <> 1 then return 'no_report'; end if;
  if n_result = 0 and nullif(trim(p_result_url), '') is null then return 'no_result'; end if;
  if n_result > 3 or n_extra > 3 then return 'too_many'; end if;

  update public.contest_files set attached = (id = any (p_files)) where entry_id = e;
  insert into public.contest_submissions (entry_id, title, topic, summary, result_url, video_url)
  values (e, trim(p_title), trim(p_topic), trim(p_summary), nullif(trim(p_result_url), ''), nullif(trim(p_video_url), ''))
  on conflict (entry_id) do update set submitted_at = now(), title = excluded.title, topic = excluded.topic,
    summary = excluded.summary, result_url = excluded.result_url, video_url = excluded.video_url;
  return 'ok';
end;
$$;

-- 내 제출 조회 (제출한 적이 없으면 null)
create or replace function public.contest_my_submission(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'submittedAt', s.submitted_at, 'title', s.title, 'topic', s.topic, 'summary', s.summary,
    'resultUrl', s.result_url, 'videoUrl', s.video_url,
    'files', coalesce((
      select jsonb_agg(jsonb_build_object('id', f.id, 'kind', f.kind, 'name', f.name, 'size', f.size) order by f.created_at)
      from public.contest_files f where f.entry_id = s.entry_id and f.attached), '[]'::jsonb))
  from public.contest_submissions s
  where s.entry_id = public.contest_entry_id(p_receipt, p_phone);
$$;

revoke all on function public.contest_upload_slot(text, text, text, text, bigint) from public;
revoke all on function public.contest_upload_allowed(text) from public;
revoke all on function public.contest_submit(text, text, text, text, text, text, text, uuid[]) from public;
revoke all on function public.contest_my_submission(text, text) from public;
grant execute on function public.contest_upload_slot(text, text, text, text, bigint) to anon, authenticated;
grant execute on function public.contest_upload_allowed(text) to anon, authenticated;
grant execute on function public.contest_submit(text, text, text, text, text, text, text, uuid[]) to anon, authenticated;
grant execute on function public.contest_my_submission(text, text) to anon, authenticated;

-- ───────────── 비공개 저장소 (파일 하나 200MB까지) ─────────────
-- 대시보드 Storage > Settings의 전체 업로드 한도(Global file size limit)도 200MB 이상이어야 합니다.
insert into storage.buckets (id, name, public, file_size_limit)
values ('contest', 'contest', false, 209715200)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

drop policy if exists "contest: 받은 자리에 올리기" on storage.objects;
create policy "contest: 받은 자리에 올리기" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'contest' and public.contest_upload_allowed(name));

drop policy if exists "contest: 관리자 조회" on storage.objects;
create policy "contest: 관리자 조회" on storage.objects
  for select to authenticated using (bucket_id = 'contest' and public.is_admin());

drop policy if exists "contest: 관리자 삭제" on storage.objects;
create policy "contest: 관리자 삭제" on storage.objects
  for delete to authenticated using (bucket_id = 'contest' and public.is_admin());
