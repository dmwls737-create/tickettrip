const swiper = new Swiper('.swiper', {
    // Default parameters
    slidesPerView: 1,
    spaceBetween: 10,
    // Responsive breakpoints
    breakpoints: {
        // when window width is >= 320px
        480: {
        slidesPerView: 2,
        spaceBetween: 10
        },
        // when window width is >= 640px
        640: {
        slidesPerView: 5,
        spaceBetween: 40
        }
    }
})

function getDirection() {
    var windowWidth = window.innerWidth;
    var direction = window.innerWidth = 'horizontal';

    return direction;
}
var swiper1 = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const searchbtn=document.querySelector('.search_btn');
const searchArea=document.querySelector('#search_area');
const searchClose=searchArea.querySelector('.close');
searchbtn.addEventListener('click',(e)=>{
    e.preventDefault();
    searchArea.style.display='block';
});
searchClose.addEventListener('click',()=>{
    searchArea.style.display='none';
});
