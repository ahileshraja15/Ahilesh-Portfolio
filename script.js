
document.addEventListener("DOMContentLoaded", function () {

    // 1. AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 2. SAFE SCROLL REVEAL ANIMATION
    // Content remains visible even if animation is unavailable.

    const animatedElements = document.querySelectorAll(
        ".section-rule, .hero .intro, .project-card"
    );

    animatedElements.forEach(function (element) {
        element.classList.add("is-visible");
    });


    // 3. SMOOTH SCROLL FOR INTERNAL LINKS

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // 4. PROFILE IMAGE ERROR HANDLING

    const profilePhoto = document.getElementById("profilePhoto");

    if (profilePhoto) {

        profilePhoto.addEventListener("error", function () {
            console.warn("Profile image could not be loaded.");
        });

    }


    // 5. PROJECT CARD INTERACTION

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.style.transition = "transform 0.3s ease";
        });

    });


    // 6. MOBILE MENU / RESPONSIVE SAFETY

    window.addEventListener("resize", function () {

        document.documentElement.style.maxWidth = "100%";

    });


    // 7. PAGE LOADING COMPLETE

    document.body.classList.add("page-loaded");

    console.log("S. Ahilesh Portfolio Loaded Successfully!");

});

