import { selectService } from './form.js';
let services = [];
export function setServices(items) { services = items; renderServices(services); }
function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const iconSpan = document.createElement("span");
  iconSpan.classList.add("service-icon");
  iconSpan.textContent = service.icon;

  const numSpan = document.createElement("span");
  numSpan.classList.add("card-number");
  numSpan.textContent = String(index + 1).padStart(2, "0");

  const hTitle = document.createElement("h3");
  hTitle.textContent = service.title;

  const pDescr = document.createElement("p");
  pDescr.textContent = service.description;

  // Задание 14 (№13): значение услуги совпадает с option.value формы.
  const orderButton = document.createElement("button");
  orderButton.type = "button";
  orderButton.classList.add("button", "button-outline", "service-order");
  orderButton.dataset.service = service.value;
  orderButton.textContent = "Заказать ↗";
  orderButton.setAttribute("aria-label", `Заказать: ${service.title}`);
  orderButton.addEventListener("click", () => selectService(orderButton.dataset.service, service.title));

  article.appendChild(iconSpan);
  article.appendChild(numSpan);
  article.appendChild(hTitle);
  article.appendChild(pDescr);
  article.appendChild(orderButton);

  return article;
}


function renderServices(services) {
  const servicesList = document.querySelector("#services-list");
  servicesList.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    servicesList.appendChild(card);
  }
}
