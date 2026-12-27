export function debounce(fn, delay) {
  let timerId;
  return function (value) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(value);
    }, delay);
  };
}
