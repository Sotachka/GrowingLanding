/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №8 (Базовый объект)
   ========================================== */

const developer = {
  name: "Алижан",
  position: "C++ разработчик",
  age: 18,
  projectCount: 5,
  monthsLearning: 1,
  isAvailable: false,
  contacts: {
    email: "tualkhsot@gmail.com",
    phone: "+996776362008",
    city: "Bishkek",
  },
};

// Задания 2-5: Вывод в консоль
console.log(developer.name);
console.log(developer.position);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

let targetKey = "name";
console.log(developer[targetKey]);

// Задание 6-7: Мутация данных
console.log(developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;
console.log(
  `${developer.position}\n${developer.projectCount}\n${developer.monthsLearning}`,
);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@Sotachka36";
console.log(`${developer.status}\n${developer.contacts["telegram"]}`);

// Задание 8-10: Проверки ключей и удаление
console.log(targetKey in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === developer.contacts.telegram);

developer.tempNote = undefined;
console.log("tempNote" in developer);
delete developer.tempNote;
console.log("tempNote" in developer);

// Задания 11-15: Внедрение базовых данных в DOM
document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-email").textContent =
  `Почта: ${developer.contacts.email}`;
document.querySelector("#developer-city").textContent =
  `Город: ${developer.contacts.city}`;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent =
  developer.monthsLearning;

const devAvailability = document.querySelector("#developer-availability");
if (developer.isAvailable) {
  devAvailability.textContent = `Готов к новым проектам!`;
} else {
  devAvailability.textContent = `Не готов к новым проектам.`;
}

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №9 (Массивы и генерация)
   ========================================== */

// Задания 1-5: Создание массива и индексы
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

let temp = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(temp);
console.log(developer.skills[2]);

// Задание 5: Вывод длины массива
const countElement = document.querySelector("#skill-count");
countElement.textContent = developer.skills.length;

// Задание 6: push()
developer.skills.push("React");
console.log(developer.skills.length);

// Задание 7: pop()
let removedElements = developer.skills.pop();
console.log(`Удален ${removedElements}`);
countElement.textContent = developer.skills.length;

// Задание 8-9: Циклы (for, while, for...of)
for (let i = 0; i < developer.skills.length; i++) {
  console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

let j = 0;
while (j < developer.skills.length) {
  console.log(developer.skills[j]);
  j++;
}

for (const skill of developer.skills) {
  console.log(skill);
}

// Массив объектов услуг для Лабораторной №10
developer.services = [
  {
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
  },
];

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №10 (Функции в JS)
   ========================================== */

// Задание 01: Function Declaration: sayHello()
function SayHello() {
  console.log("Привет, Growing Landing!");
}
SayHello();
SayHello();

// Задание 02: Параметр и аргумент: greet(name)
function greet(name) {
  console.log(`Привет, ${name}`);
}
greet("Айзирек");
greet("Нуриддин");

// Задание 03: Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); // 1500

// Задание 04: Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// Задание 05: console.log() против return
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log("a:", a); // undefined
console.log("b:", b); // 10

// Задание 06: Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name;
  return info;
}
console.log(getDeveloperInfo());

// Задание 07: Function Expression: getProjectCount
const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

// Задание 08: Arrow Function: getExperience
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// Задание 09: Сравнение трёх способов
function first() {
  return "JavaScript";
}
const second = function () {
  return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

// Задание 10: showSkills(skills): массив как аргумент
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

// Задание 11: createSkillTag(skill): один HTML-элемент
function CreateSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

// Задание 12: renderSkills(skills): вывод навыков с replaceChildren()
function RenderSkills(skills) {
  const skillsList = document.querySelector("#skills-list");
  skillsList.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    skillsList.appendChild(CreateSkillTag(skills[i]));
  }
}
RenderSkills(developer.skills);

// Задание 13: createServiceCard(service, index)
function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const iconSpan = document.createElement("span");
  iconSpan.classList.add("service-icon");
  iconSpan.textContent = service.icon;

  const numSpan = document.createElement("span");
  numSpan.classList.add("card-number");
  numSpan.textContent = String(index + 1).padStart(2, "0");

  const hTitle = document.createElement("h3");
  hTitle.textContent = service.title;

  const pDescr = document.createElement("p");
  pDescr.textContent = service.description;

  const arrowSpan = document.createElement("span");
  arrowSpan.classList.add("card-arrow");
  arrowSpan.textContent = "↗";

  article.appendChild(iconSpan);
  article.appendChild(numSpan);
  article.appendChild(hTitle);
  article.appendChild(pDescr);
  article.appendChild(arrowSpan);

  return article;
}

// Задание 14: renderServices(services): список карточек с replaceChildren()
function renderServices(services) {
  const servicesList = document.querySelector("#services-list");
  servicesList.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    servicesList.appendChild(card);
  }
}

// Задание 15: Добавление четвёртой услуги и проверка рендеринга
if (developer.services.length === 3) {
  developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
  });
}

renderServices(developer.services);

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №11 События и интерактивность в JavaScript
   ========================================== */

// 02. Находим кнопку темы
const themeButton = document.querySelector(".theme-toggle");
console.log(themeButton);

// 03. Реакция на click
themeButton.addEventListener("click", (event) => {
  console.log(event.type, event.target);
});

// 04. Переключаем тему
const body = document.querySelector("body");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // 05. Иконка и aria-атрибуты
  if (body.classList.contains("dark") === false) {
    themeButton.textContent = "☾";
    themeButton.setAttribute("aria-pressed", "false");
    themeButton.setAttribute("aria-label", "Включить темную тему.");
  } else if (body.classList.contains("dark") === true) {
    themeButton.textContent = "☀";
    themeButton.setAttribute("aria-pressed", "true");
    themeButton.setAttribute("aria-label", "Отключить темную тему.");
  }
});

// 06. Исследуем FAQ
const faqQuestions = document.querySelectorAll(".faq-question");
const faqItems = document.querySelectorAll(".faq-item");
console.log("Количество вопросов FAQ:", faqQuestions.length);

for (const questionBtn of faqQuestions) {
  console.log(questionBtn.textContent.trim());
}

// 07-10. Логика FAQ-аккордеона (открытие/закрытие, один активный пункт, значки + / − и aria-expanded)
for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isAlreadyOpen = currentItem.classList.contains("active");

    // 09. Закрываем все пункты перед переключением
    for (const item of faqItems) {
      item.classList.remove("active");
      const btn = item.querySelector(".faq-question");
      const icon = btn.querySelector("span");
      btn.setAttribute("aria-expanded", "false");
      icon.textContent = "＋";
    }

    // 08 и 10. Если текущий пункт был закрыт — открываем его и обновляем знак и aria-expanded
    if (!isAlreadyOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
}

// 11. Массив отзывов
const reviews = [
  {
    text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
    author: "Алина М.",
    role: "Учебный отзыв (вымышленный)",
    initials: "АМ",
    rating: 5,
  },
  {
    text: "«Чистая структура кода, удобная навигация и приятная тёмная тема без лишних перегрузок.»",
    author: "Тимур К.",
    role: "Учебный отзыв (вымышленный)",
    initials: "ТК",
    rating: 5,
  },
  {
    text: "«Хорошая работа с DOM и событиями: аккордеон и переключатели реагируют мгновенно.»",
    author: "Данияр С.",
    role: "Учебный отзыв (вымышленный)",
    initials: "ДС",
    rating: 4,
  },
];

let currentIndex = 0;
console.log(reviews[currentIndex]);

// 12. Функция renderSlide()
const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;
  reviewRoleEl.textContent = review.role;
  reviewAvatarEl.textContent = review.initials;
  reviewStarsEl.textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  const currentNumber = String(currentIndex + 1).padStart(2, "0");
  const totalNumber = String(reviews.length).padStart(2, "0");
  reviewCounterEl.textContent = `${currentNumber} / ${totalNumber}`;
}

// 13. Функция nextSlide()
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// 14. Функция prevSlide()
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// 15. Подключение кнопок слайдера и первичный рендер
const prevReviewButton = document.querySelector("#prev-review");
const nextReviewButton = document.querySelector("#next-review");

prevReviewButton.addEventListener("click", prevSlide);
nextReviewButton.addEventListener("click", nextSlide);

renderSlide();

console.log(document.querySelector("bebebe"));
console.log(document.querySelectorAll("bebe"));
querySelectorAll("");
