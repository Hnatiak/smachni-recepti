const wrapper = document.querySelector('.search-wrapper');
const searchIcon = document.querySelector('.search-icon');
const closeBtn = document.querySelector('.close-search');
const input = document.querySelector('.search-input');

searchIcon.addEventListener('click', () => {
    wrapper.classList.add('active');
    setTimeout(() => { input.focus(); }, 300);
});

closeBtn.addEventListener('click', () => {
    wrapper.classList.remove('active');
});




const banner = document.querySelector('.banner');
const overlay = document.querySelector('.banner-overlay');
const button = document.querySelector('.btn');
const next = document.querySelector('.slider-next');

const images = [
    './images/photos/срр.png',
    './images/photos/cn.png'
];

let current = 0;

setTimeout(() => { button.classList.add('show'); }, 200);

next.addEventListener('click', () => {

    current = (current + 1) % images.length;
    overlay.style.backgroundImage = `url('${images[current]}')`;
    overlay.classList.add('active');
    button.classList.remove('show');

    setTimeout(() => {
        banner.style.backgroundImage = `url('${images[current]}')`;
        overlay.classList.remove('active');
        button.classList.remove('show');
        void button.offsetWidth;
        button.classList.add('show');
    }, 600);

});