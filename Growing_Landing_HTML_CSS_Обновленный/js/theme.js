import { getStored, setStored } from "./storage.js";
let initialized = false;
export function initTheme() {
if (initialized) return; initialized = true;
const themeButton = document.querySelector(".theme-toggle");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
}
applyTheme(getStored("theme") === "dark");
themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  setStored("theme", dark ? "dark" : "light");
});


}
