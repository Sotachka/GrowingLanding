import { requestJSON } from './api.js';
const base = 'https://jsonplaceholder.typicode.com';
let posts = [], users = [], limit = 6, query = '', authorId = 'all';
let loading = false, initialized = false;
const list = document.querySelector('#blog-list');
const status = document.querySelector('#blog-status');
const retry = document.querySelector('#blog-retry');
const more = document.querySelector('#blog-more');
const authorSelect = document.querySelector('#blog-author');

function showState(type, message = '') {
  status.hidden = type === 'success';
  status.dataset.state = type;
  status.textContent = message;
  list.hidden = type !== 'success';
  retry.hidden = type !== 'error';
  retry.disabled = loading;
  more.hidden = type !== 'success';
}
export function filterPosts(items, text, author) {
  return items.filter(post => post.title.toLowerCase().includes(text.trim().toLowerCase()) &&
    (author === 'all' || post.userId === Number(author)));
}

// У каждой карточки собственный флаг и кэш. Ошибка комментариев не скрывает Blog.
function createBlogCard(post) {
  const card = document.createElement('article'); card.className = 'blog-card';
  const title = document.createElement('h3'); title.textContent = post.title;
  const body = document.createElement('p'); body.textContent = post.body;
  const author = users.find(user => user.id === post.userId);
  const name = document.createElement('p'); name.className = 'blog-byline'; name.textContent = `Автор: ${author?.name ?? 'Неизвестный автор'}`;
  const details = document.createElement('button'); details.type = 'button'; details.className = 'button button-outline'; details.textContent = 'Читать подробнее'; details.setAttribute('aria-expanded', 'false');
  const panel = document.createElement('div'); panel.className = 'blog-comments'; panel.id = `comments-${post.id}`; panel.hidden = true;
  details.setAttribute('aria-controls', panel.id);
  const message = document.createElement('p'); message.setAttribute('role', 'status');
  const commentsList = document.createElement('div');
  const again = document.createElement('button'); again.type = 'button'; again.className = 'button button-outline'; again.textContent = 'Повторить комментарии'; again.hidden = true;
  panel.append(message, commentsList, again);
  let commentsLoading = false, loaded = false;
  async function loadComments() {
    if (commentsLoading) return;
    commentsLoading = true; again.disabled = true; again.hidden = true;
    message.textContent = 'Загружаем комментарии…'; commentsList.replaceChildren();
    try {
      const comments = await requestJSON(`${base}/posts/${post.id}/comments`);
      if (!Array.isArray(comments) || !comments.every(c => typeof c.name === 'string' && typeof c.body === 'string')) throw new Error('Некорректные комментарии');
      comments.forEach(comment => {
        const item = document.createElement('article');
        const heading = document.createElement('h4'); heading.textContent = comment.name;
        const text = document.createElement('p'); text.textContent = comment.body;
        item.append(heading, text); commentsList.appendChild(item);
      });
      loaded = true;
      message.textContent = comments.length ? `Комментариев: ${comments.length}` : 'Комментариев пока нет.';
    } catch (error) { message.textContent = `Не удалось загрузить комментарии: ${error.message}`; again.hidden = false; }
    finally { commentsLoading = false; again.disabled = false; }
  }
  details.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    details.setAttribute('aria-expanded', String(!panel.hidden));
    details.textContent = panel.hidden ? 'Читать подробнее' : 'Скрыть комментарии';
    if (!panel.hidden && !loaded) loadComments();
  });
  again.addEventListener('click', loadComments);
  card.append(title, body, name, details, panel);
  return card;
}
function renderBlog() {
  const filtered = filterPosts(posts, query, authorId);
  list.replaceChildren();
  filtered.slice(0, limit).forEach(post => list.appendChild(createBlogCard(post)));
  showState(filtered.length ? 'success' : 'empty', 'По выбранным условиям публикаций нет.');
  more.hidden = limit >= filtered.length;
  document.querySelector('#blog-count').textContent = `Найдено ${filtered.length} из ${posts.length} · показано ${Math.min(limit, filtered.length)}`;
}
export function initBlog() {
  if (initialized) return; initialized = true;
  document.querySelector('#blog-search').addEventListener('input', event => { query = event.target.value; limit = 6; if (!loading) renderBlog(); });
  authorSelect.addEventListener('change', () => { authorId = authorSelect.value; limit = 6; if (!loading) renderBlog(); });
  more.addEventListener('click', () => { limit += 6; renderBlog(); });
  retry.addEventListener('click', loadBlog);
}
export async function loadBlog() {
  initBlog();
  if (loading) return;
  loading = true; showState('loading', 'Загружаем публикации и авторов…');
  document.querySelector('#blog-count').textContent = '';
  try {
    const [newPosts, newUsers] = await Promise.all([requestJSON(`${base}/posts`), requestJSON(`${base}/users`)]);
    if (!Array.isArray(newPosts) || !Array.isArray(newUsers) || !newPosts.every(p => Number.isInteger(p.id) && Number.isInteger(p.userId) && typeof p.title === 'string' && typeof p.body === 'string') || !newUsers.every(u => Number.isInteger(u.id) && typeof u.name === 'string')) throw new Error('Некорректные данные Blog');
    posts = newPosts; users = newUsers; limit = 6;
    authorSelect.replaceChildren(new Option('Все авторы', 'all'));
    users.forEach(user => { const option = document.createElement('option'); option.value = user.id; option.textContent = user.name; authorSelect.appendChild(option); });
    if (!users.some(user => String(user.id) === authorId)) authorId = 'all';
    authorSelect.value = authorId;
    renderBlog();
  } catch (error) { showState('error', `Не удалось загрузить Blog: ${error.message}. Можно повторить запрос.`); }
  finally { loading = false; retry.disabled = false; }
}
