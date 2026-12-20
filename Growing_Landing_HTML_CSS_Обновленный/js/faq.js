let initialized = false;
export function initFAQ() {
if (initialized) return; initialized = true;
const faqQuestions = document.querySelectorAll(".faq-question");
const faqItems = document.querySelectorAll(".faq-item");
console.log("Количество вопросов FAQ:", faqQuestions.length);

for (const questionBtn of faqQuestions) {
  console.log(questionBtn.textContent.trim());
}

// 07-10. Логика FAQ-аккордеона
for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isAlreadyOpen = currentItem.classList.contains("active");

    for (const item of faqItems) {
      item.classList.remove("active");
      const btn = item.querySelector(".faq-question");
      const icon = btn.querySelector("span");
      btn.setAttribute("aria-expanded", "false");
      icon.textContent = "＋";
    }

    if (!isAlreadyOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
}


}
