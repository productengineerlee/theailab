-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 4차: 결과 발표
-- contest-edu-poten.sql, -submit.sql, -review.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 시험 심사의 결과는 본인의 '내 신청 확인'에만 나오고, 공개 명단(poten_winner_list)에는 들어가지 않습니다.
-- ============================================================

-- 발표한 수상 명단. 발표할 때 신청 자료에서 복사하고, 신청을 지우면 함께 지웁니다.
create table if not exists public.poten_winners (
  id          uuid primary key default gen_random_uuid(),
  entry_id    uuid unique references public.poten_entries (id) on delete cascade,
  is_trial    boolean not null,
  track       text not null check (track in ('learning', 'creative', 'vision')),
  award       text not null check (award in ('대상', '최우수상', '우수상', '장려상')),
  sort_order  int not null,
  team_name   text,
  members     jsonb not null,   -- [{department, name}] 대표자부터. 학번과 연락처는 넣지 않습니다.
  title       text not null,
  summary     text not null
);

alter table public.poten_review_state add column if not exists announced_at timestamptz;
-- 발표한 상태에서는 심사 확정을 취소할 수 없습니다.
alter table public.poten_review_state drop constraint if exists poten_review_state_announced;
alter table public.poten_review_state add constraint poten_review_state_announced
  check (announced_at is null or finalized_at is not null);

alter table public.poten_winners enable row level security;
drop policy if exists "poten_winners: 관리자" on public.poten_winners;
create policy "poten_winners: 관리자" on public.poten_winners
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 관리자용: 명단 미리 보기, 발표 / 발표 취소 ─────────────
create or replace function public.poten_award_rows(p_trial boolean)
returns table (entry_id uuid, track text, award text, sort_order int, team_name text, members jsonb, title text, summary text)
language sql stable security definer set search_path = public
as $$
  select e.id, e.track, r.award, array_position(array['대상', '최우수상', '우수상', '장려상'], r.award), e.team_name,
         (select jsonb_agg(jsonb_build_object('department', m.department, 'name', m.name) order by m.position)
          from public.poten_members m where m.entry_id = e.id),
         s.title, s.summary
  from public.poten_reviews r
  join public.poten_entries e on e.id = r.entry_id
  join public.poten_submissions s on s.entry_id = r.entry_id
  where public.is_admin() and e.is_trial = p_trial and r.award is not null and r.check_status = 'ok'
  order by 4, s.title;
$$;

create or replace function public.poten_announce(p_trial boolean, p_on boolean)
returns text
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  perform 1 from public.poten_review_state where is_trial = p_trial and finalized_at is not null for update;
  if not found then return 'not_finalized'; end if;
  delete from public.poten_winners where is_trial = p_trial;
  if p_on then
    insert into public.poten_winners (entry_id, is_trial, track, award, sort_order, team_name, members, title, summary)
    select a.entry_id, p_trial, a.track, a.award, a.sort_order, a.team_name, a.members, a.title, a.summary
    from public.poten_award_rows(p_trial) a;
  end if;
  update public.poten_review_state set announced_at = case when p_on then now() end where is_trial = p_trial;
  return 'ok';
end;
$$;

-- ───────────── 누구나: 발표한 수상 명단 (시험 제외) ─────────────
create or replace function public.poten_winner_list()
returns table (track text, award text, sort_order int, team_name text, members jsonb, title text, summary text)
language sql stable security definer set search_path = public
as $$
  select w.track, w.award, w.sort_order, w.team_name, w.members, w.title, w.summary
  from public.poten_winners w where not w.is_trial order by w.sort_order, w.title;
$$;

-- ───────────── 신청자용: 내 결과. 등급(award)은 발표한 뒤에만 채웁니다. ─────────────
create or replace function public.poten_my_result(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object('announced', s.announced_at is not null, 'award', case when s.announced_at is not null then w.award end)
  from public.poten_entries e
  join public.poten_review_state s on s.is_trial = e.is_trial
  left join public.poten_winners w on w.entry_id = e.id
  where e.id = public.poten_entry_id(p_receipt, p_phone);
$$;

revoke all on function public.poten_award_rows(boolean) from public, anon;
revoke all on function public.poten_announce(boolean, boolean) from public, anon;
revoke all on function public.poten_winner_list() from public;
revoke all on function public.poten_my_result(text, text) from public;
grant execute on function public.poten_award_rows(boolean) to authenticated;
grant execute on function public.poten_announce(boolean, boolean) to authenticated;
grant execute on function public.poten_winner_list() to anon, authenticated;
grant execute on function public.poten_my_result(text, text) to anon, authenticated;
