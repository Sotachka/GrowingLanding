import { getStored, setStored, readJSON } from './storage.js';
import { debounce } from './utils.js';
let initialized = false;
let acceptProjects;
export function setProjects(items) {
 if (!initialized) initProjects();
 acceptProjects(items);
}
export function initProjects() {
 if (initialized) return; initialized = true;
 let projects = [];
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
  bodyDiv.appendChild(createFavoriteButton(project)); // Реализация — в блоке №14 ниже.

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
    saveFilters();
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// Первый вывод проектов выполняется в конце №14, после восстановления настроек.

//====================================================
//ЛАБА 13
//====================================================

const clearButton = document.querySelector("#search-clear");
const searchInput = document.querySelector("#project-search");

// Задания 02–05: поиск не изменяет исходный массив проектов.
function searchProjects(items, query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter(
    (project) =>
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(normalizedQuery),
      ),
  );
}


// №14 / 04. Восстанавливаем только допустимые значения, а не любой текст из Storage.
function saveFilters() {
  setStored("filters", JSON.stringify({ category, technology, sortBy }));
}
const savedFilters = readJSON("filters", {});
if (savedFilters && typeof savedFilters === "object") {
  if ([...categoryButtons].some(btn => btn.dataset.category === savedFilters.category)) category = savedFilters.category;
  if ([...techSelect.options].some(option => option.value === savedFilters.technology)) technology = savedFilters.technology;
  if ([...sortSelect.options].some(option => option.value === savedFilters.sortBy)) sortBy = savedFilters.sortBy;
}
categoryButtons.forEach(btn => {
  const active = btn.dataset.category === category;
  btn.classList.toggle("active", active);
  btn.setAttribute("aria-pressed", String(active));
});
techSelect.value = technology;
sortSelect.value = sortBy;


// №14 / 07–08. Сохраняем ID, а не копии проектов. Неизвестные ID отбрасываем.
const savedFavorites = readJSON("favorites", []);
let favorites = Array.isArray(savedFavorites)
  ? [...new Set(savedFavorites.filter(id => Number.isInteger(id)))] : [];
let onlyFavorites = false;
const favoritesButton = document.querySelector("#favorites-toggle");
const favoritesCount = document.querySelector("#favorites-count");
function toggleFavorite(id) {
  if (favorites.includes(id)) favorites = favorites.filter(item => item !== id);
  else favorites.push(id);
  setStored("favorites", JSON.stringify(favorites));
  updateProjects();
}
function filterFavorites(items) {
  return onlyFavorites ? items.filter(project => favorites.includes(project.id)) : items;
}
favoritesButton.addEventListener("click", () => {
  onlyFavorites = !onlyFavorites;
  favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
  limit = 4;
  updateProjects();
});


function createFavoriteButton(project) {
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-button");
  heart.textContent = favorites.includes(project.id) ? "♥" : "♡";
  heart.dataset.projectId = project.id;
  heart.setAttribute("aria-pressed", String(favorites.includes(project.id)));
  heart.setAttribute("aria-label", `Избранное: ${project.title}`);
  heart.addEventListener("click", () => {
    toggleFavorite(project.id);
    // Рендер заменяет карточки: возвращаем фокус на кнопку, если карточка осталась.
    projectsListEl.querySelector(`[data-project-id="${project.id}"]`)?.focus({ preventScroll: true });
  });
  return heart;
}


function updateProjects() {
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(bySearch, category);
  const byTech = filterByTechnology(byCategory, technology);
  const selected = filterFavorites(byTech);
  const sorted = sortProjects(selected, sortBy);
  favoritesCount.textContent = favorites.length;

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}


const delayedUpdate = debounce(updateProjects, 300);
searchInput.addEventListener("input", () => {
  query = searchInput.value; // State меняется сразу, откладываем только отображение.
  limit = 4;
  delayedUpdate();
});

clearButton.addEventListener("click", () => {
  delayedUpdate.cancel(); // Очистка отменяет ожидающий поиск и работает сразу.
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
  searchInput.focus();
});


acceptProjects = items => {
 projects = items;
 // Не очищаем сохранённые ID до получения настоящего массива из JSON.
 favorites = favorites.filter(id => projects.some(project => project.id === id));
 limit = 4;
 updateProjects();
};
}
