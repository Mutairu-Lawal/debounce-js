const inputTag = document.getElementById('search-input');
const defaultEl = document.getElementById('defualt-value');
const debounceEl = document.getElementById('debounce');

console.log('loading');

const debounce = (cb, delay) => {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      cb(...args);
    }, delay);
  };
};

let debounceValue = debounce((value) => {
  const params = new URLSearchParams();
  params.append('search', value);
  location.replace(`?${params}`);
}, 1000);

inputTag.addEventListener('input', (e) => {
  const value = e.currentTarget.value;
  debounceValue(value);
});
