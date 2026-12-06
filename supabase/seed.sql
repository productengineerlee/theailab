-- 더에이아이랩 초기 데이터
-- schema.sql을 먼저 실행한 뒤, Supabase SQL Editor에서 이 파일 전체를 한 번 실행하세요.
-- 여러 번 실행해도 같은 항목은 다시 들어가지 않습니다(이미 있으면 건너뜀).
-- src/content/seed.ts에서 만든 파일입니다.
--
-- 1~3: 실제 정보(전문가·언론 보도)와 실적 숫자 → 공개 상태로 넣습니다.
-- 4: 예시 레퍼런스·결과물·채용 공고 → 실제 고객 실적이 아니므로 '비공개'로 넣습니다.
--    관리자 화면에서 실제 내용으로 고친 뒤 '사이트에 공개'를 켜거나, 필요 없으면 지우세요.

begin;

-- ───────── 1. 실적 숫자 [확정 필요] ─────────
insert into public.site_stats (key, label, value, suffix, sort_order)
values ('orgs', '교육 기관·기업', '100', '+', 1)
on conflict (key) do nothing;
insert into public.site_stats (key, label, value, suffix, sort_order)
values ('learners', '누적 수강생', '10,000', '+', 2)
on conflict (key) do nothing;
insert into public.site_stats (key, label, value, suffix, sort_order)
values ('hours', '누적 교육 시간', '5,000', 'h+', 3)
on conflict (key) do nothing;
insert into public.site_stats (key, label, value, suffix, sort_order)
values ('satisfaction', '평균 만족도', '4.7', '/5', 4)
on conflict (key) do nothing;

-- ───────── 2. 전문가 ─────────
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('kwon-sujeong', '권수정', '프롬인사이트 대표 · AI 교육 강사', array['education', 'ax']::text[], array['생성형 AI 활용', 'AI 에이전트', '데이터 분석', '최적화']::text[], '운영 연구(최적화) 박사이자 창업가로, 데이터 분석부터 생성형 AI·AI 에이전트 활용까지 가르칩니다.', '/images/experts/kwon-sujeong.png', array['서울대학교 산업공학 박사 (2014–2019) · 운영 연구(정수 프로그래밍) 전공', '서울대학교 산업공학 석사 (2009–2011)', '서울대학교 컴퓨터공학 학사 (2001–2006)']::text[], array['현) 프롬인사이트 주식회사 설립, 대표이사', 'Quantit 주식회사(이전 Qvious Inc.) 창업, 회사 매각·합병 경험', '최적화·데이터 분석·운영 관리·프로그래밍(C, Python) 분야 기관 강의 다수', '리스크 관리·포트폴리오 최적화·IT 컨설팅', '파생상품 구조·가격 책정 분석']::text[], array['창원대학교 교직원 대상 생성형 AI 활용 (2026.08)', '전주시 재직자 대상 생성형 AI 활용 (2026.11)', '가천대학교 AI Agent (2026.11)']::text[], true, 1)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('lee-sangmin', '이상민', '더에이아이랩 이사 · AI 교육 강사', array['education', 'ax']::text[], array['데이터 분석', '인공지능', 'ChatGPT', 'AICE']::text[], '데이터 분석·인공지능·ChatGPT·AICE 과정을 직접 개발하고 가르칩니다.', '/images/experts/lee-sangmin.webp', array['서울대학교 산업공학 석박사통합과정 박사 수료 (2000.03–2004.02)', '서울대학교 산업공학 학사 (1995.03–2000.02)']::text[], array['현) 더에이아이랩 강사(이사), 과정 개발 및 강의 (2022.03–)']::text[], array['2024년 과학기술정보통신부 호남권 ICT이노베이션 우수강사 시상', '2025년 서울시 서초구 청년 대상 AICE Basic 과정: 합격률 96%, 만족도 100%']::text[], true, 2)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('jeong-wonjun', '정원준', '퀀팃 금융모델본부 전략모델링', array['education']::text[], array['데이터 분석', '금융 데이터', '회귀분석', 'React Native']::text[], '금융공학 석사이자 회계법인·컨설팅 출신으로, 데이터 분석과 실무 문제 해결을 가르칩니다.', null, array['한국과학기술원(KAIST) 대학원 금융공학과 석사 (2018.02–2020.01)', '연세대학교 경제학과 학사 (2014.03–2016.08)', '웅지세무대학교 회계정보학과 전문학사 (2007.02–2009.02)', 'ADsP(데이터분석 준전문가) 자격 보유']::text[], array['현) 퀀팃 금융모델본부 전략모델링 (2022.08–)', '큐비어스 평가모델본부 책임연구원 (2021.12–2022.07)', '키스자산평가 금융컨설팅실 과장 (2019.12–2021.10)', '삼정회계법인 Banking&Finance1 Senior (2016.07–2018.02)', '대한민국 공군 공군본부 감사과 중위 (2011.07–2014.06)', '국가회계지원단 국가보훈처 파견 지원단원 (2010.02–2010.05)']::text[], array['React Native를 활용한 모바일 앱 개발 (오즈코딩스쿨, 웹 개발 초격차 캠프)']::text[], true, 3)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('lee-jumin', '이주민', '경희사이버대학교 교수', array['education']::text[], '{}'::text[], null, null, '{}'::text[], '{}'::text[], '{}'::text[], true, 4)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('yoon-suyeon', '윤수연', '국민대학교 교수', array['education']::text[], '{}'::text[], null, null, '{}'::text[], '{}'::text[], '{}'::text[], true, 5)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('park-jeongho', '박정호', null, array['education']::text[], '{}'::text[], null, null, '{}'::text[], '{}'::text[], '{}'::text[], true, 6)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('cha-seongjae', '차성재', null, array['education']::text[], '{}'::text[], null, null, '{}'::text[], '{}'::text[], '{}'::text[], true, 7)
on conflict (slug) do nothing;
insert into public.experts (slug, name, title, areas, tags, summary, photo_url, profile, career, highlights, is_published, sort_order)
values ('jo-wooyeon', '조우연', null, array['education']::text[], '{}'::text[], null, null, '{}'::text[], '{}'::text[], '{}'::text[], true, 8)
on conflict (slug) do nothing;

-- ───────── 3. 언론 보도 ─────────
insert into public.press (title, outlet, category, published_at, url, image_url, summary, is_published, sort_order)
select '점심시간 잊은 베트남 대학생들…''AICE''로 AI 역량 키웠다', '한국경제', 'AI 교육', '2026-11-24', 'https://www.hankyung.com/article/202611234075i', '/images/press/2026-vietnam-aice.webp', 'KT·NIA가 베트남에서 처음 연 해외 AICE 교육에 코딩엑스 이상민 강사가 출강해 타이응우옌대학 재학생들을 가르쳤습니다.', true, 1
where not exists (select 1 from public.press where url = 'https://www.hankyung.com/article/202611234075i');
insert into public.press (title, outlet, category, published_at, url, image_url, summary, is_published, sort_order)
select '서울 서초구, 청년 대상 AI 자격증 취득 과정 운영…참가자 96% 합격', '이머니뉴스', 'AI 교육', '2025-11-09', 'https://www.emoneynews.co.kr/news/articleView.html?idxno=124241', '/images/press/placeholder-1.svg', '서초구 청년 대상 AICE 자격증 과정에서 참가자 96%가 합격했습니다.', true, 2
where not exists (select 1 from public.press where url = 'https://www.emoneynews.co.kr/news/articleView.html?idxno=124241');

-- ───────── 4. 예시(비공개로 넣음) ─────────
insert into public.cases (slug, title, case_type, client_type, client_name, client_logo_url, target_group, period_start, period_end, hours, participants, satisfaction, outputs_count, summary, challenge, approach, outputs, output_items, curriculum, photo_urls, impact, testimonial, cover_image_url, has_detail_page, is_published, sort_order)
values ('sample-university-agent', '교수·직원 맞춤형 AI 에이전트 실무 교육', 'education_ax', 'university', 'A대학교', null, '교수 50명 · 직원 50명', '2026-12-01', '2027-01-31', 24, 100, null, 100, '교수는 수업·연구, 직원은 행정 업무를 과제로 삼아 1인 1에이전트를 시범 구축한 교육형 AX 프로그램입니다.', '챗봇 수준의 활용에 머물러 실제 업무 변화로 이어지지 않았고, 개인정보와 학문 윤리를 지키는 공통 기준이 필요했습니다.', '교수 트랙과 직원 트랙을 나눠 각 12시간 운영했습니다. 1일차에는 에이전트 원리와 직무별 실습, 2일차에는 도구 연결과 안전한 활용을 다루고 각자 업무 1건을 시범 구축했습니다.', '{}'::text[], '[{"title":"수업 설계 에이전트","description":"학습목표를 넣으면 주차별 자료 초안을 만듭니다.","url":null,"isFile":false},{"title":"연구 문헌 요약 에이전트","description":"논문을 요약하고 핵심 쟁점을 정리합니다.","url":null,"isFile":false},{"title":"행정 문서 초안 에이전트","description":"공문·안내문 초안을 양식에 맞춰 씁니다.","url":null,"isFile":false},{"title":"부서 정기 보고 자동화","description":"흩어진 자료를 모아 주간 보고 초안을 만듭니다.","url":null,"isFile":false}]'::jsonb, '[{"session":"1일차","time":"3시간","topic":"AI 에이전트 원리","content":"생성형 AI와 에이전트의 차이, 업무 자동화 사례"},{"session":"1일차","time":"3시간","topic":"직무별 실습","content":"교수: 수업 설계·연구 / 직원: 행정 문서·보고"},{"session":"2일차","time":"3시간","topic":"도구 연결과 안전한 활용","content":"문서·데이터 연결, 개인정보·학문 윤리 기준"},{"session":"2일차","time":"3시간","topic":"1인 1에이전트 시범 구축","content":"각자 업무 1건을 골라 에이전트로 만들고 발표"}]'::jsonb, array['/images/references/nps-genai-class.webp', '/images/references/seoul-edu-digital.webp', '/images/references/jeonju-citizen-genai.webp', '/images/references/placeholder-4.svg', '/images/references/placeholder-5.svg', '/images/references/placeholder-6.svg']::text[], '부서별 반복 업무 자동화 후보와 절감 효과 추정치를 정리해 다음 단계 과제 선별에 활용합니다.', null, null, true, false, 1)
on conflict (slug) do nothing;
insert into public.cases (slug, title, case_type, client_type, client_name, client_logo_url, target_group, period_start, period_end, hours, participants, satisfaction, outputs_count, summary, challenge, approach, outputs, output_items, curriculum, photo_urls, impact, testimonial, cover_image_url, has_detail_page, is_published, sort_order)
values ('sample-company-departments', '부서별 AI 업무 자동화 교육', 'education_ax', 'company', 'B 제조기업', null, '영업·인사·재무 부서 40명', '2026-09-01', '2026-09-30', 12, 40, 4.8, 40, '부서별 반복 업무를 하나씩 골라 에이전트로 시범 구축하고, 확산할 과제를 선별했습니다.', 'AI 도구 계정은 배포했지만 사용률이 낮고, 어떤 업무에 써야 할지 기준이 없었습니다.', '부서별로 반복 업무를 분석하고, 보고서·회의록·데이터 취합 에이전트를 실습한 뒤 각자 업무에 적용했습니다.', '{}'::text[], '[{"title":"주간 영업 보고 초안","description":null,"url":null,"isFile":false},{"title":"인사 규정 문의 답변 초안","description":null,"url":null,"isFile":false},{"title":"월간 비용 현황 리포트","description":null,"url":null,"isFile":false}]'::jsonb, '{}'::text[], array['/images/references/placeholder-2.svg', '/images/references/placeholder-4.svg', '/images/references/placeholder-6.svg']::text[], '교육 결과물 40건 중 확산 가능성이 높은 과제 5건을 선별했습니다.', null, null, true, false, 2)
on conflict (slug) do nothing;
insert into public.cases (slug, title, case_type, client_type, client_name, client_logo_url, target_group, period_start, period_end, hours, participants, satisfaction, outputs_count, summary, challenge, approach, outputs, output_items, curriculum, photo_urls, impact, testimonial, cover_image_url, has_detail_page, is_published, sort_order)
values ('sample-public-genai', '공공기관 생성형 AI 실무 교육', 'education', 'public', 'C 공공기관', null, '실무자 60명', '2026-06-01', '2026-06-30', 8, 60, 4.6, null, '공문·보고서 작성과 민원 답변 초안을 중심으로 생성형 AI 활용법을 실습했습니다.', null, null, '{}'::text[], '{}'::text[], '{}'::text[], '{}'::text[], null, null, null, false, false, 3)
on conflict (slug) do nothing;
insert into public.cases (slug, title, case_type, client_type, client_name, client_logo_url, target_group, period_start, period_end, hours, participants, satisfaction, outputs_count, summary, challenge, approach, outputs, output_items, curriculum, photo_urls, impact, testimonial, cover_image_url, has_detail_page, is_published, sort_order)
values ('sample-university-aice', 'AI 기초 역량 교육 (AICE Basic)', 'education', 'university', 'D대학교', null, '재학생 80명', '2026-03-01', '2026-04-30', 16, 80, 4.7, null, 'AI 기초 역량과 자격 취득을 목표로 한 실습 중심 교육입니다.', null, null, '{}'::text[], '{}'::text[], '{}'::text[], '{}'::text[], null, null, null, false, false, 4)
on conflict (slug) do nothing;
insert into public.showcases (title, role, client_type, description, image_url, is_published, sort_order)
select '수업 설계 에이전트', '교수', 'university', '학습목표를 넣으면 주차별 자료와 복습 퀴즈 초안을 만들고, 목표·활동·평가 정렬을 점검합니다.', null, false, 1
where not exists (select 1 from public.showcases where title = '수업 설계 에이전트');
insert into public.showcases (title, role, client_type, description, image_url, is_published, sort_order)
select '주간 보고서 에이전트', '영업팀', 'company', '주간 활동 메모와 CRM 데이터를 모아 팀 보고서 초안과 다음 주 할 일을 정리합니다.', null, false, 2
where not exists (select 1 from public.showcases where title = '주간 보고서 에이전트');
insert into public.showcases (title, role, client_type, description, image_url, is_published, sort_order)
select '규정 근거 공문 초안 에이전트', '행정 직원', 'public', '관련 규정과 지침을 찾아 근거를 붙이고, 기관 양식에 맞춘 공문 초안을 작성합니다.', null, false, 3
where not exists (select 1 from public.showcases where title = '규정 근거 공문 초안 에이전트');
insert into public.showcases (title, role, client_type, description, image_url, is_published, sort_order)
select '문의 답변 초안 에이전트', 'CS 담당자', 'company', 'FAQ와 정책 문서를 근거로 답변 초안을 만들고, 담당자 검토 후 발송합니다.', null, false, 4
where not exists (select 1 from public.showcases where title = '문의 답변 초안 에이전트');
insert into public.jobs (slug, title, employment_type, location, summary, duties, requirements, preferred, deadline, is_open, apply_url, is_published, sort_order)
values ('fde', 'FDE (Forward Deployed Engineer)', 'fulltime', '서울 강남 · 고객사 현장 병행', '고객 조직 안에서 업무를 함께 분석하고, AI 에이전트를 실제 업무에 맞게 구축·운영합니다.', array['고객사 업무 분석과 AI 에이전트 적용 과제 정의', '에이전트 파일럿 설계·구축과 사내 시스템 연동', '운영 안정화와 고객사 담당자 기술 지원']::text[], array['Python 또는 TypeScript 개발 경험', 'LLM API를 활용한 서비스 개발 경험', '고객과 직접 소통하며 문제를 정의해 본 경험']::text[], array['RAG·에이전트 프레임워크 실무 경험', '교육·컨설팅 경험']::text[], null, true, null, false, 1)
on conflict (slug) do nothing;
insert into public.jobs (slug, title, employment_type, location, summary, duties, requirements, preferred, deadline, is_open, apply_url, is_published, sort_order)
values ('ai-agent-instructor', 'AI Agent 강사', 'freelance', '전국 출강 · 온라인 라이브', '기업·대학·공공기관 재직자에게 직무 맞춤 AI 에이전트 실습 교육을 진행합니다.', array['직무별 AI 에이전트 실습 강의', '교육 대상에 맞춘 실습 과제 설계', '교육생 결과물 피드백']::text[], array['생성형 AI·AI 에이전트 활용 실무 경험', '성인 대상 강의 경험']::text[], array['AICE 등 AI 자격 보유', '공공기관·대학 출강 경험']::text[], null, true, null, false, 2)
on conflict (slug) do nothing;

commit;
