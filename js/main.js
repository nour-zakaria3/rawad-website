// drop down control
const menuBtn = document.querySelector('.menu-icon');
const navLinks = document.querySelector('#header .links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
// =====================
// SERVICES SLIDER
// =====================

const track = document.querySelector('.track');
const sliderContainer = document.querySelector('.slider-container');

const dots = document.querySelectorAll('#services .dot');
const cards = document.querySelectorAll('.track > div');

let currentIndex = 0;
let autoplay;

// تحديث السلايدر
function updateSlider(index) {

    const cardWidth = cards[0].offsetWidth;
    const gap = 133;

    const moveAmount = cardWidth + gap;

    const maxScroll =
        track.scrollWidth - sliderContainer.offsetWidth;

    let translateValue = index * moveAmount;

    if (translateValue > maxScroll) {
        translateValue = maxScroll;
    }

    // مهم جدا للـ RTL
    track.style.transform =
        `translateX(${translateValue}px)`;

    // تحديث النقاط
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    dots[index].classList.add('active');

    currentIndex = index;
}

// التالي
function nextSlide() {

    currentIndex++;

    if (currentIndex >= dots.length) {
        currentIndex = 0;
    }

    updateSlider(currentIndex);
}

// autoplay
function startAutoplay() {

    stopAutoplay();

    autoplay = setInterval(() => {
        nextSlide();
    }, 4000);
}

function stopAutoplay() {
    clearInterval(autoplay);
}

// dots click
dots.forEach((dot, index) => {

    dot.addEventListener('click', () => {

        updateSlider(index);

        stopAutoplay();

        startAutoplay();
    });
});

// hover stop
const slider = document.querySelector('.slider');

slider.addEventListener('mouseenter', stopAutoplay);

slider.addEventListener('mouseleave', startAutoplay);

// start
updateSlider(0);

startAutoplay();



// =====================
// CLIENTS SLIDER
// =====================

const track2 = document.querySelector('.track2');

const clientSlides =
    document.querySelectorAll('.track2 .client1');

const clientDots =
    document.querySelectorAll('#veiws .dot');

let currentClient = 0;

function updateClientSlider(index) {

    track2.style.transform =
        `translateX(${index * 100}%)`;

    clientDots.forEach(dot => {
        dot.classList.remove('active');
    });

    clientDots[index].classList.add('active');

    currentClient = index;
}

function nextClientSlide() {

    currentClient++;

    if (currentClient >= clientSlides.length) {
        currentClient = 0;
    }

    updateClientSlider(currentClient);
}

let clientAuto = setInterval(() => {
    nextClientSlide();
}, 5000);

clientDots.forEach((dot, index) => {

    dot.addEventListener('click', () => {

        updateClientSlider(index);

        clearInterval(clientAuto);

        clientAuto = setInterval(() => {
            nextClientSlide();
        }, 5000);
    });
});

updateClientSlider(0);