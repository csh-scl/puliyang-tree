-- 풀리양의 소원나무: 공용 저장소 설정
-- Supabase 대시보드 > SQL Editor에 이 파일 내용을 통째로 붙여넣고 Run을 한 번 누르세요.
-- 누구나 읽을 수 있지만, 쓰기와 지우기는 아래 함수로만 할 수 있습니다.

create table if not exists public.wishes (
  id         uuid primary key default gen_random_uuid(),
  tree       int  not null check (tree between 0 and 9999),   -- 몇 호 나무 (0부터)
  spot       int  not null check (spot between 0 and 19),     -- 나무 위 자리
  cat        text not null check (cat in ('town','bus','safe','care','web','doc')),   -- 동네, 교통, 안전, 복지, web은 문화, doc은 예전 분야
  orn        text not null check (orn in ('pouch','kite','bell','pom','star','mitt')),
  body       text not null check (char_length(body) <= 60),
  nick       text not null check (char_length(nick) <= 10),
  gone       boolean not null default false,                  -- 다 핀 나무에서 지운 소원 (꽃은 남김)
  key_hash   text not null,                                   -- 내 소원 지우기용 열쇠 (원본은 저장하지 않음)
  created_at timestamptz not null default now(),
  unique (tree, spot)
);
create table if not exists public.cheers (
  id         uuid primary key default gen_random_uuid(),
  wish_id    text not null,
  body       text not null check (char_length(body) between 2 and 30),
  created_at timestamptz not null default now()
);
create index if not exists cheers_wish on public.cheers (wish_id);
create index if not exists wishes_time on public.wishes (created_at);
create index if not exists cheers_time on public.cheers (created_at);

-- 읽기만 허용. key_hash는 아무도 읽을 수 없습니다
alter table public.wishes enable row level security;
alter table public.cheers enable row level security;
drop policy if exists "read wishes" on public.wishes;
drop policy if exists "read cheers" on public.cheers;
create policy "read wishes" on public.wishes for select to anon, authenticated using (true);
create policy "read cheers" on public.cheers for select to anon, authenticated using (true);
revoke all on public.wishes, public.cheers from anon, authenticated;
grant select (id, tree, spot, cat, orn, body, nick, gone, created_at) on public.wishes to anon, authenticated;
grant select on public.cheers to anon, authenticated;

-- 개인정보와 욕설 검사
create or replace function public.puli_check(t text) returns void
language plpgsql immutable set search_path = '' as $$
begin
  if t ~ '\d{6}\s*-?\s*[1-8]\d{6}' or t ~ '0\d{1,2}[\s.-]?\d{3,4}[\s.-]?\d{4}' or t ~ '\S+@\S+\.\S+' then
    raise exception 'private';
  end if;
  if regexp_replace(t, '\s', '', 'g') ~ '시발|씨발|병신|개새|좆|지랄|ㅅㅂ|ㅂㅅ' then
    raise exception 'rude';
  end if;
end $$;

-- 소원 달기. 한 그루는 10개까지, 나무는 차례대로만 심을 수 있습니다
create or replace function public.add_wish(p_tree int, p_spot int, p_cat text, p_orn text, p_body text, p_nick text, p_key text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_last int; v_count int; v_id uuid; v_body text := btrim(regexp_replace(p_body, '\s+', ' ', 'g')); v_nick text := btrim(p_nick);
begin
  perform pg_advisory_xact_lock(20270101);
  if char_length(v_body) < 4 or char_length(v_body) > 60 or char_length(coalesce(p_key, '')) < 16 then raise exception 'bad'; end if;
  perform public.puli_check(v_body || ' ' || v_nick);
  if (select count(*) from public.wishes where created_at > now() - interval '1 minute') >= 30 then raise exception 'busy'; end if;
  select max(tree) into v_last from public.wishes;
  if v_last is null then
    if p_tree not in (0, 2) then raise exception 'full'; end if;          -- 풀리양이 걸어둔 나무 2그루가 있으면 3호(2)부터 시작
  else
    select count(*) into v_count from public.wishes where tree = v_last;
    if p_tree <> (case when v_count >= 10 then v_last + 1 else v_last end) then raise exception 'full'; end if;
  end if;
  if exists (select 1 from public.wishes where tree = p_tree and spot = p_spot) then raise exception 'taken'; end if;
  insert into public.wishes (tree, spot, cat, orn, body, nick, key_hash)
  values (p_tree, p_spot, p_cat, p_orn, v_body, coalesce(nullif(v_nick, ''), '익명의 양'), encode(sha256(convert_to(p_key, 'UTF8')), 'hex'))
  returning id into v_id;
  return v_id;
end $$;

-- 덕담 달기
create or replace function public.add_cheer(p_wish text, p_body text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_body text := btrim(regexp_replace(p_body, '\s+', ' ', 'g'));
begin
  if char_length(v_body) not between 2 and 30 then raise exception 'bad'; end if;
  perform public.puli_check(v_body);
  if p_wish !~ '^s\d{1,2}$' and not exists (select 1 from public.wishes where id::text = p_wish and not gone) then raise exception 'bad'; end if;
  if (select count(*) from public.cheers where created_at > now() - interval '1 minute') >= 120
     or (select count(*) from public.cheers where wish_id = p_wish) >= 300 then raise exception 'busy'; end if;
  insert into public.cheers (wish_id, body) values (p_wish, v_body) returning id into v_id;
  return v_id;
end $$;

-- 내 소원 지우기. 열쇠가 맞아야 하고, 다 핀 나무에서는 글만 비워 꽃이 지지 않게 합니다
create or replace function public.remove_wish(p_id uuid, p_key text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_tree int;
begin
  perform pg_advisory_xact_lock(20270101);
  select tree into v_tree from public.wishes where id = p_id and key_hash = encode(sha256(convert_to(p_key, 'UTF8')), 'hex');
  if v_tree is null then return false; end if;
  if (select count(*) from public.wishes where tree = v_tree) >= 10 then
    update public.wishes set gone = true, body = '', nick = '' where id = p_id;
  else
    delete from public.wishes where id = p_id;
  end if;
  delete from public.cheers where wish_id = p_id::text;
  return true;
end $$;

revoke all on function public.puli_check(text), public.add_wish(int, int, text, text, text, text, text), public.add_cheer(text, text), public.remove_wish(uuid, text) from public, anon, authenticated;
grant execute on function public.add_wish(int, int, text, text, text, text, text), public.add_cheer(text, text), public.remove_wish(uuid, text) to anon, authenticated;

-- ───────── 운영할 때 쓰는 명령 (필요할 때 앞의 -- 를 지우고 실행) ─────────
-- 장난 소원 가리기:   update public.wishes set gone = true, body = '', nick = '' where id = '여기에-id';
-- 장난 덕담 지우기:   delete from public.cheers where id = '여기에-id';
-- 분야별로 모아 보기: select cat, count(*) from public.wishes where not gone group by cat order by 2 desc;
-- 소원 전체 보기:     select created_at, cat, body, nick from public.wishes where not gone order by created_at;

-- 새로 만든 함수를 API가 바로 알아보게 합니다
notify pgrst, 'reload schema';
