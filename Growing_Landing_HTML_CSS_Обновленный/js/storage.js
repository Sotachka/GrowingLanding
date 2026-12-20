// Лабораторная №14: Storage хранит строки; ошибки доступа не должны ломать сайт.
export function getStored(key, fallback = "", session = false) {
  try {
    const storage = session ? sessionStorage : localStorage;
    return storage.getItem(key) ?? fallback;
  } catch (error) { return fallback; }
}
export function setStored(key, value, session = false) {
  try {
    const storage = session ? sessionStorage : localStorage;
    storage.setItem(key, value);
  } catch (error) { console.warn("Хранилище недоступно:", key); }
}
export function removeStored(key) {
  try { localStorage.removeItem(key); } catch (error) { /* Сайт работает и без Storage. */ }
}
export function readJSON(key, fallback) {
  try { return JSON.parse(getStored(key, "null")) ?? fallback; }
  catch (error) { return fallback; } // Повреждённый JSON заменяем начальным значением.
}


export function initSessionCounter() {
const savedVisits = Number(getStored("visits", "0", true));
const visits = (Number.isSafeInteger(savedVisits) && savedVisits >= 0 ? savedVisits : 0) + 1;
setStored("visits", String(visits), true);
document.querySelector("#session-visits").textContent = `Загрузок в этой вкладке: ${visits}`;


}
