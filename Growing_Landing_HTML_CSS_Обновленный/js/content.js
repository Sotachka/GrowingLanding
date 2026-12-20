import { loadJSON } from './api.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews } from './reviews.js';

let loading = false;
let initialized = false;
const sections = ['projects', 'services', 'reviews'];

function showState(section, type, message = '') {
  const status = document.querySelector(`#${section}-status`);
  status.textContent = message;
  status.hidden = type === 'success';
  status.dataset.state = type;
  document.querySelector(`#${section}-content`).hidden = type !== 'success';
  const retry = document.querySelector(`#${section}-retry`);
  retry.hidden = type !== 'error';
  retry.disabled = loading;
  document.querySelector(`#${section}-content`).setAttribute('aria-busy', String(type === 'loading'));
}

// №15 / 04. Запросы выполняются параллельно, порядок результатов сохраняется.
export function loadContent() {
  return Promise.all([loadJSON('projects.json'), loadJSON('services.json'), loadJSON('reviews.json')]);
}

function validateContent([projects, services, reviews]) {
  if (![projects, services, reviews].every(Array.isArray)) throw new Error('В JSON ожидаются массивы');
  if (!projects.every(p => Number.isInteger(p.id) && typeof p.title === 'string' && typeof p.description === 'string' && Array.isArray(p.technologies) && typeof p.image === 'string' && typeof p.category === 'string' && Number.isInteger(p.rating) && p.rating >= 0 && p.rating <= 5 && Number.isInteger(p.year))) throw new Error('Некорректные данные проектов');
  if (new Set(projects.map(p => p.id)).size !== projects.length) throw new Error('ID проектов должны быть уникальными');
  if (!services.every(s => typeof s.value === 'string' && typeof s.icon === 'string' && typeof s.title === 'string' && typeof s.description === 'string')) throw new Error('Некорректные данные услуг');
  if (!reviews.every(r => typeof r.text === 'string' && typeof r.author === 'string' && typeof r.role === 'string' && typeof r.initials === 'string' && Number.isInteger(r.rating) && r.rating >= 0 && r.rating <= 5)) throw new Error('Некорректные данные отзывов');
  return [projects, services, reviews];
}

// №15 / 07. Один флаг и один обработчик каждой Retry: повтор не дублирует запросы.
export async function reload() {
  if (loading) return;
  loading = true;
  setReviews([]); // Прежний интервал не работает во время загрузки/ошибки.
  sections.forEach(section => showState(section, 'loading', 'Загружаем данные…'));
  try {
    const [projects, services, reviews] = validateContent(await loadContent());
    setProjects(projects);
    setServices(services);
    setReviews(reviews);
    [projects, services, reviews].forEach((items, index) => showState(sections[index], items.length ? 'success' : 'empty', 'В этом разделе пока нет записей.'));
  } catch (error) {
    sections.forEach(section => showState(section, 'error', `Не удалось загрузить раздел: ${error.message}. Попробуйте ещё раз.`));
  } finally {
    loading = false;
    sections.forEach(section => { document.querySelector(`#${section}-retry`).disabled = false; });
  }
}
export function initContent() {
  if (initialized) return;
  initialized = true;
  sections.forEach(section => document.querySelector(`#${section}-retry`).addEventListener('click', reload));
}
