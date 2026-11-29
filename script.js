// ===== 캐릭터 정보: 이름, 소개, 전신 이미지, SD 이미지, 테마 색 =====
const characters = [
  {
    name: "서이현",
    role: "체육 선생님",
    desc: "무뚝뚝한 인상 뒤에 학생들을 향한 세심한 배려를 숨긴 체육 선생님. 거합도를 즐기며, 위기의 순간에는 누구보다 먼저 학생들을 지키기 위해 움직인다. 노이즈의 습격으로 한쪽 눈에 상처를 입었지만, 그 책임감은 여전하다.",
    img: "images/standing-seo.png",
    sd: "images/sd-seo.png",
    color: "#6f87a8",
    // INFO: 공명 능력 및 일부 항목은 팀 확인 전 임시 설정입니다.
    info: [["전투 스타일", "거합도"], ["공명 능력", "신체 강화"], ["좋아하는 것", "운동, 스포츠 음료"]]
  },
  {
    name: "류호연",
    role: "태권소녀",
    desc: "명랑한 미소와 능글맞은 태도가 매력적인 태권소녀. 어린 시절 노이즈 구역에서 독기에 노출된 후유증으로 타인의 시선을 의식한다. 주인공과의 만남을 통해 조금씩 있는 그대로의 자신을 받아들여 간다.",
    img: "images/standing-ryu.png",
    sd: "images/sd-ryu.png",
    color: "#ff5a2a",
    info: [["전투 스타일", "태권도"], ["공명 능력", "감각 증폭"], ["좋아하는 것", "스마트폰, 여우 인형"]]
  },
  {
    name: "정유나",
    role: "4차원 선배",
    desc: "자칭 ‘Dark Flame Adapter’. 독특한 언행과 당당한 태도로 존재감을 드러내는 4차원 선배. 그러나 그 자신감 뒤에는 평범해진 자신에 대한 열등감이 숨어 있다. 주인공은 그 화려한 겉모습 너머의 상처를 알아본다.",
    img: "images/standing-jung.png",
    sd: "images/sd-jung.png",
    color: "#9b4dff",
    info: [["전투 스타일", "이능력 전투"], ["공명 능력", "흑염 조작"], ["좋아하는 것", "오컬트, 비밀 노트"]]
  }
];


// ===== 상단 메뉴: 휴대폰에서 메뉴 버튼으로 열고 닫기 =====
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}

navToggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// 메뉴 항목을 누르거나 Esc를 누르면 닫기
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});


// ===== 캐릭터 소개: 버튼을 누르면 이름, 소개, 그림, 색이 바뀜 =====
const charButtons = document.querySelectorAll(".char-btn");
const charSection = document.querySelector(".characters");
const charImg = document.querySelector(".char-img");
const charName = document.querySelector(".char-name");
const charDesc = document.querySelector(".char-desc");
const charNumber = document.getElementById("charNumber");
const sdDecoration = document.querySelector(".char-decoration");
const charRole = document.getElementById("charRole");
const charStats = document.getElementById("charStats");

function showCharacter(index) {
  const c = characters[index];
  if (!c) return;

  charButtons.forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.char) === index);
  });

  charName.textContent = c.name;
  charDesc.textContent = c.desc;
  charRole.textContent = c.role;
  charStats.innerHTML = c.info
    .map(([label, value]) => `<div class="char-stat"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");
  charNumber.textContent = "CHARACTER " + String(index + 1).padStart(2, "0");

  charImg.src = c.img;
  charImg.alt = c.name;
  sdDecoration.src = c.sd;

  charSection.style.setProperty("--char-color", c.color);

  // 전환 애니메이션 다시 재생
  charImg.classList.remove("is-switching");
  void charImg.offsetWidth;
  charImg.classList.add("is-switching");

  // SD 아이콘도 바뀔 때 톡 튀어나오는 연출
  sdDecoration.classList.remove("is-switching");
  void sdDecoration.offsetWidth;
  sdDecoration.classList.add("is-switching");
}

charButtons.forEach((btn) => {
  btn.addEventListener("click", () => showCharacter(Number(btn.dataset.char)));
});

showCharacter(0); // 처음에는 서이현


// ===== 소식 탭: 누른 탭에 표시만 바뀜 (목록 바꾸기는 직접 추가해 보세요) =====
const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
  });
});


// ===== 스크롤 위치에 따라 상단 메뉴와 오른쪽 점 표시 =====
const navLinks = document.querySelectorAll(".dots-nav a, .nav-menu a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px", threshold: 0 }); // 화면 가운데에 걸친 섹션을 표시

document.querySelectorAll("section").forEach((s) => observer.observe(s));


// ===== 사전예약 신청 =====
// ※ 지금은 화면에 메시지만 보여 줍니다. 실제 접수는 서버 연결이 필요합니다.
const form = document.getElementById("preregForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!document.getElementById("agree").checked) {
    formMsg.textContent = "개인정보 수집에 동의해 주세요.";
    return;
  }

  formMsg.textContent = "시연용 화면입니다. 실제 사전예약은 접수되지 않습니다.";
  form.reset();
});


// ===== 사전예약 달성률 =====
const currentReservations = 0;      // 테스트용 숫자 (실제 예약자 수 아님)
const targetReservations = 50000;

const progress = Math.min(100, (currentReservations / targetReservations) * 100);

document.getElementById("milestoneFill").style.width = progress + "%";
document.getElementById("milestoneCount").textContent =
  `현재 ${currentReservations.toLocaleString()}명 / 목표 ${targetReservations.toLocaleString()}명`;