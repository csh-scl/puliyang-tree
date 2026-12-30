/* 꽃이 다 폈을 때 */
function bloom() {
  bloomed = false;
  $("bt").textContent = `${tn(no)}가 활짝 피었어요`;
  $("bl").innerHTML = on(no)
    .filter((n) => !n.gone)
    .sort((a, b) => b.msgs.length - a.msgs.length)
    .slice(0, 3)
    .map((n) => `<li>${icon(n)}<span>${esc(n.t)}</span><b>덕담 ${n.msgs.length}</b></li>`)
    .join("");
  $("bn").textContent = demo ? "미리보기 끝내기" : `${no + 2}호 나무 심기`;
  $("bx").hidden = demo;
  show("bloom");
  mood("happy", "gold");
  say("다행이도 축하하러 왔양!");
  hearts(14);
  boom(70, ["#ffabc2", "#ffd9e2", "#fff", "#fac641"]);
  if (small()) go($("scene"), "start");
}
$("bn").onclick = () => {
  if (demo) demo = false;
  else no = growing();
  draw();
  mood();
  say(on(no).length ? "뭐가 바뀌면 좋겠양?" : "새 나무다! 첫 소원 달아주양");
  show("fm");
};
$("bx").onclick = () => climb(no);
$("demo").onclick = async () => {
  if (demo || flying) return;
  if (sky) {
    leave(no);
    await wait(calm ? 0 : 1300);
  }
  demo = true;
  show("fm");
  go($("stage"), "start");
  let was = -1;
  for (let i = 0; i <= FULL; i++) {
    grow(i);
    const l = Math.floor((i / FULL) * 4 + 0.01),
      c = l !== was;
    was = l;
    if (c && l) {
      feel(l);
      party(l);
    } else if (!i) {
      feel(0);
      mood();
      say(LV[0][3]);
    }
    await wait(calm ? 0 : c ? 1100 : 320);
  }
  await wait(calm ? 0 : 900);
  if (demo) bloom();
};
