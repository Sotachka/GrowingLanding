/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №7
   Условия и логические операторы в JavaScript
   ========================================== */

const developerName = "Алижан";

/* ==========================================
   ЗАДАНИЕ №1. Система определения уровня разработчика
   ========================================== */
let projectsCount = 5;
let age = 18;
let experience = 8;

let level = "";
if (projectsCount < 0) {
  level = "Ошибка: количество проектов не может быть отрицательным";
} else if (projectsCount === 0) {
  level = "Нет проектов";
} else if (projectsCount <= 2) {
  level = "Новичок";
} else if (projectsCount <= 5) {
  level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
  level = "Продвинутый разработчик";
} else {
  level = "Опытный разработчик";
}

let adultStatus = "";
if (age < 0) {
  adultStatus = "Ошибка: некорректный возраст";
} else if (age >= 18) {
  adultStatus = "Совершеннолетний";
} else {
  adultStatus = "Несовершеннолетний";
}

let juniorStatus = "";
if (projectsCount < 0 || age < 0 || experience < 0) {
  juniorStatus = "Невозможно определить из-за ошибочных данных";
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
  juniorStatus = "Может претендовать на Junior";
} else {
  juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#dev-level").textContent = level;
document.querySelector("#dev-adult-status").textContent = adultStatus;
document.querySelector("#dev-junior-status").textContent = juniorStatus;

/* ==========================================
   ЗАДАНИЕ №2. Проверка доступа и система скидок
   ========================================== */
let userRole = "student"; // "student" | "teacher" | "guest"
let isRegistered = true;
let basePrice = 10000;

let hasAccess = false;
let accessMessage = "";

if (!isRegistered) {
  accessMessage = "Доступ запрещён: пользователь не зарегистрирован.";
} else if (age < 18) {
  accessMessage = "Доступ запрещён: сервис доступен только с 18 лет.";
} else if (userRole === "student" || userRole === "teacher") {
  hasAccess = true;
  accessMessage = "Доступ разрешён.";
} else {
  accessMessage = "Доступ запрещён: недостаточно прав для роли гостя.";
}

let discountPercent = 0;
if (userRole === "student") {
  discountPercent = 30;
} else if (userRole === "teacher") {
  discountPercent = 20;
} else {
  discountPercent = 0;
}

let basePriceText = "";
let discountPercentText = "";
let discountAmountText = "";
let finalPriceText = "";

if (basePrice < 0) {
  basePriceText = "Ошибка: отрицательная цена";
  discountPercentText = "—";
  discountAmountText = "Ошибка расчёта";
  finalPriceText = "Ошибка расчёта";
} else if (!hasAccess) {
  basePriceText = `${basePrice} сом`;
  discountPercentText = `${discountPercent}%`;
  discountAmountText = "Недоступно";
  finalPriceText = "Доступ закрыт";
} else {
  let discountAmount = (basePrice * discountPercent) / 100;
  let finalPrice = basePrice - discountAmount;

  basePriceText = `${basePrice} сом`;
  discountPercentText = `${discountPercent}%`;
  discountAmountText = `${discountAmount} сом`;
  finalPriceText = `${finalPrice} сом`;
}

document.querySelector("#access-message").textContent = accessMessage;
document.querySelector("#base-price-out").textContent = basePriceText;
document.querySelector("#discount-percent-out").textContent =
  discountPercentText;
document.querySelector("#discount-amount-out").textContent = discountAmountText;
document.querySelector("#final-price-out").textContent = finalPriceText;

/* ==========================================
   ЗАДАНИЕ №3. Категории проектов через switch
   ========================================== */
let selectedProjectType = document.querySelector("#projectType").value;

let categoryTitle = "";
let categoryDescription = "";
let categoryExample = "";

switch (selectedProjectType) {
  case "web":
    categoryTitle = "Веб-сайт";
    categoryDescription = "Адаптивные сайты и веб-сервисы для браузера.";
    categoryExample = "Интернет-магазин";
    break;
  case "mobile":
    categoryTitle = "Мобильное приложение";
    categoryDescription = "Приложения для смартфонов на iOS и Android.";
    categoryExample = "Приложение доставки";
    break;
  case "game":
    categoryTitle = "Игра";
    categoryDescription = "Интерактивные игровые проекты и механики.";
    categoryExample = "2D-платтформер";
    break;
  case "design":
    categoryTitle = "UX/UI дизайн";
    categoryDescription = "Проектирование интерфейсов, прототипов и систем.";
    categoryExample = "Макет в Figma";
    break;
  case "other":
    categoryTitle = "Другое";
    categoryDescription = "Экспериментальные и нестандартные разработки.";
    categoryExample = "Собственный проект";
    break;
  default:
    categoryTitle = "Категория не найдена";
    categoryDescription = "Неизвестное значение категории.";
    categoryExample = "—";
    break;
}

document.querySelector("#cat-title").textContent = categoryTitle;
document.querySelector("#cat-description").textContent = categoryDescription;
document.querySelector("#cat-example").textContent = categoryExample;

/* ==========================================
   ЗАДАНИЕ №4. Итоговая карточка разработчика
   ========================================== */
// Условие завершённости: проект считается завершённым, если есть хотя бы 1 проект и опыт от 3 месяцев
let projectCompletionStatus =
  projectsCount > 0 && experience >= 3 ? "Завершён" : "В разработке";

document.querySelector("#sum-name").textContent = developerName;
document.querySelector("#sum-age-info").textContent =
  `Возраст: ${age} лет (${adultStatus})`;
document.querySelector("#sum-project-status").textContent =
  projectCompletionStatus;

document.querySelector("#sum-projects").textContent =
  projectsCount < 0 ? "Ошибка данных" : projectsCount;
document.querySelector("#sum-level").textContent = level;
document.querySelector("#sum-experience").textContent = `${experience} мес.`;
document.querySelector("#sum-junior").textContent = juniorStatus;

document.querySelector("#sum-cat-title").textContent = categoryTitle;
document.querySelector("#sum-cat-desc").textContent = categoryDescription;
document.querySelector("#sum-cat-example").textContent = categoryExample;

document.querySelector("#sum-access").textContent = accessMessage;
document.querySelector("#sum-base-price").textContent = basePriceText;
document.querySelector("#sum-discount").textContent =
  `${discountPercentText} (${discountAmountText})`;
document.querySelector("#sum-final-price").textContent = finalPriceText;
