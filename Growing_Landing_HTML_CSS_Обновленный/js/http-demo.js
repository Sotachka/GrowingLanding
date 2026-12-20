import { requestJSON } from './api.js';
// №15 / 08. Запускается только по кнопке на отдельной странице, не вместе с сайтом.
const base = 'https://jsonplaceholder.typicode.com/posts';
const button = document.querySelector('#run-demo');
const output = document.querySelector('#demo-output');
button.addEventListener('click', async () => {
  if (button.disabled) return;
  button.disabled = true; output.textContent = 'Проверяем HTTP-методы…\n';
  const headers = { 'Content-Type': 'application/json' };
  const data = { title: 'Growing Landing — учебная запись', body: 'Тестовые данные', userId: 1 };
  try {
    for (const method of ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']) {
      const url = method === 'POST' ? base : `${base}/1`;
      const options = method === 'GET' ? undefined : { method, headers };
      if (['POST', 'PUT', 'PATCH'].includes(method)) options.body = JSON.stringify(method === 'PATCH' ? { title: 'Новое учебное название' } : data);
      const result = await requestJSON(url, options);
      console.log(method, result);
      output.textContent += `${method}: ${JSON.stringify(result)}\n\n`;
    }
    output.textContent += 'Проверка завершена. Изменения JSONPlaceholder имитируются и не сохраняются. Статусы ответов видны в Network.';
  } catch (error) { output.textContent += `Ошибка: ${error.message}. Можно запустить проверку повторно.`; }
  finally { button.disabled = false; }
});
