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
// №13: value — внутреннее имя услуги. Оно совпадает с option.value в форме.
developer.services = [
  {
    value: "landing",
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    value: "responsive",
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    value: "interactive",
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы на JavaScript.",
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

  // Задание 14 (№13): значение услуги совпадает с option.value формы.
  const orderButton = document.createElement("button");
  orderButton.type = "button";
  orderButton.classList.add("button", "button-outline", "service-order");
  // dataset.service создаёт HTML-атрибут data-service с нужной услугой.
  orderButton.dataset.service = service.value;
  orderButton.textContent = "Заказать ↗";
  orderButton.setAttribute("aria-label", `Заказать: ${service.title}`);
  orderButton.addEventListener("click", () => {
    // Подставляем услугу из нажатой кнопки в выпадающий список формы.
    serviceInput.value = orderButton.dataset.service;
    // Присваивание value само не вызывает change, поэтому создаём событие вручную.
    // bubbles разрешает событию подниматься от select к родительским элементам.
    serviceInput.dispatchEvent(new Event("change", { bubbles: true }));
    validateService();
    // Название берём из той же карточки, чтобы услуга и текст заявки совпадали.
    messageInput.value = `Здравствуйте, я хочу заказать «${service.title}».`;
    // После программного заполнения обновляем счётчик и показанные ошибки сообщения.
    messageInput.dispatchEvent(new Event("input", { bubbles: true }));
    // Прокручиваем к форме и ставим курсор в имя без второй прокрутки от focus.
    contactForm.scrollIntoView({ block: "start" });
    nameInput.focus({ preventScroll: true });
  });

  article.appendChild(iconSpan);
  article.appendChild(numSpan);
  article.appendChild(hTitle);
  article.appendChild(pDescr);
  article.appendChild(orderButton);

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
    value: "app",
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
  });
}

renderServices(developer.services);

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №11 (События и интерактивность)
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

// 07-10. Логика FAQ-аккордеона
for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isAlreadyOpen = currentItem.classList.contains("active");

    for (const item of faqItems) {
      item.classList.remove("active");
      const btn = item.querySelector(".faq-question");
      const icon = btn.querySelector("span");
      btn.setAttribute("aria-expanded", "false");
      icon.textContent = "＋";
    }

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

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №12 (Методы массивов и портфолио)
   ========================================== */

// Задание 01: Массив проектов (12 объектов: 4 landing, 4 shop, 4 app; React не добавлен в landing для проверки Empty State)
const projects = [
  {
    id: 1,
    title: "Creative Studio",
    description:
      "Адаптивный лендинг дизайн-студии с плавной сеткой и акцентами.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2024,
    image: "images/project-01.jpg",
  },
  {
    id: 2,
    title: "Eco Coffee House",
    description: "Промо-страница кофейни с интерактивным меню и расписанием.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-02.jpg",
  },
  {
    id: 3,
    title: "Bishkek Run Club",
    description:
      "Лендинг бегового сообщества с расписанием стартов и маршрутами.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/project-03.jpg",
  },
  {
    id: 4,
    title: "Nova Architecture",
    description: "Минималистичная презентация архитектурного бюро.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: "images/project-04.jpg",
  },
  {
    id: 5,
    title: "Urban Sneakers",
    description:
      "Интернет-магазин кроссовок с фильтрацией размеров и корзиной.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/project-05.jpg",
  },
  {
    id: 6,
    title: "KeyCraft Store",
    description: "Магазин кастомных механических клавиатур и свитчей.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: "images/project-06.jpg",
  },
  {
    id: 7,
    title: "Nomad Gear",
    description: "Каталог туристического снаряжения для горных походов.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/project-07.jpg",
  },
  {
    id: 8,
    title: "BookShelf Market",
    description: "Онлайн-витрина технической литературы с подборками.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2025,
    image: "images/project-08.jpg",
  },
  {
    id: 9,
    title: "TaskFlow Board",
    description: "Канбан-доска для командной разработки и трекинга задач.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: "images/project-09.jpg",
  },
  {
    id: 10,
    title: "Weather Pulse",
    description: "Веб-приложение прогноза погоды по городам с графиками.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-10.jpg",
  },
  {
    id: 11,
    title: "Habit Tracker",
    description: "Трекер ежедневных привычек и статистики прогресса.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-11.jpg",
  },
  {
    id: 12,
    title: "CodeTimer CLI Web",
    description: "Таймер фокус-сессий для программистов с отчётами.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2023,
    image: "images/project-12.jpg",
  },
];

console.log("Всего проектов:", projects.length);

// Задание 04: Названия проектов через map()
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов (map):", projectTitles);

// Задание 05: Поиск проекта по ID через find()
const foundProject = projects.find((project) => project.id === 6);
if (foundProject) {
  console.log("Найден проект с id=6:", foundProject.title);
} else {
  console.log("Проект с id=6 не найден");
}

const missingProject = projects.find((project) => project.id === 999);
console.log("Результат поиска несуществующего id=999:", missingProject);
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log(
    "Проект с id=999 отсутствует (undefined), обращение к свойствам предотвращено.",
  );
}

// Задание 06: Проверка наличия технологии через some() и includes()
const hasReact = projects.some((project) =>
  project.technologies.includes("React"),
);
const hasPython = projects.some((project) =>
  project.technologies.includes("Python"),
);
console.log("Есть ли проекты с React:", hasReact);
console.log("Есть ли проекты с Python:", hasPython);

// Задание 07: Создание DOM-карточки проекта
function createProjectCard(project) {
  const article = document.createElement("article");
  article.classList.add("project-card");

  const img = document.createElement("img");
  img.classList.add("project-image");
  img.src = project.image;
  img.alt = project.title;

  const bodyDiv = document.createElement("div");
  bodyDiv.classList.add("project-body");

  const titleEl = document.createElement("h3");
  titleEl.textContent = project.title;

  const descEl = document.createElement("p");
  descEl.textContent = project.description;

  const tagsDiv = document.createElement("div");
  tagsDiv.classList.add("project-tags");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = tech;
    tagsDiv.appendChild(tag);
  });

  const footerDiv = document.createElement("div");
  footerDiv.classList.add("project-footer");

  const ratingSpan = document.createElement("span");
  ratingSpan.classList.add("project-rating");
  ratingSpan.textContent =
    "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

  const yearSpan = document.createElement("span");
  yearSpan.textContent = `${project.year} г.`;

  footerDiv.appendChild(ratingSpan);
  footerDiv.appendChild(yearSpan);

  bodyDiv.appendChild(titleEl);
  bodyDiv.appendChild(descEl);
  bodyDiv.appendChild(tagsDiv);
  bodyDiv.appendChild(footerDiv);

  article.appendChild(img);
  article.appendChild(bodyDiv);

  return article;
}

// Задание 08: Динамический вывод карточек
const projectsListEl = document.querySelector("#projects-list");

function renderProjects(items, currentLimit = 4) {
  projectsListEl.textContent = "";
  const visibleItems = items.slice(0, currentLimit);

  visibleItems.forEach((project) => {
    const card = createProjectCard(project);
    projectsListEl.appendChild(card);
  });
}

// Задание 09: Фильтрация по категории
function filterProjects(items, selectedCategory = "all") {
  if (selectedCategory === "all") {
    return items;
  }
  return items.filter((project) => project.category === selectedCategory);
}

// Задание 10: Фильтрация по технологии
function filterByTechnology(items, selectedTech = "all") {
  if (selectedTech === "all") {
    return items;
  }
  return items.filter((project) => project.technologies.includes(selectedTech));
}

// Задание 11: Сортировка (поверхностная копия через Spread)
function sortProjects(items, sortMode = "default") {
  const copy = [...items];

  if (sortMode === "title-asc") {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortMode === "title-desc") {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortMode === "rating-desc") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (sortMode === "year-desc") {
    copy.sort((a, b) => b.year - a.year);
  }

  return copy;
}

// Состояние приложения (Задания 13 и 15)
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
// №13: здесь хранится текущий поисковый запрос, отдельно от HTML-поля ввода.
let query = "";

const countEl = document.querySelector("#count");
const emptyStateEl = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");

// Задание 12: Обновление счётчика
function updateCounter(count) {
  const shown = Math.min(count, limit);
  countEl.textContent = `Найдено ${count} из ${projects.length} проектов · показано ${shown}`;
}

// Задание 14: Управление Empty State и кнопкой «Показать ещё»
function updateEmptyState(items) {
  emptyStateEl.classList.toggle("hidden", items.length > 0);
  showMoreButton.classList.toggle("hidden", limit >= items.length);
}

// Задание 15: Единая функция обновления интерфейса
function updateProjects() {
  // №13: каждый следующий шаг получает результат предыдущего.
  // Если снова передать projects вместо bySearch, результат поиска потеряется.
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(bySearch, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  // На экране только первые limit результатов; счётчику нужна полная длина.
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Задание 13: Увеличение лимита
function showMore() {
  limit += 4;
  updateProjects();
}

// Подключение единых обработчиков событий (Задания 09, 10, 11, 13, 15)
categoryButtons.forEach((btn) => {
  btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    category = btn.dataset.category;
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// Начальный рендер при загрузке страницы
updateProjects();

//====================================================
//ЛАБА 13
//====================================================
// Для защиты: поиск — searchProjects; проверки — validateName и остальные validate*;
// маска — formatNationalPhone и обработчики телефона; отправка — submit внизу.
// Интеграция поиска находится выше в updateProjects, заказ услуги — в createServiceCard.

// querySelector находит элементы по id. Здесь сохраняются ссылки на сами элементы.
const clearButton = document.querySelector("#search-clear");
const searchInput = document.querySelector("#project-search");

// Задания 02–05: поиск не изменяет исходный массив проектов.
function searchProjects(items, query = "") {
  // items — данные проектов. query = "" используется, если запрос не передали.
  // Это значение по умолчанию не очищает HTML-поле ввода.
  // Убираем пробелы по краям и приводим запрос к нижнему регистру.
  const normalizedQuery = query.trim().toLowerCase();
  // filter создаёт новый массив: оставляет проекты, для которых проверка дала true.
  // includes ищет часть строки, || допускает совпадение хотя бы в одном поле.
  // some вернёт true, если подходит хотя бы одна технология из массива.
  // Пустая строка входит в любую строку, поэтому пустой запрос вернёт все проекты.
  return items.filter((project) =>
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.description.toLowerCase().includes(normalizedQuery) ||
    project.technologies.some((tech) =>
      tech.toLowerCase().includes(normalizedQuery),
    ),
  );
}

searchInput.addEventListener("input", () => {
  // input срабатывает уже с первого символа, а также при вставке и удалении.
  // Копируем текущее содержимое поля в состояние поиска.
  query = searchInput.value;
  // Новый запрос начинаем показывать с первых четырёх результатов.
  limit = 4;
  updateProjects();
});

clearButton.addEventListener("click", () => {
  // Очищаем и видимое поле, и переменную: они не связаны автоматически.
  searchInput.value = "";
  query = "";
  limit = 4;
  // Изменение value программно не вызывает input. Обновляем карточки вручную.
  // Выбранная категория, технология и сортировка продолжают действовать.
  updateProjects();
  // Возвращаем курсор в поиск, чтобы сразу можно было набрать новый запрос.
  searchInput.focus();
});

// Задания 06–07: один обработчик формы, без перехода на другую страницу.
// Сохраняем ссылки на форму, поля и места под ошибки. Значения читаем через value.
// У checkbox состояние читается через checked: оно равно true или false.
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const messageCount = document.querySelector("#message-count");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

// RegExp — шаблон текста. test(value) проверяет совпадение и возвращает boolean.
// Имя: \p{L} — буква любого алфавита; u включает Unicode; между частями пробел/дефис.
// ^ и $ требуют соответствия всей строки; длину имени проверяем отдельно.
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
// Email: непустые части без пробелов и @, затем @, домен, точка и окончание.
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Телефон: \+ — буквальный плюс, 996 — код страны, \d{9} — ровно девять цифр.
const phoneRe = /^\+996\d{9}$/;

// Задания 08–10, 12: каждая проверка показывает ошибку и возвращает boolean.
function showResult(input, error, message) {
  // Пустое сообщение означает успех. textContent выводит текст без обработки HTML.
  error.textContent = message;
  // Второй аргумент toggle: true добавляет класс, false удаляет его.
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  // Сообщаем вспомогательным программам, например скринридеру, об ошибке поля.
  input.setAttribute("aria-invalid", String(message !== ""));
  // Возвращаем результат проверки, чтобы submit мог объединить результаты всех полей.
  return message === "";
}

function validateName() {
  const name = nameInput.value.trim();
  // Все три условия обязательны: длина от 2 до 50 и подходящий формат имени.
  const valid = name.length >= 2 && name.length <= 50 && nameRe.test(name);
  // Тернарный оператор: при valid передаём пустую строку, иначе текст ошибки.
  return showResult(nameInput, nameError, valid ? "" :
    "Введите имя от 2 до 50 букв. Между словами допустимы пробел или дефис.");
}

function validateEmail() {
  // Проверяем формат адреса после удаления пробелов по краям, не существование почты.
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
  // Маска добавляет оформление. Для проверки убираем все пробелы, скобки и дефисы.
  // Флаг g у replace позволяет удалить все такие символы, а не только первый.
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  return showResult(phoneInput, phoneError, phoneRe.test(phone) ? "" :
    "Введите номер Кыргызстана: +996 и ровно 9 цифр.");
}

function validateService() {
  // У подсказки «Выберите услугу» value пустой; у настоящих услуг он заполнен.
  return showResult(serviceInput, serviceError,
    serviceInput.value !== "" ? "" : "Выберите услугу.");
}

function validateMessage() {
  // Длину проверяем после trim: сообщение из одних пробелов не пройдёт.
  const length = messageInput.value.trim().length;
  return showResult(messageInput, messageError,
    length >= 10 && length <= 500 ? "" : "Введите сообщение от 10 до 500 символов.");
}

function validateAgreement() {
  // value у checkbox не показывает, отмечен ли он. Для этого используем checked.
  return showResult(agreementInput, agreementError,
    agreementInput.checked ? "" : "Подтвердите согласие на локальную обработку тестовых данных.");
}

function updateMessageCount() {
  // Счётчик показывает фактическую длину ввода, включая пробелы, поэтому без trim.
  messageCount.textContent = `${messageInput.value.length} / 500`;
}
messageInput.addEventListener("input", updateMessageCount);
// Первичное обновление счётчика при открытии страницы.
updateMessageCount();

// Задание 11: форматируем национальную часть и сохраняем положение каретки.
function formatNationalPhone(digits) {
  // digits — девять цифр без кода страны. slice берёт часть строки, не изменяя её.
  // Пустые цифры дают пустое поле; скобку и дефис добавляем по мере набора.
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

function setPhoneDigits(digits, digitsBeforeCaret) {
  phoneInput.value = formatNationalPhone(digits);
  // «+996 (» занимает 6 символов: национальные цифры начинаются с индекса 6.
  // Считаем именно цифры перед курсором, чтобы форматирование не уводило его в конец.
  let position = digits ? 6 : 0;
  let count = 0;
  while (position < phoneInput.value.length && count < digitsBeforeCaret) {
    if (/\d/.test(phoneInput.value[position])) count += 1;
    position += 1;
  }
  // Одинаковые начало и конец выделения ставят курсор в одну позицию.
  phoneInput.setSelectionRange(position, position);
}

phoneInput.addEventListener("input", () => {
  const raw = phoneInput.value;
  // selectionStart — позиция курсора; ?? использует длину строки только при null/undefined.
  const caret = phoneInput.selectionStart ?? raw.length;
  const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, "").length;
  // \D означает любой НЕцифровой символ: после replace остаются только цифры.
  const digits = raw.replace(/\D/g, "");
  const international = raw.trim().startsWith("+");

  if (international && !digits.startsWith("996")) {
    // +, +9 и +99 могут стать правильным +996: даём допечатать код вручную.
    if ("996".startsWith(digits)) {
      phoneInput.value = `+${digits}`;
      const position = Math.min(digitsBeforeCaret + 1, phoneInput.value.length);
      phoneInput.setSelectionRange(position, position);
      return;
    }

    // Неверный код заменяем на +996, сохраняя цифры самого номера.
    // В записи со скобками/пробелом код — цифры до первого разделителя.
    const explicitCode = raw.trim().match(/^\+(\d{1,3})(?=[\s()-])/);
    // Для слитного полного номера отделяем код от последних девяти цифр.
    const inferredLength = digits.length > 9
      ? Math.min(3, digits.length - 9)
      : Math.min(3, digits.length);
    const countryLength = explicitCode ? explicitCode[1].length
      : digits.startsWith("7") || digits.startsWith("1") ? 1 : inferredLength;
    const nationalDigits = digits.slice(countryLength).slice(0, 9);
    if (nationalDigits) {
      setPhoneDigits(nationalDigits, Math.max(0, digitsBeforeCaret - countryLength));
    } else {
      phoneInput.value = "+996";
      phoneInput.setSelectionRange(4, 4);
    }
    return;
  }

  // При ручном вводе +996 цифр самого номера ещё нет: сохраняем код и курсор.
  // Следующая цифра продолжит номер; полная очистка поля по-прежнему даст пустую строку.
  if (international && digits === "996") {
    phoneInput.value = "+996";
    const position = Math.min(digitsBeforeCaret + 1, phoneInput.value.length);
    phoneInput.setSelectionRange(position, position);
    return;
  }

  // У полного номера с +996 убираем три цифры кода, у национального оставляем все.
  // Затем ограничиваем ввод девятью цифрами. Номер 996123456 без плюса не теряет начало.
  const nationalDigits = (international ? digits.slice(3) : digits).slice(0, 9);
  setPhoneDigits(nationalDigits, Math.max(0, digitsBeforeCaret - (international ? 3 : 0)));
});

// Удаление на скобках/пробеле/дефисе удаляет ближайшую цифру, а не застревает.
phoneInput.addEventListener("beforeinput", (event) => {
  // beforeinput происходит ДО изменения поля: можем сами обработать Backspace/Delete.
  const backward = event.inputType === "deleteContentBackward";
  const forward = event.inputType === "deleteContentForward";
  const caret = phoneInput.selectionStart;
  // Остальной ввод и удаление выделенного фрагмента оставляем обычному input.
  if (!(backward || forward) || !phoneInput.value.startsWith("+996 (") ||
      caret !== phoneInput.selectionEnd) return;

  const nationalPositions = [];
  // Запоминаем индексы национальных цифр в строке, пропуская оформление маски.
  for (let index = 6; index < phoneInput.value.length; index += 1) {
    if (/\d/.test(phoneInput.value[index])) nationalPositions.push(index);
  }
  // -1 означает, что подходящей цифры для удаления пока не нашли.
  let removeIndex = -1;
  if (backward) {
    nationalPositions.forEach((position, index) => {
      if (position < caret) removeIndex = index;
    });
    if (removeIndex === -1 && caret <= 6) removeIndex = 0;
  } else {
    // Delete удаляет первую цифру справа от курсора; Backspace — последнюю слева.
    removeIndex = nationalPositions.findIndex((position) => position >= caret);
  }
  if (removeIndex === -1) return;

  // Отменяем стандартное удаление, иначе браузер удалит символ ещё раз после нас.
  event.preventDefault();
  const digits = phoneInput.value.replace(/\D/g, "").slice(3);
  // Склеиваем часть до удаляемой цифры и часть после неё.
  const remaining = digits.slice(0, removeIndex) + digits.slice(removeIndex + 1);
  setPhoneDigits(remaining, removeIndex);
  // После ручного изменения запускаем input, чтобы обновились маска и проверка поля.
  phoneInput.dispatchEvent(new Event("input", { bubbles: true }));
});

// Общий список связывает каждое поле с его ошибкой и функцией проверки.
// validate: validateName хранит ссылку на функцию; скобки здесь сразу вызвали бы её.
const formFields = [
  { input: nameInput, error: nameError, validate: validateName },
  { input: emailInput, error: emailError, validate: validateEmail },
  { input: phoneInput, error: phoneError, validate: validatePhone },
  { input: serviceInput, error: serviceError, validate: validateService },
  { input: messageInput, error: messageError, validate: validateMessage },
  { input: agreementInput, error: agreementError, validate: validateAgreement },
];

formFields.forEach(({ input, validate }) => {
  // Деструктуризация достаёт свойства input и validate из очередного объекта списка.
  // При выходе из поля проверяем его; при исправлении уже проверенного — обновляем результат.
  input.addEventListener("blur", validate);
  // Для select и checkbox слушаем change, для текстовых полей — input.
  const eventType = input === serviceInput || input === agreementInput ? "change" : "input";
  input.addEventListener(eventType, () => {
    // Сообщение об отправке устаревает, когда пользователь начинает новую заявку.
    formFeedback.textContent = "";
    formFeedback.classList.remove("success");
    // Нет классов valid/invalid — поле ещё не проверяли: не показываем ошибку сразу при наборе.
    if (input.classList.contains("invalid") || input.classList.contains("valid")) validate();
  });
});

contactForm.addEventListener("submit", (event) => {
  // Отменяем обычную отправку и переход страницы. Выполнение JS продолжается.
  event.preventDefault();

  // Все проверки вызываются отдельно: видны сразу все шесть ошибок.
  // Если вызвать функции прямо внутри цепочки &&, после первого false остальные не вызовутся.
  const nameValid = validateName();
  const emailValid = validateEmail();
  const phoneValid = validatePhone();
  const serviceValid = validateService();
  const messageValid = validateMessage();
  const agreementValid = validateAgreement();
  // && требует успеха всех проверок, ! превращает «всё верно» в «есть ошибка».
  if (!(nameValid && emailValid && phoneValid && serviceValid && messageValid && agreementValid)) {
    formFeedback.classList.remove("success");
    formFeedback.textContent = "Проверьте отмеченные поля. Введённые данные сохранены в форме.";
    contactForm.querySelector(".invalid").focus();
    // return завершает обработчик: данные не собираем и форму при ошибке не очищаем.
    return;
  }

  // FormData собирает текущие поля в пары: ключ из name, значение из содержимого поля.
  // Поля без name и неотмеченный checkbox не включаются в FormData.
  // Object.fromEntries превращает эти пары в обычный объект, например data.email.
  const data = Object.fromEntries(new FormData(contactForm));
  // Приводим успешно проверенные данные к удобному виду для локальной обработки.
  data.name = data.name.trim();
  data.email = data.email.trim();
  data.phone = data.phone.trim().replace(/[\s()-]/g, "");
  data.message = data.message.trim();
  // Учебная обработка: выводим объект в консоль. Сетевой отправки в этой работе нет.
  console.log("Данные учебной формы:", data);
  // reset возвращает полям начальные значения из HTML; у нашей формы они пустые.
  // Ошибки, классы и счётчик reset сам не очищает — убираем их отдельно ниже.
  contactForm.reset();
  formFields.forEach(({ input, error }) => {
    input.classList.remove("valid", "invalid");
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
  updateMessageCount();
  // Подтверждение остаётся видимым после очистки формы. Имя берём из сохранённого data.
  formFeedback.classList.add("success");
  formFeedback.textContent = `${data.name}, спасибо! Заявка обработана локально. Данные на сервер не отправлялись.`;
});
