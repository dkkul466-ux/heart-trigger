// ===== 소식 게시판 =====
// 새 글은 이 목록 "맨 위"에 추가하세요. 위에 있을수록 최신 글로 보입니다.
// cat: "공지" / "이벤트" / "업데이트" 중 하나
// date: "2027.03.11" 형식 (없으면 "" 로 두기)
// period: 이벤트 기간처럼 목록 오른쪽에 보일 글 (없으면 지우기)
// image: 글을 열었을 때 왼쪽 배너에 보일 이미지 (없으면 지우기)
// body: 본문, 한 줄이 한 문단
const posts = [
  {
    cat: "공지",
    title: "G-STAR 2026 참가 안내",
    date: "",
    body: [
      "HEART TRIGGER가 G-STAR 2026에 참가합니다.",
      "부스 위치 및 현장 이벤트: [내용 입력]"
    ]
  },
  {
    cat: "업데이트",
    title: "업데이트 소식 준비 중",
    date: "",
    body: ["[내용 입력]"]
  },
  {
    cat: "이벤트",
    title: "리딤코드 이벤트 안내",
    date: "2027.03.11",
    period: "2027.03.11~03.14",
    image: "images/redeem-v4.jpg",
    body: [
      "리딤코드를 입력하고 게임 내 보상을 받아 가세요!",
      "리딤코드: HRTS2TRG",
      "유효기간: 2027.03.11 ~ 2027.03.14",
      "입력 방법: [내용 입력]"
    ]
  },
  {
    cat: "공지",
    title: "정식 출시 안내 예정",
    date: "",
    body: ["정식 출시 일정은 추후 공지를 통해 안내드리겠습니다."]
  }
];


// ===== 아래부터는 게시판 동작 (고칠 필요 없음) =====
const PER_PAGE = 5;          // 한 페이지에 보일 글 수
const NEW_DAYS = 7;          // 며칠 안의 글에 N 표시

const newsTabs = document.querySelectorAll(".news .tab");
const newsList = document.getElementById("newsList");
const newsPager = document.getElementById("newsPager");
const newsDetail = document.getElementById("newsDetail");
const newsBannerImg = document.querySelector(".news-banner img");
const defaultBanner = { src: newsBannerImg.getAttribute("src"), alt: newsBannerImg.alt };

let currentCat = "전체";
let currentPage = 1;

function isNew(date) {
  if (!date) return false;
  const d = new Date(date.replace(/\./g, "-"));
  return (Date.now() - d) / 86400000 <= NEW_DAYS;
}

function filtered() {
  return currentCat === "전체" ? posts : posts.filter((p) => p.cat === currentCat);
}

function renderList() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  currentPage = Math.min(currentPage, pages);
  const start = (currentPage - 1) * PER_PAGE;

  newsList.innerHTML = "";
  if (list.length === 0) {
    const li = document.createElement("li");
    li.className = "news-empty";
    li.textContent = "등록된 글이 없습니다.";
    newsList.appendChild(li);
  }

  list.slice(start, start + PER_PAGE).forEach((post) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "news-item";

    const cat = document.createElement("span");
    cat.textContent = post.cat;
    const title = document.createElement("strong");
    title.textContent = post.title;
    btn.append(cat, title);

    if (isNew(post.date)) {
      const n = document.createElement("i");
      n.className = "news-new";
      n.textContent = "N";
      btn.appendChild(n);
    }
    if (post.period || post.date) {
      const em = document.createElement("em");
      em.textContent = post.period || post.date;
      btn.appendChild(em);
    }

    btn.addEventListener("click", () => openPost(post));
    li.appendChild(btn);
    newsList.appendChild(li);
  });

  // 페이지 번호
  newsPager.innerHTML = "";
  if (pages > 1) {
    for (let i = 1; i <= pages; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = i;
      b.classList.toggle("is-active", i === currentPage);
      b.setAttribute("aria-label", `${i}페이지`);
      b.addEventListener("click", () => { currentPage = i; renderList(); });
      newsPager.appendChild(b);
    }
  }
}

function openPost(post) {
  newsDetail.querySelector(".news-detail-cat").textContent = post.cat;
  newsDetail.querySelector(".news-detail-title").textContent = post.title;
  newsDetail.querySelector(".news-detail-date").textContent = post.period || post.date || "";

  const body = newsDetail.querySelector(".news-detail-body");
  body.innerHTML = "";
  post.body.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    body.appendChild(p);
  });

  if (post.image) {
    newsBannerImg.src = post.image;
    newsBannerImg.alt = post.title;
  }

  newsList.hidden = true;
  newsPager.hidden = true;
  newsDetail.hidden = false;
  newsDetail.querySelector(".news-back").focus();
}

function closePost() {
  newsDetail.hidden = true;
  newsList.hidden = false;
  newsPager.hidden = false;
  newsBannerImg.src = defaultBanner.src;
  newsBannerImg.alt = defaultBanner.alt;
}

newsDetail.querySelector(".news-back").addEventListener("click", closePost);

newsTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    newsTabs.forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    currentCat = tab.dataset.cat;
    currentPage = 1;
    closePost();
    renderList();
  });
});

renderList();