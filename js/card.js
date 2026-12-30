/* 소원 카드: 내 소원을 SNS에 올릴 수 있는 정사각형 이미지로 (공식 캐릭터는 넣지 않습니다) */
const lastWish = () => [...live()].filter((n) => mine(n.id)).sort((a, b) => b.at - a.at)[0];
const pic = (svg, w, h) =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${svg[0]}">${svg[1]}</svg>`,
      );
  });
const FLO = $("flo").outerHTML.replace(' id="flo"', ""),
  plain = (h) =>
    h
      .replace(/var\(--wd\)/g, "#f3dfd6")
      .replace(/var\(--w\)/g, "#fffdf8")
      .replace(/ (class|style)="[^"]*"/g, "")
      .replace(/<use href="#flo"([^>]*)>(<\/use>)?/g, (_, a) => `<g${a.replace(/\/$/, "")}>${FLO}</g>`);
async function makeCard(n) {
  const S = 1080,
    c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d"),
    g = x.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, "#9fdaf3");
  g.addColorStop(1, "#fff3dc");
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  try {
    await Promise.all([
      document.fonts.load("64px Jua", "소원나무"),
      document.fonts.load('700 34px "Pretendard Variable",Pretendard', "행정"),
    ]);
  } catch (e) {}
  const blob = (X, Y, R, col) => {
    x.fillStyle = col;
    x.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = (i * 6.283) / 9;
      x.moveTo(X, Y);
      x.arc(X + R * 0.62 * Math.cos(a), Y + R * 0.62 * Math.sin(a), R * 0.46, 0, 7);
    }
    x.arc(X, Y, R * 0.8, 0, 7);
    x.fill();
  };
  [
    [40, 60, 190, "#ffc1d1"],
    [250, -10, 150, "#ffabc2"],
    [1050, 70, 200, "#ffabc2"],
    [850, -20, 150, "#ffd9e2"],
  ].forEach((a) => blob(...a));
  x.fillStyle = "#abdf8a";
  x.beginPath();
  x.ellipse(540, 1120, 900, 270, 0, 0, 7);
  x.fill();
  const de = `<defs>${$("cb").outerHTML}${$("ch").outerHTML}${$("kn").outerHTML}</defs>`,
    sheep = await pic(["0 -8 360 368", de + plain(mini(2))], 520, 532),
    orn = await pic(["-44 -44 88 88", `<g ${G}>${OR(n.o).s.replace(/var\(--c\)/g, C(n.c).c)}</g>`], 300, 300),
    flo = await pic(["-20 -20 40 40", FLO], 120, 120);
  x.shadowColor = "#6b4a3c33";
  x.shadowBlur = 40;
  x.shadowOffsetY = 12;
  x.fillStyle = "#fff";
  x.beginPath();
  x.roundRect(90, 215, 900, 440, 48);
  x.fill();
  x.shadowColor = "transparent";
  const F = (z, w) =>
    (x.font = w
      ? `${w} ${z}px "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif`
      : `${z}px Jua,"Malgun Gothic",sans-serif`);
  x.textAlign = "center";
  x.fillStyle = "#40232a";
  F(34, 700);
  x.fillText("「내가 바꾸고 싶은 행정 불편 한 줄」", 540, 96);
  F(66);
  x.fillText("풀리양의 소원나무", 540, 172);
  let z = 64,
    L;
  for (; ; z -= 4) {
    F(z);
    L = [""];
    for (const w of n.t.split(" ")) {
      const t = L.at(-1) ? L.at(-1) + " " + w : w;
      if (x.measureText(t).width > 770 && L.at(-1)) L.push(w);
      else L[L.length - 1] = t;
    }
    if (L.some((t) => x.measureText(t).width > 800) && z > 30) continue;
    if (L.length * z * 1.35 <= 240 || z <= 30) break;
  }
  L.forEach((t, i) => x.fillText(t, 540, 450 + (i - (L.length - 1) / 2) * z * 1.35 + z * 0.1));
  F(32, 500);
  x.fillStyle = "#755760";
  x.fillText(`${n.w} · ${tn(n.tree)}`, 540, 612);
  x.drawImage(orn, 455, 190, 170, 170);
  x.drawImage(sheep, 335, 628, 388, 397);
  [
    [150, 760, 90],
    [890, 740, 110],
    [800, 880, 70],
    [230, 900, 64],
  ].forEach(([a, b, w]) => x.drawImage(flo, a, b, w, w));
  F(34, 700);
  x.fillStyle = "#40232a";
  x.fillText("2027 새해 소원", 540, 1062);
  return c.toDataURL("image/png");
}
async function showCard(n) {
  if (!n) return;
  try {
    $("ci").src = await makeCard(n);
  } catch (e) {
    return;
  }
  $("ci").alt = `소원 카드: ${n.t}`;
  $("cl").textContent = "주소 복사";
  mood("happy");
  say("자랑하고 싶은 소원이양!");
  show("card");
}
$("mk").onclick = () => showCard(lastWish());
$("mk2").onclick = () => showCard(notes.find((n) => n.id === sel));
$("cs").onclick = () => {
  const a = document.createElement("a");
  a.href = $("ci").src;
  a.download = "puliyang-wish.png";
  a.click();
};
$("cl").onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href.split("#")[0]);
    $("cl").textContent = "복사했어요";
  } catch (e) {
    $("cl").textContent = "복사하지 못했어요";
  }
};
$("cardBack").onclick = () => {
  mood();
  show("fm");
};
