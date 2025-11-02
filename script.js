const track = document.querySelector('.slider-track');
const slides = Array.from(track.children);
const prev = document.querySelector('.slider-btn.prev');
const next = document.querySelector('.slider-btn.next');

let index = 0;
const visibleSlides = 4;

function updateSlider() {
  const slideWidth = slides[0].offsetWidth + 5;
  track.style.transform = `translateX(-${index * slideWidth}px)`;
}

next.addEventListener('click', () => {
  index++;
  if (index > slides.length - visibleSlides) index = 0;
  updateSlider();
});

prev.addEventListener('click', () => {
  index--;
  if (index < 0) index = slides.length - visibleSlides;
  updateSlider();
});

window.addEventListener('resize', updateSlider);
