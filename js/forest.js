/* ───────── ④ 풀리양의 숲: 지금까지 자란 나무를 하늘에서 보기 ───────── */
const rnd = (k) => {
    const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  },
  HUES = [
    ["#ff9fba", "#ffb9cb", "#ffd5df"],
    ["#ffab9f", "#ffc4b8", "#ffddd2"],
    ["#f3a3d2", "#f9c0e1", "#fddaee"],
    ["#ffb3c6", "#ffd0db", "#ffe8ee"],
  ];
const puff = (x, y, q, n = 8, k = 0.58) => {
  const p = Array.from({ length: n }, (_, i) => [
    x + q * Math.cos((i * 6.2832) / n + x),
    y + q * 0.86 * Math.sin((i * 6.2832) / n + x),
  ]);
  return (
    "M" +
    p[0].map((v) => v.toFixed(1)) +
    p
      .map((_, i) => {
        const a = p[i],
          b = p[(i + 1) % n],
          d = (Math.hypot(a[0] - b[0], a[1] - b[1]) * k).toFixed(1);
        return `A${d} ${d} 0 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      })
      .join("") +
    "Z"
  );
};
const BLOB = [
  [-31, -60, 21, 0],
  [31, -62, 21, 1],
  [0, -98, 24, 1],
  [-18, -80, 24, 2],
  [20, -82, 24, 0],
  [1, -62, 25, 2],
  [-34, -78, 16, 1],
  [35, -80, 16, 2],
];
function plant(t, many) {
  const L = on(t),
    p = full(t) ? 1 : L.length / FULL,
    h = HUES[t % HUES.length];
  return `<ellipse cx="0" cy="4" rx="${58 * (1 - p)}" ry="${20 * (1 - p)}" fill="var(--snow)"/><ellipse cx="12" cy="3" rx="42" ry="10" fill="#2a1a16" opacity=".14"/>${BLOB.map((b) => `<path d="${puff(b[0], b[1], b[2])}" fill="${tone(p, (b[0] + 40) / 80, h[b[3]])}"/>`).join("")}<path d="M-9 3C-5-10-6-26-5-44H6C5-26 5-10 10 3Q0-1-9 3Z" fill="var(--wood)"/><path d="M-2-40Q-12-54-28-62M2-42Q12-58 27-66M0-42Q1-64-2-88M-1-60Q-10-70-16-82M1-62Q10-74 14-88" fill="none" stroke="var(--wood)" stroke-width="4.500" stroke-linecap="round"/>${L.map(
    (n, i) => {
      const a = i * 2.4 + t,
        q = Math.sqrt((i + 0.6) / FULL) * 39,
        x = (q * Math.cos(a)).toFixed(1),
        y = (-74 + q * 0.82 * Math.sin(a)).toFixed(1);
      return n.gone
        ? ""
        : many
          ? `<circle cx="${x}" cy="${y}" r="5" fill="${C(n.c).c}" stroke="#6e423e" stroke-width="1.5"/>`
          : `<g transform="translate(${x} ${y}) scale(.27)" style="--c:${C(n.c).c}" ${G}>${OR(n.o).s}</g>`;
    },
  ).join("")}`;
}
// 숲에 서 있는 작은 풀리양: 큰 풀리양을 복사해 웃는 얼굴만 남깁니다
const BOB = $("bob").cloneNode(true),
  MINIS = [],
  mini = (l) =>
    (MINIS[l] ??= (() => {
      const b = BOB.cloneNode(true),
        off = [
          ".eh",
          ".mw",
          ".es",
          l < 2 ? ".sc" : ".nk",
          l ? ".mz,.cap,.f0" : ".mo",
          l < 2 ? ".mh" : ".mo",
          l === 3 ? "" : ".f3",
          l === 4 ? "" : ".f4",
        ]
          .filter(Boolean)
          .join();
      b.querySelectorAll(off).forEach((e) => e.remove());
      if (!l) b.querySelectorAll(".bl").forEach((e) => (e.style.opacity = ".35"));
      b.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
      b.removeAttribute("id");
      return b.outerHTML;
    })());
let place = [];
function woods() {
  const W = $("land").clientWidth;
  if (!W) return;
  const N = Math.max(last(), growing()) + 1,
    cur = growing(),
    use = Math.min(W - 24, 1160),
    col = W < 560 ? 3 : W < 900 ? 4 : 5,
    cw = use / col,
    k = Math.min(1.5, cw / 136),
    rh = 178 * k,
    rows = Math.max(col > 3 ? 2 : 3, Math.ceil((N + 1) / col)),
    top = 60 + 150 * k,
    H = top + (rows - 1) * rh + 92,
    x0 = (W - use) / 2,
    many = N > 40;
  place = Array.from({ length: rows * col }, (_, i) => {
    const q = (i / col) | 0,
      c = q % 2 ? col - 1 - (i % col) : i % col;
    return [
      x0 + (c + 0.5) * cw + (rnd(i + 1) - 0.5) * cw * 0.16,
      top + q * rh + Math.sin(c * 1.9 + q) * 13 * k + (rnd(i + 9) - 0.5) * 12,
    ];
  });
  // 나무 사이로 이어지는 길
  const P = [[-40, place[0][1] + 20], ...place, [rows % 2 ? W + 40 : -40, place.at(-1)[1] + 26]];
  let d = "M" + P[0];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i],
      b = P[i],
      c = P[i + 1],
      e = P[i + 2] || c;
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6 + 8).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6 + 8).toFixed(1)} ${c[0].toFixed(1)} ${(c[1] + 6).toFixed(1)}`;
  }
  let g = "";
  for (let i = 0; i < rows * 5; i++)
    g += `<ellipse cx="${(rnd(i + 40) * W) | 0}" cy="${(70 + rnd(i + 80) * (H - 90)) | 0}" rx="${(50 + rnd(i) * 80) | 0}" ry="${(16 + rnd(i + 5) * 18) | 0}" fill="var(--ld)"/>`;
  let o = "";
  for (let q = 0; q < rows; q++)
    for (let c = 1; c < col; c++) {
      const i = q * 9 + c,
        x = x0 + c * cw + (rnd(i + 20) - 0.5) * 24,
        y = top + q * rh - rh * 0.42 + (rnd(i + 30) - 0.5) * 18,
        v = (i * 3 + q) % 5;
      if (y < 78) continue;
      o +=
        v === 0
          ? `<g><ellipse cx="${x}" cy="${y}" rx="${36 * k}" ry="${14 * k}" fill="var(--pt)"/><ellipse cx="${x}" cy="${y}" rx="${31 * k}" ry="${11 * k}" fill="var(--pd)"/><path d="M${x - 14 * k} ${y - 2}h${12 * k}M${x + 2 * k} ${y + 4}h${13 * k}" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" stroke-linecap="round"/></g>`
          : v === 1 || v === 3
            ? `<path d="${puff(x, y, 10 * k, 7)}${puff(x + 15 * k, y + 4, 8 * k, 7)}" fill="light-dark(#8ccb76,#4f8f74)"/>`
            : `<g transform="translate(${x} ${y}) scale(${0.46 * k})"><use href="#flo"/><use href="#flo" x="34" y="13"/><use href="#flo" x="-28" y="17"/></g>`;
    }
  $("map").setAttribute("viewBox", `0 0 ${W} ${H}`);
  $("map").style.height = H + "px";
  $("map").innerHTML =
    `<path d="M0 52C${W * 0.2} 8 ${W * 0.36} 10 ${W * 0.52} 30S${W * 0.84} 60 ${W} 22V${H + 2}H0Z" fill="var(--lg)"/>${g}<path d="${d}" fill="none" stroke="var(--pe)" stroke-width="${30 * k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--pt)" stroke-width="${24 * k}" stroke-linecap="round"/>${o}` +
    place
      .map(([x, y], i) =>
        i >= N
          ? `<g transform="translate(${x.toFixed(1)} ${(y + 4).toFixed(1)}) scale(${k})"><ellipse rx="26" ry="10" fill="light-dark(#d9b98a,#5e5878)" stroke="light-dark(#b9925f,#7d779c)" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 0V-13M0-9q-10 0-10-9 10 0 10 9M0-11q0-9 10-9 0 9-10 9" fill="light-dark(#79bf63,#6fb98f)" stroke="light-dark(#5a9c49,#4f8f74)" stroke-width="2"/>${i === N ? `<text y="29" text-anchor="middle" font-size="${13.5 / Math.min(1, k)}" fill="var(--ink)">다음 나무 자리</text>` : ""}</g>`
          : "",
      )
      .join("") +
    place
      .map((p, i) => [p, i])
      .filter(([, i]) => i < N)
      .sort((a, b) => a[0][1] - b[0][1])
      .map(([[x, y], t]) => {
        const L = on(t),
          ok = full(t),
          m = L.some((n) => mine(n.id) && !n.gone),
          nm = many ? "" : nick(t),
          tx =
            (nm ? (ok || W >= 560 ? `${t + 1}호 ` : "") + nm : `${t + 1}호`) +
            (ok ? "" : ` ${L.length}/${FULL}`),
          f = 14 / Math.min(1, k),
          w = tx.length * f * (nm ? (ok ? 0.8 : 0.74) : 0.62) + 18;
        return `<g class="wt" data-t="${t}" tabindex="0" role="button" aria-label="${tn(t)}, ${ok ? "활짝 피었어요" : "자라는 중이에요"}. 소원 ${L.length}개, 덕담 ${warm(t)}개${m ? ", 내 소원이 있어요" : ""}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"><rect class="ht" x="-58" y="-126" width="116" height="164" rx="16" fill="transparent"/><g class="tb">${plant(t, many)}${ok && !many ? '<path d="M3-13C14-15 20-21 30-22S45-25 50-29M37-23q5 3 9 2" fill="none" stroke="var(--wood)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><use href="#dhi" x="-62" y="-38"/><use href="#bbi" x="23" y="-49.500"/>' : ""}${m ? '<g transform="translate(34 -112)"><rect x="-22" y="-11" width="44" height="22" rx="11" fill="#5a333a"/><text y="5" text-anchor="middle" font-size="14" fill="#fff">내 거</text></g>' : ""}</g><rect class="lb" x="${-w / 2}" y="12" width="${w}" height="${f + 9}" rx="${(f + 9) / 2}"/><text class="lt" y="${12 + f * 1.18}" text-anchor="middle" font-size="${f}">${tx}</text>${t === cur ? '<g transform="translate(' + (x + 92 * k > W ? -90 : 28) + ' -54) scale(.175)"><g class="ps">' + mini(level(warm(t))) + "</g></g>" : ""}</g>`;
      })
      .join("");
  const all = live();
  $("fs").innerHTML =
    `<b>${N}</b>그루에 소원 <b>${all.length}</b>개, 덕담 <b>${all.reduce((a, n) => a + n.msgs.length, 0)}</b>개가 달렸어요.${all.some((n) => n.ex) ? ` <small>(예시 소원 ${all.filter((n) => n.ex).length}개 포함)</small>` : ""}`;
  $("fw").hidden = !all.some((n) => mine(n.id));
}
const CLOUD = '<path d="M22 60C-6 58-4 26 24 28C28 2 66-4 78 18C96 2 128 10 126 34C152 34 152 62 128 62Z"/>';
$("cds").innerHTML = [
  ["-3%", "-14px", 190],
  ["80%", "-6px", 230],
  ["20%", "-46px", 140],
]
  .map(
    ([l, t, w], i) =>
      `<svg class="cd" viewBox="-4 -4 156 72" style="left:${l};top:${t};width:min(${w}px,27vw);animation-delay:-${i * 6}s">${CLOUD}</svg>`,
  )
  .join("");
async function fly(f) {
  if (flying) return;
  flying = true;
  if (!calm) {
    $("veil").className = "on";
    await wait(580);
  }
  f();
  if (!calm) {
    await wait(90);
    $("veil").className = "";
    await wait(560);
  }
  flying = false;
}
const now = (e) => e.scrollIntoView({ block: "start", behavior: "instant" }),
  IN = document.querySelector("#stage .in");
function climb(hi) {
  if (busy || flying || sky) return;
  if (!calm) IN.classList.add("up");
  const seen = typeof hi === "number" ? hi : -1;
  fly(() => {
    demo = false;
    sky = true;
    IN.classList.remove("up", "down");
    IN.classList.add("away");
    $("air").hidden = true;
    $("fp").hidden = true;
    $("land").className = "";
    $("wood").hidden = false;
    woods();
    const t = seen < 0 ? no : seen,
      e = $("map").querySelector(`[data-t="${t}"]`);
    now($("stage"));
    $("wood").focus({ preventScroll: true });
    if (e) {
      if (e.getBoundingClientRect().bottom > innerHeight)
        e.scrollIntoView({ block: "center", behavior: "instant" });
      if (seen >= 0) {
        e.classList.add("hey");
      }
    }
    setTimeout(gust, 1200);
  });
}
function leave(t, id) {
  if (flying || !sky) return;
  const p = place[t] || place[0];
  $("land").style.transformOrigin = `${p[0]}px ${p[1] - 60}px`;
  if (!calm) $("land").className = "dive";
  fly(() => {
    sky = false;
    $("wood").hidden = true;
    $("land").className = "";
    $("air").hidden = false;
    IN.classList.remove("away");
    if (!calm) {
      IN.classList.add("down");
      setTimeout(() => IN.classList.remove("down"), 750);
    }
    no = t;
    draw();
    now($("stage"));
    if (id) open(id);
    else {
      still = true;
      visit();
      still = false;
    }
  });
}
function visit() {
  mood("happy");
  if (!full(no)) {
    say(on(no).length ? "지금 자라는 나무양!" : "첫 소원 달아주양!");
    show("fm");
    return;
  }
  const L = on(no)
    .filter((n) => !n.gone)
    .sort((a, b) => b.msgs.length - a.msgs.length);
  $("lh").textContent = `${tn(no)}에 달린 소원`;
  $("lp").textContent = `덕담 ${warm(no)}개를 받은 나무예요. 눌러서 읽고 덕담도 달아보세요.`;
  $("ll").innerHTML = L.map(
    (n) =>
      `<li><button type="button" data-id="${esc(n.id)}">${icon(n)}<span>${esc(n.t)}</span><b>덕담 ${n.msgs.length}</b></button></li>`,
  ).join("");
  say(`${nick(no) || no + 1 + "호 나무"}에 왔양!`);
  show("list");
}
document.querySelectorAll(".toF").forEach((b) => (b.onclick = () => climb()));
key($("toF"), () => climb());
$("fb").onclick = () => leave(no);
$("ll").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) open(b.dataset.id);
};
$("map").addEventListener("click", (e) => {
  const t = e.target.closest(".wt");
  if (t) leave(+t.dataset.t);
});
key($("map"), (e) => leave(+e.target.closest(".wt").dataset.t));
let mi = 0;
$("fw").onclick = () => {
  const T = [
      ...new Set(
        live()
          .filter((n) => mine(n.id))
          .map((n) => n.tree),
      ),
    ].sort((a, b) => b - a),
    e = $("map").querySelector(`[data-t="${T[mi++ % T.length]}"]`);
  if (!e) return;
  document.querySelectorAll(".hey").forEach((x) => x.classList.remove("hey"));
  void e.getBoundingClientRect();
  e.classList.add("hey");
  go(e, "center");
};
// 숲 위로 덕담이 하나씩 떠오릅니다
function gust() {
  if (!sky || flying || document.hidden || $("fp").matches(":hover")) return;
  const f = $("fp"),
    L = live().filter((n) => n.msgs.length && place[n.tree] && String(n.tree) !== f.dataset.t);
  if (!L.length) return;
  const n = pick(L),
    m = pick(n.msgs),
    [x, y] = place[n.tree],
    W = $("land").clientWidth,
    k = Math.min(1.5, Math.min(W - 24, 1160) / (W < 560 ? 3 : W < 900 ? 4 : 5) / 136);
  f.hidden = true;
  f.textContent = m.t;
  f.dataset.t = n.tree;
  f.dataset.id = n.id;
  f.hidden = false;
  const h = f.offsetWidth / 2,
    c = Math.min(W - h - 6, Math.max(h + 6, x));
  f.style.left = c + "px";
  f.style.top = y - 118 * k + "px";
  f.style.setProperty("--t", Math.max(14 - h, Math.min(h - 14, x - c)) + "px");
}
setInterval(gust, calm ? 6000 : 2600);
$("fp").onclick = () => leave(+$("fp").dataset.t, $("fp").dataset.id);
let rw = 0;
new ResizeObserver(() => {
  const w = $("land").clientWidth;
  if (sky && w !== rw) {
    rw = w;
    $("fp").hidden = true;
    woods();
  }
}).observe($("land"));
