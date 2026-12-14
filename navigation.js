
/* =========================================
   LOVE WEBSITE — NAVIGATION SYSTEM
========================================= */

/* SHOW SCREEN */

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(function (screen) {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (!selectedScreen) {
        console.error("Screen not found:", screenId);
        return;
    }

    selectedScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Stop previous animations
    if (typeof window.stopProposalEffects === "function") {
        window.stopProposalEffects();
    }

    // Start result-page effects
    if (screenId === "accepted") {

        setTimeout(function () {

            if (typeof window.startCelebration === "function") {
                window.startCelebration();
            }

        }, 400);

    }

    if (screenId === "declined") {

        setTimeout(function () {

            if (typeof window.startSadness === "function") {
                window.startSadness();
            }

        }, 400);

    }

}


/* OPEN SEPARATE HTML PAGES */

function goToPage(pageName) {

    const allowedPages = [
        "message",
        "feelings",
        "promise",
        "proposal",
        "accepted",
        "declined"
    ];

    if (!allowedPages.includes(pageName)) {
        console.error("Invalid page:", pageName);
        return;
    }

    window.location.href = "pages/" + pageName + ".html";

}


/* GO BACK */

function goBack() {

    if (window.history.length > 1) {

        window.history.back();

    } else {

        window.location.href = "../index.html";

    }

}


/* GO HOME */

function goHome() {

    window.location.href = "../index.html";

}


/* PAGE INITIALIZATION */

document.addEventListener("DOMContentLoaded", function () {

    const activeScreen = document.querySelector(".screen.active");

    if (!activeScreen) {

        const welcomeScreen = document.getElementById("welcome");

        if (welcomeScreen) {
            welcomeScreen.classList.add("active");
        }

    }

});
