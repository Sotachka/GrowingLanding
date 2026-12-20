// №15 / 11–12. Единственная точка входа; модули не импортируют main обратно.
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initForm } from './form.js';
import { initProfile } from './profile.js';
import { initSessionCounter } from './storage.js';
import { initProjects } from './projects.js';
import { initReviews } from './reviews.js';
import { initContent, reload } from './content.js';
import { loadBlog } from './blog.js';

async function init() {
  initTheme(); initFAQ(); initForm(); initProfile(); initSessionCounter();
  initProjects(); initReviews(); initContent();
  // Ошибка внешнего API не блокирует локальные проекты, услуги и отзывы.
  await Promise.allSettled([reload(), loadBlog()]);
}
init().catch(error => {
  const status = document.querySelector('#app-status');
  status.hidden = false;
  status.textContent = `Не удалось запустить сайт: ${error.message}. Обновите страницу.`;
});
