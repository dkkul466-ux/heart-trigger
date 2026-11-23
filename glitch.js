// ===== 노이즈 글리치 연출 (script.js 다음에 불러오기) =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. 글리치를 넣을 제목들: 클래스 이름을 여기에 추가/삭제하면 됩니다
const glitchTargets = document.querySelectorAll(".title, .char-name, .launch-date");

glitchTargets.forEach((el) => {
  el.classList.add("glitch");
  el.dataset.text = el.textContent.trim();
});

// 2. 글리치 한 번 재생
function playGlitch(el) {
  if (reduceMotion) return;
  el.classList.remove("is-glitching");
  void el.offsetWidth;
  el.classList.add("is-glitching");
}

// 3. 제목이 화면에 처음 들어올 때 한 번만 재생
const glitchObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      playGlitch(entry.target);
      glitchObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

glitchTargets.forEach((el) => glitchObserver.observe(el));

// 4. 캐릭터 이름이 바뀔 때마다 재생
const glitchCharName = document.querySelector(".char-name");

new MutationObserver(() => {
  glitchCharName.dataset.text = glitchCharName.textContent.trim();
  playGlitch(glitchCharName);
}).observe(glitchCharName, { childList: true });
