/* ───────── ① 저장소 ─────────
   config.js에 Supabase 주소와 공개 키를 넣으면 모두의 소원이 한곳에 모이고, 비워두면 이 브라우저에만 저장하는 체험판으로 돕니다.
   소원: {id, tree(몇 호 나무, 0부터), spot(자리 0~19), c(분야), o(장식), t(글), w(별명), at(작성 시각), gone(지운 글), msgs(받은 덕담)}
   글자 수, 개인정보, 욕설 검사와 지우기 권한은 setup.sql의 함수가 서버에서 다시 확인합니다. */
// 나무 이름: 순서대로 붙고, 다 쓰면 번호로만 부릅니다
const NAMES =
    "사랑 공감 희망 나눔 행복 배려 감사 응원 믿음 용기 기쁨 온기 웃음 설렘 평안 다정 소망 이음 보람 여유 존중 화합 활력 축복 햇살 새봄 미소 어울림 도움 쉼".split(
      " ",
    ),
  nick = (t) => (NAMES[t] ? NAMES[t] + "나무" : ""),
  tn = (t) => `${t + 1}호 ${nick(t) || "나무"}`;
const FULL = 10,
  LS = "puliyang-tree-v1",
  mem = {};
const read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch (e) {
      return mem[k] ?? d;
    }
  },
  write = (k, v) => {
    mem[k] = v;
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
const CFG = window.PULI_CONFIG || {},
  LIVE = !!(CFG.url && CFG.key);
// 예시 소원. 체험판은 2그루 반, 실제 운영에서는 다 핀 2그루만 보여줍니다 (config.js의 examples:false로 끌 수 있음)
const EXAMPLES = [
  [
    "doc",
    "pouch",
    "서류는 한 번만 내고 끝!",
    "서류탑",
    ["모든 서류 한 번에 통과!", "꼬인 일이 술술 풀리길!"],
  ],
  [
    "web",
    "star",
    "쓰던 신청서, 자동 저장 좀 해주세요",
    "또썼양",
    ["저도 두 번 날려봤어요. 응원해요", "오류 없는 한 해 되세요", "저장은 자동, 행복도 자동!"],
  ],
  ["bus", "bell", "막차 놓칠까 봐 뛰는 일 없는 새해!", "막차러", ["기다림 없는 한 해 되세요"]],
  [
    "care",
    "kite",
    "내가 받을 혜택, 먼저 알려주는 나라",
    "한발늦음",
    ["받을 복 모두 챙기세요!", "따뜻한 손길이 닿을 거예요"],
  ],
  ["safe", "pom", "밤길 골목마다 가로등이 환했으면", "밤산책", ["늘 안전한 귀갓길 되세요"]],
  ["town", "mitt", "주민센터도 하루쯤은 야간 개장 어때요?", "직장인", ["퇴근길에 들를 날이 오길!"]],
  [
    "doc",
    "bell",
    "이사하면 주소 변경은 클릭 한 번으로",
    "이삿짐",
    ["주소 변경도 한 번에 통과!", "새집에서 복 많이 받으세요"],
  ],
  ["web", "kite", "부모님도 혼자 쓸 수 있는 공공 앱을 바라요", "효도중", ["부모님도 척척 쓰실 거예요"]],
  ["bus", "pouch", "할머니 걸음에 맞춘 넉넉한 초록불", "천천히", ["가는 길마다 초록불이길!"]],
  ["doc", "pom", "안내문, 한 번만 읽어도 이해되게!", "쉬운말", ["읽자마자 이해되는 한 해!"]],
  ["safe", "star", "재난 문자는 우리 동네 소식만 쏙쏙", "알림이", []],
  [
    "town",
    "bell",
    "공원에 앉아 쉴 의자 하나만 더 놓아주세요",
    "산책왕",
    ["거기서 같이 쉬어요", "이웃끼리 더 가까워지길!"],
  ],
  ["care", "mitt", "급할 때 아이 맡길 곳, 바로 찾고 싶어요", "꼬마네", []],
  ["web", "pom", "비밀번호 바꾸라는 말, 조금만 덜 듣고 싶어요", "깜빡이", ["인증도 새해도 한 번에!"]],
  [
    "bus",
    "star",
    "환승할 때 짐 들고 계단 안 오르게!",
    "캐리어",
    ["늘 편안한 길 되세요", "빈자리가 기다리길!"],
  ],
  ["safe", "kite", "비 오면 잠기는 길, 미리 알려주세요", "장화신은양", ["별일 없이 평안한 한 해!"]],
  ["doc", "pouch", "어디에 물어봐야 하는지부터 알려주기", "길잃은양", ["꼬인 일이 술술 풀리길!"]],
  [
    "care",
    "bell",
    "병원 갈 때 함께 가줄 사람이 있었으면",
    "혼자살이",
    ["따뜻한 손길이 닿을 거예요", "함께 돌보면 든든해요"],
  ],
  ["town", "pom", "분리수거 방법, 그림으로 보여주세요", "헷갈려", ["우리 동네도 그랬으면!"]],
  ["web", "mitt", "지도 앱처럼 쉬운 민원 앱을 바라요", "엄지족", ["클릭 한 번에 다 풀리길!"]],
  [
    "town",
    "star",
    "도서관이 밤 열 시까지 열려 있다면!",
    "책벌레",
    ["웃음 가득한 동네 되길!", "저도 자주 갈래요"],
  ],
  ["bus", "bell", "새벽 첫차가 조금만 더 빨랐으면", "첫차", ["기다림 없는 한 해 되세요"]],
  [
    "care",
    "pouch",
    "출산부터 돌봄까지 한 번에 안내받기",
    "예비부모",
    ["마음까지 포근한 한 해!", "받을 복 모두 챙기세요!"],
  ],
  ["web", "kite", "번호표도 집에서 미리 뽑고 싶어요", "집순이", ["클릭 한 번에 다 풀리길!"]],
  [
    "safe",
    "mitt",
    "아이 등굣길에 횡단보도 하나만 더!",
    "학부모",
    ["환한 길만 걸으시길!", "온 가족 모두 건강하세요"],
  ],
  ["doc", "star", "여러 기관 서류, 한 창구에서 끝내기", "한방에", []],
  ["bus", "pom", "비 오는 날 정류장마다 지붕이 있었으면", "우산없음", ["늘 편안한 길 되세요"]],
]
  .map((a, i) => ({
    id: "s" + i,
    tree: Math.floor(i / 10),
    spot: [i, (i * 7 + 3) % 20, i % 10][Math.floor(i / 10)],
    c: a[0],
    o: a[1],
    t: a[2],
    w: a[3],
    at: i,
    ex: 1,
    msgs: a[4].map((t, j) => ({ id: `s${i}-${j}`, note: "s" + i, t, at: j })),
  }))
  .filter((n) => CFG.examples !== false && (!LIVE || n.tree < 2));
// 예전 버전에서 이 브라우저에 저장한 글은 지금 나무의 빈자리로 한 번만 옮깁니다
const raw = () => {
  const d = Object.assign({ notes: [], msgs: [] }, read(LS, {}));
  if (d.v !== 3) {
    const all = [...EXAMPLES];
    d.notes = d.notes.filter((n) => !n.gone);
    for (const n of d.notes) {
      let t = Math.max(0, ...all.map((x) => x.tree));
      if (all.filter((x) => x.tree === t).length >= FULL) t++;
      const u = all.filter((x) => x.tree === t).map((x) => x.spot);
      n.tree = t;
      n.spot = Array.from({ length: 20 }, (_, i) => i).find((i) => !u.includes(i));
      all.push(n);
    }
    d.v = 3;
    write(LS, d);
  }
  return d;
};
const local = {
  async list() {
    const d = raw();
    return [...EXAMPLES, ...d.notes].map((n) => ({
      ...n,
      msgs: [...(n.msgs || []), ...d.msgs.filter((m) => m.note === n.id)],
    }));
  },
  async add(n) {
    const d = raw();
    if ([...EXAMPLES, ...d.notes].some((x) => x.tree === n.tree && x.spot === n.spot))
      throw new Error("taken");
    d.notes.push(n);
    write(LS, d);
  },
  async cheer(m) {
    const d = raw();
    d.msgs.push(m);
    write(LS, d);
  },
  async remove(id) {
    const d = raw(),
      n = d.notes.find((x) => x.id === id);
    if (!n) return;
    const full = [...EXAMPLES, ...d.notes].filter((x) => x.tree === n.tree).length >= FULL;
    if (full) Object.assign(n, { gone: 1, t: "", w: "" });
    else d.notes = d.notes.filter((x) => x !== n);
    d.msgs = d.msgs.filter((m) => m.note !== id || full);
    write(LS, d);
  },
  watch(fn) {
    addEventListener("storage", (e) => e.key === LS && fn());
  },
};
// 지우기용 열쇠는 글을 쓴 브라우저에만 있습니다
const KEYS = "puliyang-keys-v1",
  newKey = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
const api = async (path, body) => {
  const q = await fetch(CFG.url.replace(/\/$/, "") + "/rest/v1/" + path, {
      method: body ? "POST" : "GET",
      headers: { apikey: CFG.key, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    }),
    j = await q.json().catch(() => null);
  if (!q.ok) throw new Error(j?.message || "net");
  return j;
};
const all = async (path) => {
  const L = [];
  for (let o = 0; ; o += 1000) {
    const p = await api(`${path}&order=created_at,id&limit=1000&offset=${o}`);
    L.push(...p);
    if (p.length < 1000) return L;
  }
};
let seen = "";
const remote = {
  async list() {
    const [w, c] = await Promise.all([
        all("wishes?select=id,tree,spot,cat,orn,body,nick,gone,created_at"),
        all("cheers?select=id,wish_id,body,created_at"),
      ]),
      by = {};
    for (const m of c)
      (by[m.wish_id] ??= []).push({ id: m.id, note: m.wish_id, t: m.body, at: Date.parse(m.created_at) });
    seen =
      w.length +
      "/" +
      w.filter((x) => x.gone).length +
      "/" +
      c.length +
      "/" +
      (w.at(-1)?.id || "") +
      (c.at(-1)?.id || "");
    return [
      ...EXAMPLES.map((n) => ({ ...n, msgs: [...n.msgs, ...(by[n.id] || [])] })),
      ...w.map((x) => ({
        id: x.id,
        tree: x.tree,
        spot: x.spot,
        c: x.cat,
        o: x.orn,
        t: x.body,
        w: x.nick,
        gone: x.gone,
        at: Date.parse(x.created_at),
        msgs: by[x.id] || [],
      })),
    ];
  },
  async add(n) {
    const k = newKey(),
      id = await api("rpc/add_wish", {
        p_tree: n.tree,
        p_spot: n.spot,
        p_cat: n.c,
        p_orn: n.o,
        p_body: n.t,
        p_nick: n.w,
        p_key: k,
      });
    write(KEYS, { ...read(KEYS, {}), [id]: k });
    return id;
  },
  async cheer(m) {
    await api("rpc/add_cheer", { p_wish: m.note, p_body: m.t });
  },
  async remove(id) {
    if (!(await api("rpc/remove_wish", { p_id: id, p_key: read(KEYS, {})[id] || "" })))
      throw new Error("key");
  },
  // 12초마다, 그리고 화면으로 돌아올 때 새 글을 확인합니다
  watch(fn) {
    const go = () => {
      if (!document.hidden) fn(true);
    };
    setInterval(go, 12000);
    document.addEventListener("visibilitychange", go);
    addEventListener("online", go);
  },
};
const store = LIVE ? remote : local;
