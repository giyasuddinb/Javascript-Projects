const counterValue = document.querySelector('#counter');
const muinusBtn = document.querySelector('#muinusBtn');
const plusBtn = document.querySelector('#plusBtn');
const resetBtn = document.querySelector('#resetBtn');

let count = 0;

function updateCounter() {
  counterValue.textContent = count;
}

muinusBtn.addEventListener('click', () => {
  if (count > 0) {
    count--;
    updateCounter();
  }
});

plusBtn.addEventListener('click', () => {
  count++;
  updateCounter();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateCounter();
});
