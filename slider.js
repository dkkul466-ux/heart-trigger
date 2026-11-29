// ===== 출시 기념 혜택 슬라이드 (glitch.js 다음에 불러오기) =====
// 화살표, 아래 막대 점, 손가락/마우스로 밀기, 키보드 ← → 로 넘깁니다.
const slider = document.getElementById("benefitSlider");

if (slider) {
  const track = slider.querySelector(".slider-track");
  const slides = slider.querySelectorAll(".slide");
  const dotsWrap = slider.querySelector(".slider-dots");
  const prevBtn = slider.querySelector(".slider-prev");
  const nextBtn = slider.querySelector(".slider-next");
  let current = 0;

  // 슬라이드 수만큼 점 만들기
  const dots = Array.from(slides).map((slide, i) => {
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} / ${slides.length}`);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `${i + 1}번째 혜택 보기`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
    return dot;
  });

  function goTo(index) {
    // 끝에서 다음을 누르면 처음으로, 처음에서 이전을 누르면 끝으로
    current = (index + slides.length) % slides.length;
    slider.querySelector(".slider-count").textContent = `${String(current+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
    track.style.transform = `translateX(-${current * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-current", i === current ? "true" : "false");
    });
    slides.forEach((slide, i) => {
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  // 키보드: 슬라이드 영역에 초점이 있을 때 ← →
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  // 밀어서 넘기기: 50px 이상 밀면 다음/이전
  let startX = null;
  track.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  track.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff > 50) goTo(current - 1);
    if (diff < -50) goTo(current + 1);
    startX = null;
  });
  track.addEventListener("pointercancel", () => { startX = null; });

  goTo(0);
}
