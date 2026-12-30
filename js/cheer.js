/* 나무 위에 덕담 글 띄우기 */
const POP = [...document.querySelectorAll("#scene .pop")];
let turn = 0,
  hold = 0;
function pop(e, n, m) {
  const [x, y] = SPOTS[n.spot] || SPOTS[0],
    W = $("scene").clientWidth,
    k = W / 760;
  e.hidden = true;
  e.textContent = m.t;
  e.dataset.id = n.id;
  e.dataset.m = m.id;
  e.hidden = false;
  const h = e.offsetWidth / 2,
    c = Math.min(W - h, Math.max(h, x * k));
  e.style.left = c + "px";
  e.style.top = (y + 8) * k + "px";
  e.style.setProperty("--t", Math.max(14 - h, Math.min(h - 14, x * k - c)) + "px");
}
function breeze() {
  if (
    sky ||
    document.hidden ||
    busy ||
    demo ||
    view === "place" ||
    Date.now() < hold ||
    POP.some((e) => e.matches(":hover"))
  )
    return;
  const e = POP[small() ? 0 : turn++ % 2],
    o = POP.find((p) => p !== e);
  if (small()) o.hidden = true;
  const far = (n) =>
    o.hidden ||
    !notes.some((x) => x.id === o.dataset.id) ||
    Math.hypot(
      SPOTS[n.spot][0] - SPOTS[notes.find((x) => x.id === o.dataset.id).spot][0],
      SPOTS[n.spot][1] - SPOTS[notes.find((x) => x.id === o.dataset.id).spot][1],
    ) > 240;
  let L = on(no).filter((n) => !n.gone && n.msgs.length && SPOTS[n.spot]);
  if (sel && view === "note") {
    const a = L.filter((n) => n.id === sel);
    if (a.length) {
      L = a;
      o.hidden = true;
    }
  } else L = L.filter(far);
  L = L.flatMap((n) => n.msgs.map((m) => [n, m])).filter(([, m]) => m.id !== e.dataset.m);
  if (L.length) pop(e, ...pick(L));
  else if (!on(no).some((n) => n.id === e.dataset.id && !n.gone)) e.hidden = true;
}
POP.forEach(
  (e) =>
    (e.onclick = () => {
      if (!busy) open(e.dataset.id);
    }),
);
setInterval(breeze, calm ? 6000 : 2600);

/* 덕담 주고받기 */
const kind = (k) => (CATS[k] ? k : OLD[k] || "town");
function fill(n) {
  $("pre").innerHTML = CHEERS[kind(n.c)].map((t) => `<button type="button">${t}</button>`).join("");
  const my = mine(n.id),
    sent = me.sent[n.id];
  $("ni").style.setProperty("--c", C(n.c).c);
  $("ni").innerHTML = `<g ${G}>${OR(n.o).s}</g>`;
  $("nc").style.setProperty("--c", C(n.c).c);
  $("nc").textContent = C(n.c).n;
  $("nt").textContent = n.t;
  $("nw").textContent = `${n.w}${n.ex ? " (예시)" : my ? " (나)" : ""} · 받은 덕담 ${n.msgs.length}개`;
  $("got").innerHTML =
    n.msgs
      .slice(-3)
      .map((m) => `<span>${esc(m.t)}</span>`)
      .join("") || `<p>${my ? "곧 덕담이 도착할 거예요." : "첫 덕담을 기다리고 있어요."}</p>`;
  $("give").hidden = my || !!sent;
  $("done").hidden = !$("give").hidden;
  $("lt").hidden = $("done").hidden || gift || !$("lt").textContent;
  $("gift").hidden = !gift;
  $("mk2").hidden = !my;
  $("more").hidden = gift || !next();
  $("merr").hidden = true;
}
function open(id) {
  const n = notes.find((x) => x.id === id && !x.gone);
  if (!n) return;
  if (n.tree !== no) {
    no = n.tree;
    draw();
  }
  gift = false;
  sel = id;
  document.querySelectorAll(".or").forEach((o) => o.classList.toggle("sel", o.dataset.id === id));
  if (mine(id)) {
    me.got[id] = n.msgs.length;
    keep();
    inbox();
  }
  fill(n);
  mood();
  say(mine(id) ? "네 소원이양!" : me.sent[id] ? "덕담 고맙양!" : "덕담 한마디 해주양!");
  show("note");
}
// 덕담을 적게 받은 소원부터 보여줍니다
const next = () => {
  const L = live().filter((n) => !mine(n.id) && !me.sent[n.id] && n.id !== sel);
  if (!L.length) return "";
  const h = L.some((n) => n.tree === no) ? L.filter((n) => n.tree === no) : L,
    m = Math.min(...h.map((n) => n.msgs.length));
  return pick(h.filter((n) => n.msgs.length === m)).id;
};
async function cheer(t) {
  const id = sel;
  if (!id || busy || me.sent[id]) return;
  const m = t.length < 2 ? "두 글자 이상 적어주세요." : check(t, "");
  if (m) {
    $("merr").textContent = m;
    $("merr").hidden = false;
    return;
  }
  busy = true;
  const m2 = { id: "c" + Date.now(), note: id, t, at: Date.now() };
  try {
    await store.cheer(m2);
  } catch (e) {
    $("merr").textContent = WHY[e.message] || "덕담을 달지 못했어요. 인터넷 연결을 확인하고 다시 눌러주세요.";
    $("merr").hidden = false;
    busy = false;
    return;
  }
  me.sent[id] = t;
  keep();
  $("msg").value = "";
  busy = false;
  newTag = id;
  const up = await load();
  newTag = "";
  const nn = notes.find((n) => n.id === id);
  POP[1].hidden = true;
  setTimeout(() => pop(POP[0], nn, m2), calm ? 0 : 650);
  hold = Date.now() + 4600;
  if (up) {
    gift = true;
    gold = lv === LV.length - 1;
  } else {
    mood("happy");
    say(pick(["덕담 달았양! 예쁘양!", "마음이 따뜻해졌양!", "너도 복 받으양!"]));
    hearts(6);
  }
  if (view === "note" && sel === id) {
    fill(notes.find((n) => n.id === id));
    $(gift ? "gift" : "more").focus({ preventScroll: true });
    if (small()) go($("scene"), "start");
    else settle(view);
  }
}
$("pre").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) cheer(b.textContent);
};
$("own").addEventListener("submit", (e) => {
  e.preventDefault();
  cheer(tidy("msg"));
});
$("gift").onclick = () => {
  gift = false;
  cat = pick(Object.keys(CATS));
  prop(cat);
  cookie(gold);
  gold = false;
};
$("more").onclick = () => open(next());
$("inbox").onclick = () => open($("inbox").dataset.id);
$("ors").addEventListener("click", (e) => {
  const o = e.target.closest(".or");
  if (o && !busy) open(o.dataset.id);
});
key($("ors"), (e) => open(e.target.closest(".or").dataset.id));
$("notes").addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const { o, d } = b.dataset;
  if (o) {
    if (sky) leave(notes.find((n) => n.id === o).tree, o);
    else {
      go($("stage"), "start");
      open(o);
    }
  } else {
    try {
      await store.remove(d);
    } catch (x) {
      b.textContent = "지우지 못했어요";
      return;
    }
    me.mine = me.mine.filter((x) => x !== d);
    keep();
    if (view === "bloom" || view === "note") show("fm");
    await load();
  }
});
$("flt").onclick = (e) => {
  const b = e.target.closest("[data-f]");
  if (b) {
    flt = b.dataset.f;
    lim = 12;
    wall();
    document.querySelector(`[data-f=${flt}]`).focus();
  }
};
$("srt").onclick = (e) => {
  const b = e.target.closest("[data-s]");
  if (b) {
    srt = b.dataset.s;
    lim = 12;
    for (const x of $("srt").children) x.setAttribute("aria-pressed", x === b);
    wall();
  }
};
const hop = () => {
  if (busy || flying) return;
  fly(() => {
    no = growing();
    draw();
    now($("stage"));
    still = true;
    visit();
    still = false;
  });
};
$("toN").onclick = hop;
key($("toN"), hop);
$("mw").onclick = () => {
  lim += 12;
  wall();
};
