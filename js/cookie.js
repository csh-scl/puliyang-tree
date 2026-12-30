/* 포춘쿠키 */
let sure = false;
const pips = () =>
  document.querySelectorAll(".pips i").forEach((e, i) => (e.className = i < taps ? "on" : ""));
function cookie(g = false) {
  sure = g === true;
  taps = 0;
  const k = $("ck");
  k.className = "";
  k.dataset.n = 0;
  pips();
  $("ckt").textContent = "톡, 톡, 톡! 세 번 두드리세요";
  mood();
  say(sure ? "황금 쿠키 받으양!" : "덕담 쿠키 나왔양!");
  show("cookiev");
  k.focus({ preventScroll: true });
}
$("skip").onclick = () => {
  cat = checked("cat");
  cookie();
};
$("ck").onclick = () => {
  if (taps > 2) return;
  const k = $("ck");
  taps++;
  pips();
  k.classList.remove("hit");
  void k.offsetWidth;
  k.classList.add("hit");
  if (taps < 3) {
    k.dataset.n = taps;
    $("ckt").textContent = taps < 2 ? "금이 갔어요! 두 번 더" : "거의 다 됐어요! 한 번 더";
    mood("wow");
    say(taps < 2 ? "오, 금 갔양!" : "한 번만 더 하양!");
    return;
  }
  k.dataset.n = 0;
  k.classList.add("open");
  say("와사삭!");
  setTimeout(reveal, calm ? 200 : 620);
};
const boom = (n, c) => {
  if (!calm)
    $("conf").innerHTML = Array.from(
      { length: n },
      () =>
        `<i style="background:${pick(c)};--x:${((Math.random() - 0.5) * 560) | 0}px;--y:${(Math.random() * 440 - 190) | 0}px;--r:${(Math.random() * 900) | 0}deg"></i>`,
    ).join("");
};
function reveal() {
  const g = sure || Math.random() < 0.1;
  luck = pick((g ? GOLD : C(cat).f).filter((x) => x !== luck));
  const [a, b] = luck.split("|");
  if (!me.seen.includes(luck)) {
    me.seen.push(luck);
    keep();
  }
  show("luck");
  $("luck").className = g ? "gold" : "";
  $("fk").textContent = g ? "황금 풀리양의 새해 덕담" : "풀리양의 새해 덕담";
  $("ft").textContent = a;
  $("fi").textContent = "행운의 아이템: " + b;
  $("dex").textContent = `지금까지 모은 덕담 ${me.seen.filter((x) => ALL.includes(x)).length}/${ALL.length}`;
  $("copy").textContent = "덕담 복사";
  $("give1").textContent = bloomed ? "꽃 핀 나무 보러 가기" : "나도 덕담 달기";
  $("give1").hidden = !bloomed && !next();
  $("mk").hidden = !lastWish();
  prop(cat);
  mood("happy", g ? "gold" : "");
  say(g ? "나 황금 됐양!!" : "새해 복 많이 받으양!");
  boom(g ? 60 : 34, g ? ["#efd08a", "#f9ecc4", "#fac641"] : ["#ea505a", "#5c95ee", "#fac641", "#ffabc2"]);
}
$("give1").onclick = () => (bloomed ? bloom() : open(next()));
$("again").onclick = () => {
  cat = pick(Object.keys(CATS));
  prop(cat);
  cookie();
};
document.querySelectorAll(".fresh").forEach(
  (b) =>
    (b.onclick = () => {
      if (bloomed) {
        bloom();
        return;
      }
      cat = checked("cat");
      prop(cat);
      mood();
      say("뭐가 바뀌면 좋겠양?");
      show("fm");
      $("line").focus({ preventScroll: true });
    }),
);
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      `[${$("fk").textContent}] ${$("ft").textContent} (${$("fi").textContent})`,
    );
    $("copy").textContent = "복사했어요";
  } catch (e) {
    $("copy").textContent = "복사하지 못했어요";
  }
};
