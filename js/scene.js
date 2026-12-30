/* ───────── ③ 화면 ───────── */
const ME = "puliyang-me-v1",
  me = Object.assign({ mine: [], seen: [], sent: {}, got: {} }, read(ME, {})),
  keep = () => write(ME, me);
const ALL = Object.values(CATS)
    .flatMap((c) => c.f)
    .concat(GOLD),
  FIRST = Object.keys(CATS)[0];
let notes = [],
  no = 0,
  cat = FIRST,
  orn = "pouch",
  taps = 0,
  view = "fm",
  flt = "all",
  srt = "new",
  fresh = "",
  sel = "",
  luck = "",
  bloomed = false,
  demo = false,
  gift = false,
  gold = false,
  newTag = "",
  lim = 12,
  sky = false,
  flying = false,
  still = false,
  lv = -1,
  lvTree = -1;
const on = (t) => notes.filter((n) => n.tree === t),
  live = () => notes.filter((n) => !n.gone),
  last = () => Math.max(0, ...notes.map((n) => n.tree)),
  full = (t) => on(t).length >= FULL || t < last(),
  growing = () => (full(last()) ? last() + 1 : last());
// 새 나무가 아직 비어 있으면 막 다 핀 나무를 먼저 보여줍니다
const home = () => {
  const g = growing();
  return g && !on(g).length ? g - 1 : g;
};
const warm = (t) => on(t).reduce((a, n) => a + n.msgs.length, 0),
  level = (n) => LV.filter((l) => n >= l[0]).length - 1,
  mine = (id) => me.mine.includes(id);

const LINES = [
  "간지럽양!",
  "폭신하지양?",
  "새해 복 많이 받으양!",
  "더 쓰다듬어 주양~",
  "덕담은 나눌수록 커지양!",
  "장식 눌러보양!",
];
const say = (t) => ($("say").textContent = t),
  prop = (k) => ($("prop").innerHTML = C(k).p),
  mood = (...m) => {
    const e = $("sheep");
    e.classList.remove("stamping");
    void e.getBoundingClientRect();
    e.setAttribute("class", m.join(" "));
  };
const small = () => innerWidth <= 860,
  go = (e, b) => e.scrollIntoView({ block: b, behavior: calm ? "auto" : "smooth" }),
  checked = (n) => document.querySelector(`[name=${n}]:checked`).value;
function show(v) {
  view = v;
  for (const i of ["fm", "place", "cookiev", "luck", "note", "bloom", "list", "card"]) $(i).hidden = i !== v;
  $("conf").innerHTML = "";
  $("scene").classList.toggle("placing", v === "place");
  if (v !== "note" && sel) {
    sel = "";
    document.querySelector(".or.sel")?.classList.remove("sel");
  }
  settle(v);
  if (!["fm", "cookiev"].includes(v)) $(v).focus({ preventScroll: true });
}
function settle(v) {
  if (still) return;
  if (v === "list") {
    go($("stage"), "start");
    return;
  }
  const r = $("panel").getBoundingClientRect();
  if (v === "place" && small()) go($("scene"), "center");
  else if (!small() && r.bottom - $("stage").getBoundingClientRect().top <= innerHeight) {
    if ($("stage").getBoundingClientRect().top < 0) go($("stage"), "start");
  } else if (r.top < 0 || r.bottom > innerHeight)
    go(
      small() && v !== "fm" ? $("say") : $("panel"),
      small() || r.height > innerHeight ? "start" : "nearest",
    );
}

$("cats").innerHTML = Object.entries(CATS)
  .map(
    ([k, c], i) =>
      `<label style="--c:${c.c}"><input type="radio" name="cat" id="cat-${k}" value="${k}"${i ? "" : " checked"}><span>${c.n}</span></label>`,
  )
  .join("");
$("ornp").innerHTML = Object.entries(ORN)
  .map(
    ([k, o], i) =>
      `<label><input type="radio" name="orn" id="orn-${k}" value="${k}"${i ? "" : " checked"}><span><svg class="ch" viewBox="-40 -40 80 80" aria-hidden="true"><g ${G}>${o.s}</g></svg>${o.n}</span></label>`,
  )
  .join("");
const tint = () => {
  $("ornp").style.setProperty("--now", C(cat).c);
  $("line").placeholder = "편하게 적어주세요. 예) " + HINT[cat];
};

// 나무 색: 눈 덮인 하양 → 발그레한 하양 → 연분홍 → 분홍 꽃. 해가 뜬 왼쪽부터 부드럽게 번져 갑니다
const WIN = [
    [236, 246, 252],
    [250, 253, 255],
    [222, 237, 247],
  ],
  BLUSH = [
    [255, 240, 243],
    [255, 248, 249],
    [253, 231, 237],
  ];
const hexs = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  mix = (a, b, f) => `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * Math.max(0, Math.min(1, f))))})`;
const wave = (p, x) => (p >= 1 ? 1 : p <= 0 ? 0 : p * 1.22 - 0.26 * x - 0.03 * Math.sin(x * 47)),
  tone = (p, x, h) => {
    const t = wave(p, x),
      k = Math.round(x * 97) % 3;
    return t < 0.3 ? mix(WIN[k], BLUSH[k], t / 0.26) : mix(BLUSH[k], hexs(h), (t - 0.3) / 0.68);
  };
const CLS = [...document.querySelectorAll(".cl")].map((e) => [
    e,
    parseFloat(e.style.transformOrigin) / 760,
    e.getAttribute("fill"),
  ]),
  FLS = [...document.querySelectorAll(".fl")].map((e) => [
    e,
    parseFloat(e.parentNode.getAttribute("transform").slice(10)) / 760,
  ]);
function grow(n) {
  const p = Math.min(1, n / FULL);
  $("scene").style.setProperty("--gp", p * p * 100 + "%");
  $("snow").style.opacity = Math.max(0, 1 - p * 1.25);
  CLS.forEach(([e, x, h]) => (e.style.fill = tone(p, x, h)));
  FLS.forEach(([e, x]) => e.classList.toggle("on", wave(p, x) >= 0.5 + 0.4 * ((x * 31) % 1)));
  $("air").className = p >= 0.4 ? "pet" : "";
  pals(n);
  [...$("bar").children].forEach((e, i) => e.classList.toggle("on", i < n));
}
// 다행이: 소원 7개째부터 나무 위로 빼꼼 얼굴을 내밀며 숨바꼭질하고, 다 피면 나와서 축하합니다
// 다행이 캐릭터 저작권: 행정안전부. 그림은 공식 매뉴얼 그대로입니다
// 숨는 자리 [가로 %, 세로 %, 기울기]
const HIDE = [
  [19.5, 10.5, -10],
  [77.5, 11.5, 9],
  [35.5, 9.5, -5],
  [88.5, 15.5, 15],
];
let palN = -1,
  palV = "",
  spot3 = 0,
  palT = [];
const later = (f, ms) => palT.push(setTimeout(f, ms)),
  stopPals = () => {
    palT.forEach(clearTimeout);
    palT = [];
  };
// 귀와 눈만 살짝 내밀었다가(.62) 쏙 올라오고(1), 잠시 뒤 숨어서 다음 자리로
function peekUp() {
  const e = $("peek"),
    [x, y, r] = HIDE[spot3 % HIDE.length],
    k = (v) => e.style.setProperty("--k", v);
  e.className = "";
  e.style.transition = "none";
  k(0);
  e.style.left = x + "%";
  e.style.top = y + "%";
  e.style.setProperty("--r", r + "deg");
  void e.getBoundingClientRect();
  e.style.transition = "";
  e.className = "up";
  if (calm) return k(1);
  k(0.62);
  later(() => k(1), 900);
  later(peekDown, 4600);
}
function peekDown() {
  const e = $("peek");
  e.className = "";
  e.style.setProperty("--k", 0);
  spot3++;
  later(peekUp, 1300);
}
function pals(n) {
  const d = $("dah"),
    v = n >= FULL ? "sit" : n >= FULL - 3 ? "peek" : "",
    was = palV;
  palN = n;
  palV = v;
  if (was === v) return;
  stopPals();
  $("peek").className = "";
  $("peek").style.setProperty("--k", 0);
  d.className = "";
  d.hidden = true;
  if (!v) return;
  if (v === "peek") {
    later(peekUp, 700);
    return;
  }
  later(
    () => {
      d.hidden = false;
      d.className = "come";
    },
    calm ? 0 : 600,
  );
  later(() => (d.className = "joy"), calm ? 0 : 2350);
}
function hey(id) {
  const x = $(id);
  x.classList.remove("hey");
  void x.getBoundingClientRect();
  x.classList.add("hey");
}
const chat = (a) => {
  mood("happy");
  say(pick(a.filter((t) => t !== $("say").textContent)));
  hearts(5);
};
$("peek").onclick = () => {
  if ($("peek").className !== "up" || busy) return;
  stopPals();
  $("peek").style.setProperty("--k", 1);
  $("peek").classList.add("got");
  chat(["다행이 찾았양!", "들켰양, 다행이!", "숨바꼭질 잘하양!"]);
  later(peekDown, 900);
};
$("dah").onclick = () => {
  hey("dah");
  chat(["다행이가 감동했양!", "다행이도 같이 기뻐하양!", "다행이랑 새해 인사 했양!"]);
};
function feel(l) {
  $("who").dataset.lv = l;
}
const hearts = (n) => {
  if (!calm)
    $("hearts").innerHTML = Array.from(
      { length: n },
      (_, i) =>
        `<svg viewBox="0 0 24 22" style="left:${12 + Math.random() * 70}%;--x:${((Math.random() - 0.5) * 90) | 0}px;animation-delay:${i * 0.09}s"><path d="M12 21C-6 9 3-3 12 5C21-3 30 9 12 21Z"/></svg>`,
    ).join("");
};
let busy = false,
  banT = 0;
function banner(t) {
  clearTimeout(banT);
  $("ban").hidden = true;
  $("ban").textContent = t;
  $("ban").hidden = false;
  banT = setTimeout(() => ($("ban").hidden = true), 4200);
}
function party(l) {
  banner(LV[l][2]);
  hearts(l === 4 ? 18 : 11);
  mood("happy");
  say(LV[l][3]);
}

// 덕담 쪽지는 장식마다 최근 3장까지 매달립니다
const PAPER = ["#ffffff", "#ffeab0", "#ffdbe4"],
  strips = (n) => {
    const k = Math.min(3, n.msgs.length),
      off = n.msgs.length - k;
    return Array.from({ length: k }, (_, i) => {
      const p = i - (k - 1) / 2;
      return `<g transform="translate(${p * 17} 62) rotate(${-p * 13})"><g class="st ${n.id === newTag && i === k - 1 ? "new" : ""}" style="--d:-${((n.spot + i) % 5) * 0.6}s"><path d="M-8 0H8V41L0 35L-8 41Z" fill="${PAPER[(off + i) % 3]}" stroke="#6e423e" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 28C-7 22-4 17 0 20.500C4 17 7 22 0 28Z" fill="#ea505a"/></g></g>`;
    }).join("");
  };
function draw() {
  const L = on(no),
    taken = new Set(L.map((n) => n.spot)),
    left = FULL - L.length,
    ok = full(no),
    w = warm(no),
    l = level(w),
    nx = LV[l + 1];
  if (!demo) {
    grow(ok ? FULL : L.length);
    feel(l);
  }
  $("pt").className = ok ? "" : "sr";
  $("pt").innerHTML = ok
    ? `<b>${tn(no)}가 활짝 피었어요!</b>`
    : `<b>${tn(no)}, ${["겨울잠을 자고 있어요", "눈이 녹고 있어요", "꽃물이 들고 있어요", "꽃이 피고 있어요"][L.length ? 1 + Math.min(2, Math.floor((L.length - 1) / 3)) : 0]}</b><br>${L.length ? `${left}개만 더 달리면 분홍 꽃이 활짝 펴요.` : "첫 소원을 달아 깨워주세요."}`;
  $("warm").lastElementChild.textContent = `덕담 ${w}`;
  $("lt").textContent = nx ? `덕담 ${nx[0] - w}개만 더 모이면 ${nx[4]}.` : "";
  const done = Array.from({ length: last() + 1 }, (_, t) => t).filter(full);
  $("toN").toggleAttribute("hidden", no === growing());
  $("toN").querySelector("text").textContent = `${growing() + 1}호 나무로`;
  $("toN").setAttribute("aria-label", `지금 자라는 ${growing() + 1}호 나무로 가기`);
  $("mh").setAttribute("width", Math.min(4, done.filter((t) => t !== no).length) * 88);
  $("mini").innerHTML = Array.from(
    { length: Math.min(4, done.filter((t) => t !== no).length) },
    () =>
      '<svg viewBox="0 0 80 100"><path d="M35 98q5-20 0-45h10q-5 25 0 45z" fill="var(--wood)"/><g fill="#ffabc2"><circle cx="24" cy="42" r="20"/><circle cx="56" cy="42" r="20"/></g><circle cx="40" cy="26" r="23" fill="#ffc1d1"/></svg>',
  ).join("");
  $("ors").innerHTML = L.map((n) => {
    const [x, y] = SPOTS[n.spot] || SPOTS[0];
    if (n.gone) return `<g transform="translate(${x} ${y + 30}) scale(2.2)"><use href="#flo"/></g>`;
    return `<g class="or ${n.id === fresh ? "new" : ""} ${n.id === sel ? "sel" : ""}" data-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${C(n.c).n} 소원, ${OR(n.o).n} 장식: ${esc(n.t)}. 덕담 ${n.msgs.length}개" transform="translate(${x} ${y})" style="--c:${C(n.c).c};--d:-${(n.spot % 7) * 0.5}s"><g><circle class="hit" cy="44" r="40" fill="transparent"/><path d="M0 0V20" stroke="#6e423e" stroke-width="3"/>${strips(n)}<g transform="translate(0 45) scale(.94)"><g class="bd" ${G}>${OR(n.o).s}</g></g>${mine(n.id) ? '<g transform="translate(0 6)"><rect x="-24" y="-11" width="48" height="23" rx="11" fill="#5a333a"/><text y="6" text-anchor="middle" font-size="16" font-family="Jua,sans-serif" fill="#fff">내 거</text></g>' : ""}</g></g>`;
  }).join("");
  POP.forEach((e) => {
    if (!L.some((n) => n.id === e.dataset.id && !n.gone)) e.hidden = true;
  });
  $("spots").innerHTML = SPOTS.map(([x, y], i) =>
    taken.has(i)
      ? ""
      : `<g class="sp" data-i="${i}" tabindex="0" role="button" aria-label="빈 자리 ${i + 1}" transform="translate(${x} ${y + 30})"><circle r="42" fill="transparent"/><circle class="p" r="24"/><path d="M-9 0H9M0-9V9" stroke="#ea505a" stroke-width="5" stroke-linecap="round"/></g>`,
  ).join("");
  const up = lvTree === no && l > lv && !demo;
  lv = l;
  lvTree = no;
  if (up) party(l);
  return up;
}
