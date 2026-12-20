import { getStored, setStored, removeStored } from './storage.js';
let initialized = false;
let chooseService;
export function selectService(value, title) { chooseService?.(value, title); }
export function initForm() {
 if (initialized) return; initialized = true;
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const messageCount = document.querySelector("#message-count");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Задания 08–10, 12: каждая проверка показывает ошибку и возвращает boolean.
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

function validateName() {
  const name = nameInput.value.trim();
  const valid = name.length >= 2 && name.length <= 50 && nameRe.test(name);
  return showResult(
    nameInput,
    nameError,
    valid
      ? ""
      : "Введите имя от 2 до 50 букв. Между словами допустимы пробел или дефис.",
  );
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(
    emailInput,
    emailError,
    valid ? "" : "Введите корректный email.",
  );
}

function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  return showResult(
    phoneInput,
    phoneError,
    phoneRe.test(phone)
      ? ""
      : "Введите номер Кыргызстана: +996 и ровно 9 цифр.",
  );
}

function validateService() {
  return showResult(
    serviceInput,
    serviceError,
    serviceInput.value !== "" ? "" : "Выберите услугу.",
  );
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  return showResult(
    messageInput,
    messageError,
    length >= 10 && length <= 500
      ? ""
      : "Введите сообщение от 10 до 500 символов.",
  );
}

function validateAgreement() {
  return showResult(
    agreementInput,
    agreementError,
    agreementInput.checked
      ? ""
      : "Подтвердите согласие на локальную обработку тестовых данных.",
  );
}

function updateMessageCount() {
  messageCount.textContent = `${messageInput.value.length} / 500`;
}
messageInput.addEventListener("input", updateMessageCount);
messageInput.value = getStored("draft");
messageInput.addEventListener("input", () => setStored("draft", messageInput.value));
updateMessageCount();

// Задание 11: форматируем национальную часть и сохраняем положение каретки.
function formatNationalPhone(digits) {
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

function setPhoneDigits(digits, digitsBeforeCaret) {
  phoneInput.value = formatNationalPhone(digits);
  let position = digits ? 6 : 0;
  let count = 0;
  while (position < phoneInput.value.length && count < digitsBeforeCaret) {
    if (/\d/.test(phoneInput.value[position])) count += 1;
    position += 1;
  }
  phoneInput.setSelectionRange(position, position);
}

phoneInput.addEventListener("input", () => {
  const raw = phoneInput.value;
  // selectionStart — позиция курсора; ?? использует длину строки только при null/undefined.
  const caret = phoneInput.selectionStart ?? raw.length;
  const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, "").length;
  // \D означает любой НЕцифровой символ: после replace остаются только цифры.
  const digits = raw.replace(/\D/g, "");
  const international = raw.trim().startsWith("+");

  if (international && !digits.startsWith("996")) {
    // +, +9 и +99 могут стать правильным +996: даём допечатать код вручную.
    if ("996".startsWith(digits)) {
      phoneInput.value = `+${digits}`;
      const position = Math.min(digitsBeforeCaret + 1, phoneInput.value.length);
      phoneInput.setSelectionRange(position, position);
      return;
    }

    // Неверный код заменяем на +996, сохраняя цифры самого номера.
    // В записи со скобками/пробелом код — цифры до первого разделителя.
    const explicitCode = raw.trim().match(/^\+(\d{1,3})(?=[\s()-])/);
    // Для слитного полного номера отделяем код от последних девяти цифр.
    const inferredLength = digits.length > 9
      ? Math.min(3, digits.length - 9)
      : Math.min(3, digits.length);
    const countryLength = explicitCode ? explicitCode[1].length
      : digits.startsWith("7") || digits.startsWith("1") ? 1 : inferredLength;
    const nationalDigits = digits.slice(countryLength).slice(0, 9);
    if (nationalDigits) {
      setPhoneDigits(nationalDigits, Math.max(0, digitsBeforeCaret - countryLength));
    } else {
      phoneInput.value = "+996";
      phoneInput.setSelectionRange(4, 4);
    }
    return;
  }

  // При ручном вводе +996 цифр самого номера ещё нет: сохраняем код и курсор.
  // Следующая цифра продолжит номер; полная очистка поля по-прежнему даст пустую строку.
  if (international && digits === "996") {
    phoneInput.value = "+996";
    const position = Math.min(digitsBeforeCaret + 1, phoneInput.value.length);
    phoneInput.setSelectionRange(position, position);
    return;
  }

  // У полного номера с +996 убираем три цифры кода, у национального оставляем все.
  // Затем ограничиваем ввод девятью цифрами. Номер 996123456 без плюса не теряет начало.
  const nationalDigits = (international ? digits.slice(3) : digits).slice(0, 9);
  setPhoneDigits(nationalDigits, Math.max(0, digitsBeforeCaret - (international ? 3 : 0)));
});

// Удаление на скобках/пробеле/дефисе удаляет ближайшую цифру, а не застревает.
phoneInput.addEventListener("beforeinput", (event) => {
  const backward = event.inputType === "deleteContentBackward";
  const forward = event.inputType === "deleteContentForward";
  const caret = phoneInput.selectionStart;
  if (
    !(backward || forward) ||
    !phoneInput.value.startsWith("+996 (") ||
    caret !== phoneInput.selectionEnd
  )
    return;

  const nationalPositions = [];
  for (let index = 6; index < phoneInput.value.length; index += 1) {
    if (/\d/.test(phoneInput.value[index])) nationalPositions.push(index);
  }
  let removeIndex = -1;
  if (backward) {
    nationalPositions.forEach((position, index) => {
      if (position < caret) removeIndex = index;
    });
    if (removeIndex === -1 && caret <= 6) removeIndex = 0;
  } else {
    removeIndex = nationalPositions.findIndex((position) => position >= caret);
  }
  if (removeIndex === -1) return;

  event.preventDefault();
  const digits = phoneInput.value.replace(/\D/g, "").slice(3);
  const remaining =
    digits.slice(0, removeIndex) + digits.slice(removeIndex + 1);
  setPhoneDigits(remaining, removeIndex);
  phoneInput.dispatchEvent(new Event("input", { bubbles: true }));
});

const formFields = [
  { input: nameInput, error: nameError, validate: validateName },
  { input: emailInput, error: emailError, validate: validateEmail },
  { input: phoneInput, error: phoneError, validate: validatePhone },
  { input: serviceInput, error: serviceError, validate: validateService },
  { input: messageInput, error: messageError, validate: validateMessage },
  { input: agreementInput, error: agreementError, validate: validateAgreement },
];

formFields.forEach(({ input, validate }) => {
  input.addEventListener("blur", validate);
  const eventType =
    input === serviceInput || input === agreementInput ? "change" : "input";
  input.addEventListener(eventType, () => {
    formFeedback.textContent = "";
    formFeedback.classList.remove("success");
    if (
      input.classList.contains("invalid") ||
      input.classList.contains("valid")
    )
      validate();
  });
});


// №14 / 12. Это локальная имитация: Promise завершается через две секунды.
// success передаётся явно, поэтому оба сценария легко воспроизвести на защите.
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка обработана локально. Данные на сервер не отправлялись.");
      else reject(new Error("Не удалось обработать заявку. Данные сохранены, попробуйте ещё раз."));
    }, 2000);
  });
}

const formStatus = document.querySelector("#form-status");
const statusText = document.querySelector("#status-text");
const spinner = formStatus.querySelector(".spinner");
const sendButton = document.querySelector("#send-btn");
const sendMode = document.querySelector("#send-mode");
let sending = false;

// №14 / 14. Одно место управляет Loading, Success, Error и блокировкой ввода.
function setState(type, message = "") {
  formStatus.classList.remove("loading", "success", "error");
  if (type) formStatus.classList.add(type);
  formStatus.hidden = !type;
  spinner.hidden = type !== "loading";
  statusText.textContent = message;
  const loading = type === "loading";
  contactForm.setAttribute("aria-busy", String(loading));
  contactForm.querySelectorAll("input, textarea, select, button").forEach(input => { input.disabled = loading; });
  document.querySelectorAll(".service-order").forEach(button => { button.disabled = loading; });
  sendButton.textContent = loading ? "Обрабатываем…" : "Отправить сообщение ↗";
}
function clearValidation() {
  formFields.forEach(({ input, error }) => {
    input.classList.remove("valid", "invalid");
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
  formFeedback.textContent = "";
  formFeedback.classList.remove("success");
}

// №14 / 13. Заменяем старый submit: второго обработчика отправки нет.
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return; // Не допускаем повторную заявку, пока Promise ещё pending.
  const checks = [validateName(), validateEmail(), validatePhone(),
    validateService(), validateMessage(), validateAgreement()];
  if (!checks.every(Boolean)) {
    setState("error", "Проверьте отмеченные поля. Введённые данные сохранены.");
    contactForm.querySelector(".invalid").focus();
    return;
  }
  // Disabled-поля не входят в FormData: сначала собираем данные, потом блокируем форму.
  const data = Object.fromEntries(new FormData(contactForm));
  data.name = data.name.trim();
  data.email = data.email.trim();
  data.phone = data.phone.trim().replace(/[\s()-]/g, "");
  data.message = data.message.trim();
  const success = sendMode.value === "random" ? Math.random() > 0.3 : sendMode.value === "success";
  sending = true;
  formFeedback.textContent = "";
  setState("loading", "Обрабатываем учебную заявку…");
  try {
    const result = await sendForm(success); // await приостанавливает только этот обработчик.
    console.log("Данные учебной формы:", data);
    contactForm.reset();
    clearValidation();
    updateMessageCount();
    removeStored("draft");
    setState("success", `${data.name}, спасибо! ${result}`);
  } catch (error) {
    // Не вызываем reset и не удаляем draft — пользователь сможет повторить попытку.
    setState("error", error.message);
  } finally {
    sending = false;
    sendButton.disabled = false; // Выполняется и при успехе, и при ошибке.
  }
});
// Новое редактирование убирает предыдущий итог, но не прерывает активную обработку.
contactForm.addEventListener("input", () => { if (!sending) setState(""); });
contactForm.addEventListener("change", () => { if (!sending) setState(""); });


chooseService = (value, title) => {
 if (sending) return;
 serviceInput.value = value;
 serviceInput.dispatchEvent(new Event('change', { bubbles: true }));
 validateService();
 messageInput.value = `Здравствуйте, я хочу заказать «${title}».`;
 messageInput.dispatchEvent(new Event('input', { bubbles: true }));
 contactForm.scrollIntoView({ block: 'start' });
 nameInput.focus({ preventScroll: true });
};
}
