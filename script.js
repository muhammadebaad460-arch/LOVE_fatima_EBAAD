
/* =========================================
   LOVE WEBSITE — MAIN SCRIPT
   Floating Hearts + Page Initialization
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       FLOATING RED HEARTS
    ===================================== */

    function createFloatingHearts() {

        // Remove old hearts container if present
        const oldContainer = document.getElementById("floating-hearts");

        if (oldContainer) {
            oldContainer.remove();
        }

        // Create hearts container
        const heartContainer = document.createElement("div");

        heartContainer.id = "floating-hearts";
        heartContainer.setAttribute("aria-hidden", "true");

        document.body.prepend(heartContainer);

        // Different heart styles
        const hearts = ["❤", "♥", "♡", "❣"];

        // Mobile gets fewer hearts for smooth performance
        const isMobile = window.innerWidth <= 768;
        const heartCount = isMobile ? 22 : 38;

        // Create hearts
        for (let i = 0; i < heartCount; i++) {

            const heart = document.createElement("span");

            heart.textContent =
                hearts[Math.floor(Math.random() * hearts.length)];

            // Random horizontal position
            heart.style.left = Math.random() * 100 + "%";

            // Random heart size
            heart.style.fontSize =
                (isMobile ? 12 + Math.random() * 14 : 14 + Math.random() * 20) + "px";

            // Random movement speed
            heart.style.animationDuration =
                (9 + Math.random() * 12) + "s";

            // Different starting times
            heart.style.animationDelay =
                (-Math.random() * 18) + "s";

            // Different red and pink shades
            const heartColors = [
                "#ff304f",
                "#ff4168",
                "#ff6685",
                "#e6395b",
                "#ff8fa3"
            ];

            heart.style.color =
                heartColors[Math.floor(Math.random() * heartColors.length)];

            heart.style.position = "absolute";
            heart.style.bottom = "-60px";
            heart.style.opacity = "0";
            heart.style.pointerEvents = "none";
            heart.style.userSelect = "none";

            heartContainer.appendChild(heart);
        }
    }

    /* =====================================
       INITIALIZE PAGE
    ===================================== */

    function initializeWebsite() {

        // Create floating hearts
        createFloatingHearts();

        // Activate welcome screen if no screen is active
        const activeScreen = document.querySelector(".screen.active");

        if (!activeScreen) {

            const welcomeScreen = document.getElementById("welcome");

            if (welcomeScreen) {
                welcomeScreen.classList.add("active");
            }
        }

    }

    initializeWebsite();

    /* =====================================
       WINDOW RESIZE SUPPORT
    ===================================== */

    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            createFloatingHearts();

        }, 500);

    });

});
