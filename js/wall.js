/* 소원 목록, 새 덕담 알림, 새 글 불러오기 */
function wall() {
  $("flt").innerHTML = [["all", "전체"], ...Object.entries(CATS).map(([k, c]) => [k, c.n])]
    .map(
      ([k, n]) =>
        `<button type="button" class="f" data-f="${k}" aria-pressed="${k === flt}">${n} ${live().filter((x) => k === "all" || C(x.c) === CATS[k]).length}</button>`,
    )
    .join("");
  const L = live()
    .filter((n) => flt === "all" || C(n.c) === CATS[flt])
    .sort((a, b) => (srt === "like" ? b.msgs.length - a.msgs.length : b.at - a.at));
  $("mw").hidden = L.length <= lim;
  $("mw").textContent = `소원 ${L.length - lim}개 더 보기`;
  $("notes").innerHTML =
    L.slice(0, lim)
      .map((n) => {
        const m = n.msgs.at(-1);
        return `<article class="n" style="--c:${C(n.c).c}"><div class="meta">${icon(n)}<b>${C(n.c).n}</b><span style="margin-inline-start:auto">${n.ex ? "예시" : mine(n.id) ? "내 소원" : ""}</span></div><p class="jua">${esc(n.t)}</p>${m ? `<p class="last">${esc(m.t)}</p>` : ""}<div class="meta"><span>${esc(n.w)}</span>${mine(n.id) ? `<button type="button" data-d="${esc(n.id)}">지우기</button>` : `<button type="button" data-o="${esc(n.id)}">${me.sent[n.id] ? "덕담 달았어요" : "덕담 달기"} ${n.msgs.length}</button>`}</div></article>`;
      })
      .join("") || "<p>아직 이 분야의 소원이 없어요. 첫 소원을 달아보세요.</p>";
}
function inbox() {
  const L = live().filter((n) => mine(n.id) && n.msgs.length > (me.got[n.id] || 0)),
    k = L.reduce((a, n) => a + n.msgs.length - (me.got[n.id] || 0), 0);
  $("inbox").hidden = !k;
  $("inbox").textContent = `내 소원에 새 덕담 ${k}개가 왔어요`;
  $("inbox").dataset.id = L[0]?.id || "";
}
async function load(quiet) {
  const old = seen;
  try {
    notes = await store.list();
    $("net").hidden = true;
  } catch (e) {
    $("net").hidden = false;
    if (!notes.length) notes = EXAMPLES;
    else if (quiet === true) return;
  }
  if ((quiet === true && LIVE && old === seen) || (quiet === true && (busy || demo || flying))) return;
  const up = draw();
  wall();
  inbox();
  if (sky) woods();
  return up;
}
