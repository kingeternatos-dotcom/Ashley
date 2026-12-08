const pages = Array.from(document.querySelectorAll(".page"));
const dots = Array.from(document.querySelectorAll(".chapter-dot"));
const cursorLight = document.querySelector(".cursor-light");
let currentPage = 0;

window.addEventListener("pointermove", (event) => {
  cursorLight.style.left = `${event.clientX}px`;
  cursorLight.style.top = `${event.clientY}px`;
});

function showPage(index) {
  if (index < 0 || index >= pages.length) return;

  pages[currentPage].classList.remove("active");
  dots[currentPage].classList.remove("active");

  currentPage = index;
  pages[currentPage].classList.add("active");
  dots[currentPage].classList.add("active");

  if (currentPage === 3) createPetals();
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => showPage(Number(dot.dataset.page)));
});

document.querySelectorAll(".next-page").forEach((button) => {
  button.addEventListener("click", () => showPage(currentPage + 1));
});

window.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) < 35) return;
  if (event.deltaY > 0) showPage(currentPage + 1);
  else showPage(currentPage - 1);
}, { passive: true });

let touchStartY = 0;
window.addEventListener("touchstart", (event) => {
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", (event) => {
  const distance = touchStartY - event.changedTouches[0].clientY;
  if (Math.abs(distance) < 60) return;
  if (distance > 0) showPage(currentPage + 1);
  else showPage(currentPage - 1);
}, { passive: true });

document.querySelectorAll(".promise-list button").forEach((button) => {
  button.addEventListener("click", () => {
    const reveal = document.querySelector(".promise-reveal");
    reveal.textContent = `Je veux te promettre de ${button.dataset.promise}.`;
  });
});

const loveButton = document.querySelector("#loveButton");
const loveCount = document.querySelector("#loveCount");
let count = 0;

loveButton.addEventListener("click", (event) => {
  count += 1;
  loveCount.textContent = count;
  loveButton.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.14)" },
      { transform: "scale(1)" }
    ],
    { duration: 320 }
  );

  for (let i = 0; i < 8; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-burst";
    heart.textContent = i % 3 === 0 ? "✦" : "♥";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.setProperty("--tx", `${(Math.random() - 0.5) * 220}px`);
    heart.style.setProperty("--ty", `${-70 - Math.random() * 180}px`);
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
});

const loveDialog = document.querySelector("#loveDialog");
document.querySelector("#openHeart").addEventListener("click", () => {
  if (typeof loveDialog.showModal === "function") loveDialog.showModal();
  else loveDialog.setAttribute("open", "");
  createConfetti();
});

document.querySelector(".dialog-close").addEventListener("click", () => loveDialog.close());
loveDialog.addEventListener("click", (event) => {
  if (event.target === loveDialog) loveDialog.close();
});

function createPetals() {
  const field = document.querySelector(".petal-field");
  if (field.children.length) return;

  for (let i = 0; i < 22; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--x", `${Math.random() * 10}px`);
    petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
    petal.style.animationDelay = `${Math.random() * 7}s`;
    petal.style.animationDuration = `${5 + Math.random() * 5}s`;
    field.appendChild(petal);
  }
}

function createConfetti() {
  const colors = ["#b85c66", "#dfaa99", "#98434d", "#f1cbbd", "#fffaf5"];

  for (let i = 0; i < 50; i += 1) {
    const piece = document.createElement("span");
    piece.className = "heart-burst";
    piece.textContent = i % 4 === 0 ? "✦" : "♥";
    piece.style.left = `${40 + Math.random() * 20}%`;
    piece.style.top = `${35 + Math.random() * 15}%`;
    piece.style.color = colors[i % colors.length];
    piece.style.setProperty("--tx", `${(Math.random() - 0.5) * 600}px`);
    piece.style.setProperty("--ty", `${180 + Math.random() * 420}px`);
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
