export function debounce(fn, delay = 300) {
  let timerId;
  const delayed = (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
  delayed.cancel = () => clearTimeout(timerId);
  return delayed;
}
