let initialized = false;
let acceptReviews;
export function setReviews(items) { if (!initialized) initReviews(); acceptReviews(items); }
export function initReviews() {
 if (initialized) return; initialized = true;
 let reviews = [];
let currentIndex = 0;


// 12. Функция renderSlide()
const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
  if (!reviews.length) return;
  const review = reviews[currentIndex];

  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;
  reviewRoleEl.textContent = review.role;
  reviewAvatarEl.textContent = review.initials;
  reviewStarsEl.textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  const currentNumber = String(currentIndex + 1).padStart(2, "0");
  const totalNumber = String(reviews.length).padStart(2, "0");
  reviewCounterEl.textContent = `${currentNumber} / ${totalNumber}`;
}

// 13. Функция nextSlide()
function nextSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// 14. Функция prevSlide()
function prevSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// 15. Подключение кнопок слайдера и первичный рендер
const prevReviewButton = document.querySelector("#prev-review");
const nextReviewButton = document.querySelector("#next-review");

prevReviewButton.addEventListener("click", prevSlide);
nextReviewButton.addEventListener("click", nextSlide);

renderSlide();


let intervalId = null;
function startSlider() {
  if (intervalId !== null || !reviews.length) return;
  intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}
const reviewsSlider = document.querySelector("#reviews");
reviewsSlider.addEventListener("mouseenter", stopSlider);
reviewsSlider.addEventListener("mouseleave", startSlider);
startSlider();


acceptReviews = items => {
 stopSlider(); reviews = items; currentIndex = 0;
 document.querySelector('#prev-review').disabled = !reviews.length;
 document.querySelector('#next-review').disabled = !reviews.length;
 if (reviews.length) { renderSlide(); startSlider(); }
};
}
