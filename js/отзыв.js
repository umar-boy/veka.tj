
let currentStep = 1;     // Как ты просил
const totalSteps = 5; // 18 групп по 3 отзыва = 54
const track = document.getElementById('sliderTrack');
const counter = document.getElementById('counter');

function moveSlide(direction) {
  currentStep += direction;

  // Ограничители
  if (currentStep < 0) currentStep = 0;
  if (currentStep >= totalSteps) currentStep = totalSteps - 1;

  // Сдвигаем ленту
  track.style.transform = `translateX(-${currentStep * 100}%)`;

  // Обновляем текст (1/18, 2/18...)
  counter.innerText = `${currentStep + 1}/${totalSteps}`;
}
