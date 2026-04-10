function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const debounceFn = debounce((value) => {
  console.log(value);
}, 1000);

debounceFn('Mu');
debounceFn('Mutairu');
debounceFn('Mt');
debounceFn('Moniepoint');
