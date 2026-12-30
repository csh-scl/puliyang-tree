/* 시작: 풀리양 반응, 눈송이, 첫 불러오기, 움직임 멈추기 */
let pokeT = 0;
function poke() {
  const e = $("sheep");
  if (busy) return;
  const old = e.getAttribute("class") || "";
  clearTimeout(pokeT);
  if (!old.includes("poke")) e.dataset.back = old;
  const back = e.dataset.back || "";
  mood("happy", "poke", back.includes("gold") ? "gold" : "");
  say(pick([...LINES, LV[Math.max(0, lv)][3]].filter((l) => l !== $("say").textContent)));
  pokeT = setTimeout(() => {
    if (e.classList.contains("poke")) mood(back);
  }, 1400);
}
$("sheep").addEventListener("click", poke);
key($("sheep"), poke);
addEventListener(
  "pointermove",
  (e) => {
    if (calm) return;
    const r = $("sheep").getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height * 0.44,
      d = Math.hypot(x, y) || 1,
      k = Math.min(d / 60, 1);
    $("look").style.transform = `translate(${(x / d) * 6 * k}px,${(y / d) * 5 * k}px)`;
  },
  { passive: true },
);
$("air").innerHTML = Array.from(
  { length: 16 },
  (_, i) =>
    `<i style="left:${i * 6.4 - 3}%;animation-duration:${9 + ((i * 7) % 8)}s;animation-delay:-${(i * 3.7) % 14}s;opacity:${0.55 + (i % 4) * 0.15}"></i>`,
).join("");
$("bar").innerHTML =
  '<svg viewBox="-17 -17 34 34"><circle class="bud" r="6"/><use href="#flo"/></svg>'.repeat(FULL);
prop(cat);
tint();
store.watch(load);
notes = EXAMPLES;
no = home();
draw();
(async () => {
  try {
    notes = await store.list();
  } catch (e) {
    notes = EXAMPLES;
    $("net").hidden = false;
  }
  no = home();
  lvTree = -1;
  draw();
  wall();
  inbox();
  setTimeout(breeze, 900);
})();
$("how").textContent = LIVE
  ? "‘예시’가 붙은 글은 처음 오신 분들을 위해 넣어둔 보기예요."
  : "‘예시’ 글은 화면을 보여주려고 넣은 가상의 글이에요. 체험판이라 직접 단 소원과 덕담은 이 브라우저에만 저장돼요.";
const stillUI = () => {
  $("still").textContent = calm ? "움직임 다시 켜기" : "움직임 멈추기";
  $("still").setAttribute("aria-pressed", calm);
};
stillUI();
$("still").onclick = () => {
  calm = !calm;
  if (palV === "peek") {
    stopPals();
    calm ? peekUp() : peekDown();
  }
  write("puliyang-still", calm ? 1 : 0);
  document.documentElement.classList.toggle("still", calm);
  stillUI();
};
