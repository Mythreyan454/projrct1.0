// ================= NAVBAR SCROLL =================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.position = "sticky";
        navbar.style.top = "0";
        navbar.style.zIndex = "1000";
    }

});


// ================= CARD HOVER =================

const cards = document.querySelectorAll(
    ".city-card, .feature-card, .best-card, .magazine article"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.cursor = "pointer";
    });

});


// ================= EXPLORE BUTTON =================

const exploreButton = document.querySelector(".explore-btn");

exploreButton.addEventListener("click", () => {

    document.querySelector(".city-section").scrollIntoView({
        behavior: "smooth"
    });

});


// ================= BEST OF BUTTON =================

const bestButton = document.querySelector(".best-left button");

bestButton.addEventListener("click", () => {

    document.querySelector(".best-section").scrollIntoView({
        behavior: "smooth"
    });

});