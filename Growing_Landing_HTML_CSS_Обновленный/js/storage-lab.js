// №14 / 02. clear разрешён только на отдельном тестовом origin, порт 8001.
const output = document.querySelector("#storage-output");
const isolated = location.port === "8001" && ["localhost", "127.0.0.1"].includes(location.hostname);
document.querySelector("#storage-clear").disabled = !isolated;
function inspectStorage() {
  const keys = [];
  for (let index = 0; index < localStorage.length; index++) keys.push(localStorage.key(index));
  output.textContent = `Сохранённое demo: ${localStorage.getItem("lab14-demo")}\nКлючей: ${localStorage.length}\nКлючи: ${keys.join(", ")}`;
}
document.querySelector("#storage-run").addEventListener("click", () => {
  try {
    localStorage.setItem("lab14-demo", "42");
    localStorage.setItem("lab14-temp", "проверка");
    localStorage.removeItem("lab14-temp");
    inspectStorage();
    output.textContent += `\nУдалённый ключ: ${localStorage.getItem("lab14-temp")} (ожидается null)`;
  } catch (error) { output.textContent = "Хранилище недоступно: " + error.message; }
});
document.querySelector("#storage-clear").addEventListener("click", () => {
  if (!isolated) return;
  try { localStorage.clear(); inspectStorage(); }
  catch (error) { output.textContent = error.message; }
});
try { inspectStorage(); } catch (error) { output.textContent = error.message; }
