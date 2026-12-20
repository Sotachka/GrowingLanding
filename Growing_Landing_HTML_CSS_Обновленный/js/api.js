// №15 / 03. fetch отклоняется при сетевой ошибке, но HTTP404 проверяем сами.
export async function requestJSON(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  if (response.status === 204) return null; // У No Content нет JSON-тела.
  return response.json();
}
export function loadJSON(file) {
  return requestJSON(`./data/${file}`);
}
