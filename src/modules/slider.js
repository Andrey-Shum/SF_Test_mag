export const initSlider = () => {
  const slides = document.querySelector('#promo-slides');
  const dots = document.querySelector('#promo-dots');
  if (!slides || !dots) return;

  const count = slides.children.length;
  let activeIndex = 0;
  let interval;

  dots.innerHTML = Array.from({ length: count }, (_, index) => `
    <button class="promo__dot ${index === 0 ? 'promo__dot--active' : ''}"
      type="button" aria-label="Перейти к слайду ${index + 1}" data-slide="${index}"></button>`).join('');

  const showSlide = (index) => {
    activeIndex = index;
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.querySelectorAll('.promo__dot').forEach((dot, dotIndex) => {
      dot.classList.toggle('promo__dot--active', dotIndex === index);
    });
  };

  const start = () => {
    clearInterval(interval);
    interval = setInterval(() => showSlide((activeIndex + 1) % count), 5000);
  };

  dots.addEventListener('click', (event) => {
    const dot = event.target.closest('[data-slide]');
    if (!dot) return;
    showSlide(Number(dot.dataset.slide));
    start();
  });

  start();
};
