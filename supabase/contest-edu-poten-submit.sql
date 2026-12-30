-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 2차: 작품 제출
-- contest-edu-poten.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요. 여러 번 실행해도 안전합니다.
--
-- 파일은 비공개 저장소(contest)의 edu-poten/ 폴더에 둡니다. 저장소의 관리자 조회·삭제 정책은
-- contest-knsu-2026-submit.sql에서 만든 것을 함께 씁니다. 신청자는 접수번호와 연락처로 받은 자리에만 올립니다.
-- 제출 기간은 사이트(src/content/site.ts)가 확인하고, DB는 제출 시각을 남깁니다.
-- ============================================================

create table if not exists public.poten_submissions (
  entry_id      uuid primary key references public.poten_entries (id) on delete cascade,
  created_at    timestamptz not null default now(),   -- 처음 제출한 시각
  submitted_at  timestamptz not null default now(),   -- 마지막으로 제출한 시각 (서약 동의 시각)
  title         text not null check (char_length(title) between 1 and 100),
  summary       text not null check (char_length(summary) between 1 and 300),
  result_url    text check (result_url ~ '^https?://' and char_length(result_url) <= 500)
);

-- report: 결과보고서(창의 프로젝트)·제안서(캠페인), result: 원고·콘텐츠·결과물
-- attached = false: 올릴 자리만 받았거나, 다시 제출하면서 뺀 파일
create table if not exists public.poten_files (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  entry_id    uuid not null references public.poten_entries (id) on delete cascade,
  kind        text not null check (kind in ('report', 'result')),
  name        text not null check (char_length(name) between 1 and 200),
  path        text not null unique,
  size        bigint not null check (size between 1 and 52428800),   -- 50MB (src/lib/contest.ts의 CONTEST_FILE_RULES)
  attached    boolean not null default false
);
create index if not exists poten_files_entry_idx on public.poten_files (entry_id);

alter table public.poten_submissions enable row level security;
alter table public.poten_files enable row level security;

drop policy if exists "poten_submissions: 관리자" on public.poten_submissions;
create policy "poten_submissions: 관리자" on public.poten_submissions
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "poten_files: 관리자" on public.poten_files;
create policy "poten_files: 관리자" on public.poten_files
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 신청자용 함수 ─────────────

-- 파일 올릴 자리 받기 → {"id", "path"}. 자리는 2시간 동안 쓸 수 있습니다.
create or replace function public.poten_upload_slot(p_receipt text, p_phone text, p_kind text, p_name text, p_size bigint)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.poten_entry_id(p_receipt, p_phone);
  f uuid := gen_random_uuid();
  ext text := lower(substring(p_name from '\.([A-Za-z0-9]{1,5})$'));
  p text;
begin
  if e is null then return jsonb_build_object('error', 'not_found'); end if;
  if ext is null or p_size is null or p_size not between 1 and 52428800 then return jsonb_build_object('error', 'bad_file'); end if;
  perform 1 from public.poten_entries where id = e for update;
  if (select count(*) from public.poten_files where entry_id = e) >= 60 then return jsonb_build_object('error', 'limit'); end if;
  p := 'edu-poten/' || e || '/' || f || '.' || ext;
  insert into public.poten_files (id, entry_id, kind, name, path, size) values (f, e, p_kind, p_name, p, p_size);
  return jsonb_build_object('id', f, 'path', p);
end;
$$;

-- 저장소 정책에서 쓰는 확인: 방금 받은 자리인가
create or replace function public.poten_upload_allowed(p_path text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.poten_files
    where path = p_path and not attached and created_at > now() - interval '2 hours');
$$;

-- 제출 (다시 제출하면 내용을 바꿉니다). p_files에 없는 파일은 제출물에서 빠집니다.
create or replace function public.poten_submit(
  p_receipt text, p_phone text, p_title text, p_summary text, p_result_url text, p_files uuid[]
) returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.poten_entry_id(p_receipt, p_phone);
  t text; n_report int; n_result int;
begin
  if e is null then return 'not_found'; end if;
  select track into t from public.poten_entries where id = e for update;

  -- 실제로 올라온 파일만 셉니다.
  select count(*) filter (where f.kind = 'report'), count(*) filter (where f.kind = 'result')
    into n_report, n_result
  from public.poten_files f
  join storage.objects o on o.bucket_id = 'contest' and o.name = f.path
  where f.entry_id = e and f.id = any (p_files)
    and coalesce((o.metadata ->> 'size')::bigint, f.size) <= 52428800;

  if n_report + n_result <> coalesce(array_length(p_files, 1), 0) then return 'file_missing'; end if;
  -- 학습 노하우는 원고 또는 콘텐츠만, 나머지 트랙은 보고서(제안서)도 냅니다.
  if n_report <> (case when t = 'learning' then 0 else 1 end) then return 'no_report'; end if;
  if n_result = 0 and nullif(trim(p_result_url), '') is null then return 'no_result'; end if;
  if n_result > 3 then return 'too_many'; end if;

  update public.poten_files set attached = (id = any (p_files)) where entry_id = e;
  insert into public.poten_submissions (entry_id, title, summary, result_url)
  values (e, trim(p_title), trim(p_summary), nullif(trim(p_result_url), ''))
  on conflict (entry_id) do update set submitted_at = now(), title = excluded.title,
    summary = excluded.summary, result_url = excluded.result_url;
  return 'ok';
end;
$$;

-- 내 제출 조회 (제출한 적이 없으면 null)
create or replace function public.poten_my_submission(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'submittedAt', s.submitted_at, 'title', s.title, 'summary', s.summary, 'resultUrl', s.result_url,
    'files', coalesce((
      select jsonb_agg(jsonb_build_object('id', f.id, 'kind', f.kind, 'name', f.name, 'size', f.size) order by f.created_at)
      from public.poten_files f where f.entry_id = s.entry_id and f.attached), '[]'::jsonb))
  from public.poten_submissions s
  where s.entry_id = public.poten_entry_id(p_receipt, p_phone);
$$;

revoke all on function public.poten_upload_slot(text, text, text, text, bigint) from public;
revoke all on function public.poten_upload_allowed(text) from public;
revoke all on function public.poten_submit(text, text, text, text, text, uuid[]) from public;
revoke all on function public.poten_my_submission(text, text) from public;
grant execute on function public.poten_upload_slot(text, text, text, text, bigint) to anon, authenticated;
grant execute on function public.poten_upload_allowed(text) to anon, authenticated;
grant execute on function public.poten_submit(text, text, text, text, text, uuid[]) to anon, authenticated;
grant execute on function public.poten_my_submission(text, text) to anon, authenticated;

-- ───────────── 비공개 저장소에 올리기 ─────────────
drop policy if exists "contest: 에듀-포텐 받은 자리에 올리기" on storage.objects;
create policy "contest: 에듀-포텐 받은 자리에 올리기" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'contest' and public.poten_upload_allowed(name));
