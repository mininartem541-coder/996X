
function getSlider() {
    const tabs = document.querySelectorAll('.tab');
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    let current = 0;
    let autoSlide;

    // функция показа слайда
    function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    tabs.forEach(tab => tab.classList.remove('active'));

    slides[index].classList.add('active');
    tabs[index].classList.add('active');

    current = index;
    }

    // следующий
    function nextSlide() {
    let next = current + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
    }

    // предыдущий
    function prevSlide() {
    let prev = current - 1;
    if (prev < 0) prev = slides.length - 1;
    showSlide(prev);
    }

    // автопереключение каждые 40 секунд
    function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 40000); // 40000 мс = 40 сек
    }

    // если пользователь кликает — сбрасываем таймер
    function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
    }

    tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const index = tab.getAttribute('data-slide');
        showSlide(index);
        resetAutoSlide();
    });
    });

    nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
    });

    startAutoSlide();
}
