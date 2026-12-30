/* ───────── ② 내용: 분야, 새해 덕담, 장식, 풀리양 기분 ───────── */
const CATS = {
  town: {
    n: "동네",
    c: "#63c083",
    p: '<path d="M-22-2h42l-6 30h-30z" fill="#cb905b"/><path d="M-1-2v-30" stroke="#58934d" stroke-width="7"/><path d="M-1-24c-28 2-32-16-30-24 18-2 30 6 30 24zM-1-30c0-18 14-26 30-22 0 18-12 26-30 22z" fill="#76b665"/>',
    f: [
      "우리 동네에 웃을 일이 자꾸 생기양!|갓 구운 빵",
      "먼저 건넨 인사가 복으로 돌아오양!|반가운 안녕",
      "산책길마다 꽃길이 펼쳐지양!|편한 운동화",
      "네 소원이 새싹처럼 쑥쑥 자라양!|초록 화분",
      "가까운 곳에서 좋은 인연을 만나양!|동네 지도",
    ],
  },
  bus: {
    n: "교통",
    c: "#fac641",
    p: '<rect x="-36" y="-42" width="70" height="60" rx="11" fill="#fac641"/><rect x="-28" y="-33" width="54" height="25" rx="5" fill="#d9eefb"/><path d="M-1-33V-8"/><circle cx="-22" cy="6" r="4" fill="#fff"/><circle cx="20" cy="6" r="4" fill="#fff"/><path d="M-10 6h18"/><rect x="-28" y="18" width="13" height="10" rx="4" fill="#77504a"/><rect x="13" y="18" width="13" height="10" rx="4" fill="#77504a"/>',
    f: [
      "가는 길마다 초록불이 켜지양!|초록색 양말",
      "기다리던 버스가 딱 맞춰 오양!|교통카드",
      "늦을까 봐 뛰지 않아도 되는 해양!|여유로운 5분",
      "어딜 가든 좋은 자리가 기다리양!|창가 자리",
      "돌아가는 길에서도 행운을 만나양!|작은 우산",
    ],
  },
  safe: {
    n: "안전",
    c: "#f99a55",
    p: '<path d="M-15-30a14 14 0 0 1 28 0" fill="none"/><path d="M-20-30h38l6 11h-50z" fill="#f99a55"/><rect x="-19" y="-19" width="36" height="36" rx="4" fill="#fff3c4"/><path d="M-1 10c-11 0-9-11 0-20c9 9 11 20 0 20z" fill="#fac641"/><rect x="-25" y="17" width="48" height="10" rx="4" fill="#f99a55"/>',
    f: [
      "별일 없는 하루가 매일 이어지양!|단단히 묶은 신발끈",
      "어두운 길에도 환한 빛이 따라오양!|작은 손전등",
      "걱정하던 일이 무사히 지나가양!|따뜻한 목도리",
      "너도 가족도 모두 건강하양!|따끈한 물 한 잔",
      "든든한 사람이 늘 곁에 있양!|저장해 둔 번호",
    ],
  },
  care: {
    n: "복지",
    c: "#f2656c",
    p: '<rect x="-34" y="-18" width="66" height="44" rx="4" fill="#e25351"/><rect x="-40" y="-32" width="78" height="17" rx="4" fill="#f98077"/><path d="M-1-32v58" stroke="#fad36c" stroke-width="11"/><path d="M-1-32c-24-2-26-24-10-21 8 2 10 13 10 21 0-8 3-19 11-21 15-3 13 19-11 21" fill="none" stroke="#fad36c" stroke-width="6"/>',
    f: [
      "필요할 때 딱 맞는 손길이 오양!|맞잡은 손",
      "몰랐던 좋은 기회가 먼저 찾아오양!|열어둔 알림",
      "베푼 마음이 두 배로 돌아오양!|귤 한 봉지",
      "올해는 푹 쉬어도 마음이 편하양!|포근한 이불",
      "나눌 복이 넘치게 들어오양!|넉넉한 주머니",
    ],
  },
  web: {
    n: "디지털",
    c: "#5c95ee",
    p: '<rect x="-36" y="-40" width="70" height="48" rx="6" fill="#4c2b30"/><rect x="-30" y="-34" width="58" height="36" fill="#aec1f6"/><path d="M-12-17l9 9 16-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46 10h90l-7 12h-76z" fill="#c0c5d7"/>',
    f: [
      "누르는 것마다 한 번에 돼양!|꽉 찬 배터리",
      "잃어버린 줄 알았던 게 돌아오양!|자동 저장",
      "비밀번호가 단번에 떠오르양!|맑은 정신",
      "반가운 소식이 알림으로 오양!|밝은 화면",
      "막히던 일이 새로고침처럼 풀리양!|새로고침 버튼",
    ],
  },
  doc: {
    n: "서류",
    c: "#a985e6",
    p: '<rect x="-30" y="-46" width="58" height="76" rx="5" fill="#98613e"/><rect x="-24" y="-38" width="46" height="62" fill="#fff"/><rect x="-12" y="-52" width="22" height="13" rx="4" fill="#c0c5d7"/><path d="M-16-22h30M-16-9h30M-16 4h18" stroke="#375dc5" stroke-width="4"/>',
    f: [
      "꼬인 일이 털실처럼 술술 풀리양!|붉은 털실",
      "한 번에 끝나는 기쁨이 가득하양!|잘 나오는 볼펜",
      "빠뜨린 것 없이 척척 해내양!|체크리스트",
      "기다리던 답이 좋은 소식으로 오양!|새 봉투",
      "시작한 일마다 잘 마무리돼양!|예쁜 도장",
    ],
  },
};
const GOLD = [
  "바라던 변화가 진짜로 시작돼양!|황금 새싹",
  "올해는 뭘 해도 만사형통이양!|황금 털실",
  "네가 나눈 덕담이 모두 너에게 돌아오양!|황금 종",
];
// 분야별 입력 예시(HINT)와 골라 쓰는 덕담(CHEERS)
const HINT = {
  town: "재활용 버리는 날, 문자로 알려주세요",
  bus: "버스가 어디쯤 왔는지 딱 맞게!",
  safe: "학교 앞길은 더 천천히, 더 환하게",
  care: "나이만 넣으면 받을 혜택이 한눈에!",
  web: "인증은 한 번만, 앱도 하나로!",
  doc: "도장 대신 서명 한 번이면 끝!",
};
const CHEERS = {
  town: [
    "웃음 가득한 동네 되길!",
    "이웃끼리 더 가까워지길!",
    "우리 동네도 그랬으면!",
    "산책길마다 꽃길이길!",
  ],
  bus: ["가는 길마다 초록불이길!", "기다림 없는 한 해 되세요", "늘 편안한 길 되세요", "빈자리가 기다리길!"],
  safe: [
    "늘 안전한 귀갓길 되세요",
    "별일 없이 평안한 한 해!",
    "온 가족 모두 건강하세요",
    "환한 길만 걸으시길!",
  ],
  care: [
    "따뜻한 손길이 닿을 거예요",
    "받을 복 모두 챙기세요!",
    "함께 돌보면 든든해요",
    "마음까지 포근한 한 해!",
  ],
  web: [
    "클릭 한 번에 다 풀리길!",
    "오류 없는 한 해 되세요",
    "저장은 자동, 행복도 자동!",
    "인증도 새해도 한 번에!",
  ],
  doc: ["모든 서류 한 번에 통과!", "꼬인 일이 술술 풀리길!", "빠진 것 없이 척척!", "좋은 답만 돌아오길!"],
};
// 기분 단계: [필요한 덕담 수, 이름, 올라갔을 때 알림, 풀리양 말, 다음 단계 예고]
const LV = [
  [0, "꽁꽁", "", "에취, 덕담이 필요하양…", ""],
  [3, "빼꼼", "머리 위 눈이 녹았어요!", "조금 따뜻해졌양!", "풀리양 머리 위 눈이 녹아요"],
  [6, "포근", "풀리양에게 목도리가 생겼어요!", "목도리다양! 포근하양!", "풀리양에게 목도리가 생겨요"],
  [10, "신남", "풀리양이 신나서 꽃을 달았어요!", "신난다양! 꽃 달았양!", "풀리양이 신나서 꽃을 달아요"],
  [
    15,
    "행복 가득",
    "풀리양이 꽃 화관을 썼어요! 황금 쿠키 이벤트!",
    "세상에서 제일 행복하양!",
    "풀리양이 꽃 화관을 써요",
  ],
];
const SPOTS = [
  [275, 388],
  [663, 262],
  [357, 95],
  [55, 282],
  [458, 294],
  [249, 235],
  [599, 189],
  [141, 224],
  [391, 369],
  [441, 121],
  [229, 320],
  [337, 270],
  [82, 391],
  [423, 209],
  [142, 315],
  [585, 303],
  [511, 223],
  [237, 148],
  [147, 459],
  [657, 350],
];
const FACE =
  '<g fill="#6e423e" stroke="none"><circle cx="-7" cy="0" r="3"/><circle cx="7" cy="0" r="3"/></g><path d="M-4 6q4 4 8 0" fill="none" stroke-width="3"/>';
const ORN = {
  pouch: {
    n: "복주머니",
    s: '<path d="M-13-12C-35 4-33 31 0 31S35 4 13-12Z" fill="var(--c)"/><path d="M-14-12L-22-27L-8-22L0-30L8-22L22-27L14-12Z" fill="var(--c)"/><path d="M-15-12H15" stroke="#fce28b" stroke-width="7"/><path d="M-22 12q3 9 11 12" fill="none" stroke="#fff" stroke-opacity=".6"/><text y="18" text-anchor="middle" font-size="25" font-family="Jua,sans-serif" fill="#fff">복</text>',
  },
  kite: {
    n: "방패연",
    s: '<path d="M-24-30H24V30H-24Z" fill="#fff"/><path d="M-24-30H24V-14H-24ZM-24 30V14L-6 30ZM24 30V14L6 30Z" fill="var(--c)"/><path d="M-24-14L24 30M24-14L-24 30" stroke-width="2.500" opacity=".5"/><circle cy="7" r="10" fill="#fce28b"/>',
  },
  bell: {
    n: "방울",
    s: '<path d="M-3-22C-12-38-28-34-25-23C-23-16-11-17-3-20ZM3-22C12-38 28-34 25-23C23-16 11-17 3-20Z" fill="#ffe08a"/><circle cy="6" r="25" fill="var(--c)"/><path d="M18-11A25 25 0 0 1-12 28A29 29 0 0 0 18-11Z" fill="#40232a" fill-opacity=".13" stroke="none"/><path d="M-24.500 2Q0 11 24.500 2L24.300 10Q0 19-24.300 10Z" fill="#ffe08a" stroke-width="2.800"/><circle cy="19.500" r="4.200" fill="#6e423e" stroke="none"/><path d="M0 20V30" stroke-width="4"/><path d="M-16-3q3-9 11-11" fill="none" stroke="#fff" stroke-opacity=".8"/><circle cy="-21" r="5.500" fill="#fff3c9"/>',
  },
  pom: {
    n: "털방울",
    s:
      '<path d="M0 -25A9 9 0 0 1 15 -20A9 9 0 0 1 24 -8A9 9 0 0 1 24 8A9 9 0 0 1 15 20A9 9 0 0 1 0 25A9 9 0 0 1 -15 20A9 9 0 0 1 -24 8A9 9 0 0 1 -24 -8A9 9 0 0 1 -15 -20A9 9 0 0 1 0 -25Z" fill="var(--c)"/><path d="M-14-12q6-8 14-6M2 14q8 2 13-6" fill="none" stroke="#fff" stroke-opacity=".6"/><g transform="translate(0 -1)">' +
      FACE +
      "</g>",
  },
  star: {
    n: "별",
    s: '<path d="M0-30L9-11L30-8L15 7L19 28L0 18L-19 28L-15 7L-30-8L-9-11Z" fill="var(--c)"/>' + FACE,
  },
  mitt: {
    n: "장갑",
    s: '<path d="M-17 14V-10C-17-34 17-34 17-10V-4C24-14 36-6 28 4L15 16Z" fill="var(--c)"/><rect x="-21" y="13" width="40" height="16" rx="7" fill="#fff"/><path d="M-7-14l4 4 4-4 4 4M-7-4l4 4 4-4 4 4" fill="none" stroke="#fff" stroke-opacity=".75"/>',
  },
};
const G = 'stroke="#6e423e" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"';
const $ = (i) => document.getElementById(i),
  esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
let calm = matchMedia("(prefers-reduced-motion:reduce)").matches || read("puliyang-still", 0) === 1;
document.documentElement.classList.toggle("still", calm);
const pick = (a) => a[(Math.random() * a.length) | 0],
  wait = (ms) => new Promise((r) => setTimeout(r, ms));
const OLD = { wait: "doc", tel: "doc", gift: "care", etc: "town" },
  C = (k) => CATS[k] || CATS[OLD[k]] || CATS.town,
  OR = (k) => ORN[k] || ORN.pouch,
  icon = (n) =>
    `<svg class="ch" viewBox="-40 -40 80 80" style="--c:${C(n.c).c}" aria-hidden="true"><g ${G}>${OR(n.o).s}</g></svg>`;
