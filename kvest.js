const spots = [
  { el: document.querySelector("#callback-modal .form__link"), hint: "Зазирни туди, де приймають умови договору." },
  { el: document.querySelectorAll(".features__list--item")[0], hint: "Зверни увагу на деталі на початку сторінки." },
  { el: document.querySelectorAll(".work__list--item")[2], hint: "Пошукай серед дизайнерських рішень." },
  { el: document.querySelectorAll(".team__item")[3], hint: "Один із дизайнерів команди щось приховав." },
  { el: document.querySelectorAll(".clients__list li")[3], hint: "Перевір 4-го постійного клієнта." },
  { el: document.querySelector(".footer__address"), hint: "Київська адреса студії внизу сторінки." },
  { el: document.querySelector(".footer__social .footer__title"), hint: "Заклик приєднатися до соцмереж у футері." },
  { el: document.querySelector(".hero__title"), hint: "Навіть у головному заголовку є схованка!" }
];

let found = 0;
let activeSpot = null;
let hintTimer = null;

const popup = document.getElementById("money-popup");
const moneyImg = document.getElementById("money-img");
const countEl = document.getElementById("money-count");
const hintBox = document.getElementById("quest-hint");

function showHint(text) {
  hintBox.textContent = text;
  hintBox.style.display = "block";
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => {
    hintBox.style.display = "none";
  }, 3000);
}

spots.forEach((spot) => {
  if (!spot.el) return;
  spot.done = false;

  spot.el.addEventListener("click", (e) => {
    if (e.target.closest("a") && spot.el.classList.contains("footer__address")) {
      return;
    }

    e.preventDefault();
    if (spot.done) return;

    activeSpot = spot;
    popup.classList.add("open");
  });
});

moneyImg.addEventListener("click", () => {
  if (!activeSpot || activeSpot.done) return;

  activeSpot.done = true;
  found += 1;
  countEl.textContent = `Гроші: ${found} / ${spots.length}`;
  popup.classList.remove("open");

  if (found === spots.length) {
    showHint("Вітаю! Усі 8 схованок знайдено!");
  }
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("open");
  }
});

document.getElementById("hint-btn").addEventListener("click", () => {
  const next = spots.find((s) => !s.done);
  showHint(next ? next.hint : "Усі гроші вже зібрано!");
});