





/**slider destaque */

var swiper = new Swiper('.msSlider', {
    spaceBetween: 30, // Corrigido para "B" maiúsculo
    centeredSlides: true,
    loop: true,
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});