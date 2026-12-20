const popup = document.getElementById("money-popup");
const moneyImg = document.getElementById("money-img");
const countEl = document.getElementById("money-count");
const hintBox = document.getElementById("quest-hint");
const hintBtn = document.getElementById("hint-btn");

const spots = [];
let found = 0;
let activeSpot = null;
let hintTimer = null;

function showHint(text) {
  hintBox.textContent = text;
  hintBox.style.display = "block";
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => {
    hintBox.style.display = "none";
  }, 3000);
}

function addSpot(element, hint) {
  if (!element) return;

  const spot = { element, hint, done: false };
  spots.push(spot);

  element.addEventListener("click", (e) => {
    const clickedLinkInAddress =
      element.classList.contains("footer__address") && e.target.closest("a");
    if (clickedLinkInAddress) return;

    e.preventDefault();
    if (spot.done) return;

    activeSpot = spot;
    popup.classList.add("open");
  });
}

function startQuest() {
  if (!popup || !moneyImg || !countEl || !hintBox || !hintBtn) return;

  const isPortfolio = Boolean(document.querySelector(".portfolio"));

  if (isPortfolio) {
    const filters = document.querySelectorAll(".filters button");
    const cards = document.querySelectorAll(".grid .card");

    addSpot(filters[3], "Спробуй натиснути на фільтр «Дизайн».");
    addSpot(cards[0], "Перший проєкт у портфоліо щось ховає.");
    addSpot(cards[3], "Пошукай у маркетинговому проєкті Prime.");
    addSpot(cards[6], "Лімітоване видання теж буває цінним.");
    addSpot(document.querySelector(".footer__address"), "Київська адреса студії внизу сторінки.");
    addSpot(document.querySelector(".footer__social .footer__title"), "Заклик приєднатися до соцмереж у футері.");
  } else {
    addSpot(document.querySelector("#callback-modal .form__link"), "Зазирни туди, де приймають умови договору.");
    addSpot(document.querySelectorAll(".features__list--item")[0], "Зверни увагу на деталі на початку сторінки.");
    addSpot(document.querySelectorAll(".work__list--item")[2], "Пошукай серед дизайнерських рішень.");
    addSpot(document.querySelectorAll(".team__item")[3], "Один із дизайнерів команди щось приховав.");
    addSpot(document.querySelectorAll(".clients__list li")[3], "Перевір 4-го постійного клієнта.");
    addSpot(document.querySelector(".footer__address"), "Київська адреса студії внизу сторінки.");
    addSpot(document.querySelector(".footer__social .footer__title"), "Заклик приєднатися до соцмереж у футері.");
    addSpot(document.querySelector(".hero__title"), "Навіть у головному заголовку є схованка!");
  }

  countEl.textContent = `Гроші: 0 / ${spots.length}`;

  moneyImg.addEventListener("click", () => {
    if (!activeSpot || activeSpot.done) return;

    activeSpot.done = true;
    found += 1;
    countEl.textContent = `Гроші: ${found} / ${spots.length}`;
    popup.classList.remove("open");

    if (found === spots.length) {
      showHint(`Вітаю! Усі ${spots.length} схованок знайдено!`);
    }
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.classList.remove("open");
    }
  });

  hintBtn.addEventListener("click", () => {
    const nextSpot = spots.find((spot) => !spot.done);
    if (nextSpot) {
      showHint(nextSpot.hint);
    } else {
      showHint("Усі гроші вже зібрано!");
    }
  });
}

startQuest();
