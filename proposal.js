
/* =========================================
   LOVE WEBSITE — PROPOSAL EFFECTS
   Celebration + Fireworks + Sad Atmosphere
========================================= */

(function () {

    let effectContainer = null;
    let effectTimers = [];

    /* =====================================
       CREATE EFFECT CONTAINER
    ===================================== */

    function createEffectContainer() {

        stopProposalEffects();

        effectContainer = document.createElement("div");

        effectContainer.id = "proposal-effects";

        effectContainer.style.position = "fixed";
        effectContainer.style.inset = "0";
        effectContainer.style.width = "100%";
        effectContainer.style.height = "100%";
        effectContainer.style.overflow = "hidden";
        effectContainer.style.pointerEvents = "none";
        effectContainer.style.zIndex = "9999";

        document.body.appendChild(effectContainer);

        return effectContainer;
    }

    /* =====================================
       ADD ANIMATION STYLES
    ===================================== */

    function addEffectStyles() {

        if (document.getElementById("proposal-effect-styles")) {
            return;
        }

        const style = document.createElement("style");

        style.id = "proposal-effect-styles";

        style.textContent = `

            @keyframes celebrationFall {
                0% {
                    transform: translate3d(0,-10vh,0) rotate(0deg);
                    opacity: 1;
                }

                100% {
                    transform: translate3d(var(--drift),110vh,0) rotate(720deg);
                    opacity: 0;
                }
            }

            @keyframes fireworkBurst {
                0% {
                    transform: translate(0,0) scale(0.2);
                    opacity: 1;
                }

                100% {
                    transform: translate(var(--x),var(--y)) scale(1);
                    opacity: 0;
                }
            }

            @keyframes softSadFall {
                0% {
                    transform: translateY(-10vh) rotate(0deg);
                    opacity: 0;
                }

                15% {
                    opacity: 0.65;
                }

                100% {
                    transform: translateY(110vh) rotate(180deg);
                    opacity: 0;
                }
            }

            .celebration-piece {
                position: absolute;
                top: -20px;
                animation: celebrationFall linear forwards;
                will-change: transform, opacity;
            }

            .firework-particle {
                position: absolute;
                width: 7px;
                height: 7px;
                border-radius: 50%;
                animation: fireworkBurst 1.1s ease-out forwards;
                will-change: transform, opacity;
            }

            .sad-particle {
                position: absolute;
                top: -30px;
                animation: softSadFall linear forwards;
                will-change: transform, opacity;
            }

        `;

        document.head.appendChild(style);
    }

    /* =====================================
       TIMER MANAGEMENT
    ===================================== */

    function addTimer(callback, delay) {

        const timer = setTimeout(callback, delay);

        effectTimers.push(timer);

        return timer;
    }

    /* =====================================
       FIREWORK BURST
    ===================================== */

    function createFirework(x, y) {

        if (!effectContainer) return;

        const colors = [
            "#ff304f",
            "#ff6685",
            "#ffd166",
            "#ffffff",
            "#ff9fba",
            "#e5c18b"
        ];

        const particleCount = window.innerWidth <= 768 ? 20 : 32;

        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("span");

            particle.className = "firework-particle";

            const angle = (Math.PI * 2 * i) / particleCount;

            const distance = 65 + Math.random() * 85;

            const moveX = Math.cos(angle) * distance;
            const moveY = Math.sin(angle) * distance;

            particle.style.left = x + "px";
            particle.style.top = y + "px";

            particle.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            particle.style.boxShadow =
                "0 0 10px " + particle.style.background;

            particle.style.setProperty("--x", moveX + "px");
            particle.style.setProperty("--y", moveY + "px");

            effectContainer.appendChild(particle);

            addTimer(function () {
                particle.remove();
            }, 1300);

        }
    }

    /* =====================================
       CONFETTI AND FALLING HEARTS
    ===================================== */

    function createCelebrationPieces() {

        if (!effectContainer) return;

        const mobile = window.innerWidth <= 768;

        const totalPieces = mobile ? 65 : 110;

        const pieces = ["❤", "♥", "♡", "✦", "★", "❣"];

        const colors = [
            "#ff304f",
            "#ff6685",
            "#ff9fba",
            "#ffd166",
            "#ffffff",
            "#e5c18b"
        ];

        for (let i = 0; i < totalPieces; i++) {

            const piece = document.createElement("span");

            piece.className = "celebration-piece";

            piece.textContent =
                pieces[Math.floor(Math.random() * pieces.length)];

            piece.style.left = Math.random() * 100 + "%";

            piece.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.fontSize =
                (12 + Math.random() * 17) + "px";

            piece.style.setProperty(
                "--drift",
                (Math.random() * 160 - 80) + "px"
            );

            piece.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            piece.style.animationDelay =
                (Math.random() * 2) + "s";

            effectContainer.appendChild(piece);

            addTimer(function () {
                piece.remove();
            }, 8000);

        }
    }

    /* =====================================
       START CELEBRATION
    ===================================== */

    window.startCelebration = function () {

        const container = createEffectContainer();

        addEffectStyles();

        // Falling hearts and confetti
        createCelebrationPieces();

        // Fireworks in different screen areas
        const positions = [
            [0.2, 0.25],
            [0.8, 0.22],
            [0.5, 0.35],
            [0.3, 0.5],
            [0.75, 0.48],
            [0.5, 0.2]
        ];

        positions.forEach(function (position, index) {

            addTimer(function () {

                if (!effectContainer) return;

                const x = window.innerWidth * position[0];
                const y = window.innerHeight * position[1];

                createFirework(x, y);

            }, index * 650);

        });

        // Add more gentle confetti later
        addTimer(function () {

            if (effectContainer) {
                createCelebrationPieces();
            }

        }, 3500);

    };

    /* =====================================
       START SAD ATMOSPHERE
    ===================================== */

    window.startSadness = function () {

        const container = createEffectContainer();

        addEffectStyles();

        const mobile = window.innerWidth <= 768;

        const totalParticles = mobile ? 24 : 38;

        const particles = ["♡", "·", "✧", "♥"];

        for (let i = 0; i < totalParticles; i++) {

            const particle = document.createElement("span");

            particle.className = "sad-particle";

            particle.textContent =
                particles[Math.floor(Math.random() * particles.length)];

            particle.style.left = Math.random() * 100 + "%";

            particle.style.color =
                Math.random() > 0.5 ? "#c88b9e" : "#e6aabb";

            particle.style.fontSize =
                (12 + Math.random() * 16) + "px";

            particle.style.animationDuration =
                (8 + Math.random() * 8) + "s";

            particle.style.animationDelay =
                (-Math.random() * 8) + "s";

            container.appendChild(particle);

        }

    };

    /* =====================================
       STOP AND CLEAN ALL EFFECTS
    ===================================== */

    window.stopProposalEffects = function () {

        effectTimers.forEach(function (timer) {
            clearTimeout(timer);
        });

        effectTimers = [];

        if (effectContainer) {
            effectContainer.remove();
            effectContainer = null;
        }

    };

    /* =====================================
       AUTOMATIC EFFECT FOR SEPARATE PAGES
    ===================================== */

    document.addEventListener("DOMContentLoaded", function () {

        if (document.querySelector(".celebration-icon")) {

            window.startCelebration();

        } else if (document.querySelector(".sad-icon")) {

            window.startSadness();

        }

    });

})();


// ======================================
// ACCEPTED MESSAGE
// ======================================

function submitAcceptedMessage() {

    const message = document
        .getElementById("acceptedMessage")
        .value.trim();

    const status = document.getElementById("acceptedStatus");

    if (!message) {
        status.textContent = "Please write your thoughts first.";
        return;
    }

    status.textContent =
        "Thank you for sharing your thoughts! ♡";

    console.log("Accepted Message:", message);
}


// ======================================
// DECLINED MESSAGE
// ======================================

function submitDeclinedMessage() {

    const message = document
        .getElementById("declinedMessage")
        .value.trim();

    const status = document.getElementById("declinedStatus");

    status.textContent =
        "Thank you for sharing. Your decision is respected. ♡";

    console.log("Declined Message:", message);
}
