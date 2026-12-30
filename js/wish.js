/* 소원 쓰기: 입력 검사, 자리 고르기, 나무에 달기 */
$("cats").addEventListener("change", (e) => {
  cat = e.target.value;
  prop(cat);
  tint();
  mood();
  say(
    {
      town: "우리 동네, 어떻게 바뀌면 좋겠양?",
      bus: "가는 길이 편해지면 좋겠양!",
      safe: "모두 안전하면 좋겠양!",
      care: "함께 챙기면 좋겠양!",
      web: "클릭 한 번이면 좋겠양!",
      doc: "간단해지면 좋겠양!",
    }[cat],
  );
});
$("ornp").addEventListener("change", (e) => {
  orn = e.target.value;
  mood();
  say(ORN[orn].n + ", 예쁘양!");
});
$("line").addEventListener("input", () => {
  $("cnt").textContent = $("line").value.length + "/60";
  $("err").hidden = true;
});
function check(t, w) {
  const s = t + " " + w;
  if (/\d{6}\s*-?\s*[1-8]\d{6}|0\d{1,2}[\s.-]?\d{3,4}[\s.-]?\d{4}|\S+@\S+\.\S+/.test(s))
    return "전화번호, 주민등록번호, 이메일 같은 개인정보는 빼고 적어주세요.";
  if (/시발|씨발|병신|개새|좆|지랄|ㅅㅂ|ㅂㅅ/.test(s.replace(/\s/g, ""))) return "고운 말로 바꿔 적어주세요.";
}
const tidy = (i) => $(i).value.trim().replace(/\s+/g, " ");
$("fm").addEventListener("submit", (e) => {
  e.preventDefault();
  const t = tidy("line"),
    m = t.length < 4 ? "조금만 더 적어주세요." : check(t, tidy("nick"));
  if (m) {
    $("err").textContent = m;
    $("err").hidden = false;
    $("line").focus();
    return;
  }
  cat = checked("cat");
  orn = checked("orn");
  if (no !== growing()) {
    if (!flying)
      fly(() => {
        no = growing();
        draw();
        spot(`${nick(no) || "새 나무"}에 달아주양!`);
      });
    return;
  }
  spot("어디에 달까양?");
});
function spot(w) {
  $("pv").style.setProperty("--c", C(cat).c);
  $("pv").innerHTML = `<g ${G}>${ORN[orn].s}</g>`;
  $("perr").textContent = "";
  mood();
  say(w);
  show("place");
}
const WHY = {
  taken: "방금 다른 분이 그 자리에 달았어요. 다른 자리를 골라주세요.",
  full: "그사이 나무가 다 피었어요! 새 나무에서 자리를 골라주세요.",
  busy: "지금 소원이 한꺼번에 몰리고 있어요. 1분 뒤 다시 달아주세요.",
  private: "개인정보로 보이는 내용이 있어요. 글을 고쳐주세요.",
  rude: "고운 말로 바꿔 적어주세요.",
};
async function hang(i) {
  if (view !== "place" || busy) return;
  busy = true;
  const n = {
    id: "m" + Date.now(),
    tree: no,
    spot: i,
    c: cat,
    o: orn,
    t: tidy("line"),
    w: tidy("nick") || "익명의 양",
    at: Date.now(),
  };
  try {
    n.id = (await store.add(n)) || n.id;
  } catch (e) {
    await load();
    if (e.message === "full") {
      no = growing();
      draw();
    }
    $("perr").textContent = WHY[e.message] || "장식을 달지 못했어요. 인터넷 연결을 확인하고 다시 눌러주세요.";
    busy = false;
    return;
  }
  me.mine.push(n.id);
  keep();
  fresh = n.id;
  $("line").value = $("nick").value = "";
  $("cnt").textContent = "0/60";
  $("scene").classList.remove("placing");
  mood("stamping");
  say("소원 달았양! 꼭 이뤄지양!");
  const up = await load();
  fresh = "";
  bloomed = full(no);
  const c = on(no).length;
  if (!up && c === FULL - 3) banner("나무 위에 누가 숨어 있어요. 찾아보세요!");
  if (c === FULL) banner("다행이가 축하하러 왔어요!");
  await wait(calm ? 700 : 1800);
  busy = false;
  if (view === "place") cookie();
}
$("spots").addEventListener("click", (e) => {
  const s = e.target.closest(".sp");
  if (s) hang(+s.dataset.i);
});
$("auto").onclick = () => {
  const s = pick([...document.querySelectorAll(".sp")]);
  if (s) hang(+s.dataset.i);
};
$("back").onclick = () => show("fm");
const key = (el, f) =>
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      f(e);
    }
  });
key($("spots"), (e) => hang(+e.target.closest(".sp").dataset.i));
