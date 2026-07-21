/* ==========================================
            DOM ELEMENTS
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const header = document.querySelector("header");
const sections = document.querySelectorAll("section");

/* ==========================================
            MOBILE MENU
========================================== */

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});

/* ==========================================
        CLOSE MENU AFTER CLICK
========================================== */

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

/* ==========================================
            STICKY HEADER
========================================== */

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.boxShadow =
        "0 10px 25px rgba(0,0,0,0.30)";

    }

    else{

        header.style.boxShadow = "none";

    }

});

/* ==========================================
        ACTIVE NAVIGATION LINK
========================================== */

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + currentSection){

            link.classList.add("active");

        }

    });

});

/* ==========================================
            SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(

    ".hero-left, \
    .hero-right, \
    .about-image, \
    .about-content, \
    .menu-card, \
    .service-card, \
    .gallery-card, \
    .review-card, \
    .contact-card"

);

const revealOnScroll = () => {

    const triggerPoint = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerPoint) {

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

/* ==========================================
            PAGE LOADED
========================================== */

window.addEventListener("load", () => {

    revealOnScroll();

    document.body.style.opacity = "1";

});

/* ==========================================
        SMOOTH HOVER EFFECT
========================================== */

const cards = document.querySelectorAll(

    ".menu-card, \
    .service-card, \
    .gallery-card, \
    .review-card, \
    .contact-card"

);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.35s";

    });

});

/* ==========================================
        END OF SCRIPT
========================================== */