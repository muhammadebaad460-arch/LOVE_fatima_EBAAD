
/* =========================================
   LOVE WEBSITE — NOTIFICATION SYSTEM
========================================= */

(function () {

    /* CREATE NOTIFICATION */

    window.showWebsiteNotification = function (title, message) {

        // Remove existing notification
        const existing = document.querySelector(".love-notification");

        if (existing) {
            existing.remove();
        }

        // Notification element
        const notification = document.createElement("div");

        notification.className = "love-notification";

        notification.innerHTML = `
            <div class="love-notification-icon">♥</div>

            <div class="love-notification-content">
                <h3></h3>
                <p></p>
            </div>

            <button class="love-notification-close"
                    aria-label="Close notification">
                ×
            </button>
        `;

        // Safely insert text
        notification.querySelector("h3").textContent = title;
        notification.querySelector("p").textContent = message;

        document.body.appendChild(notification);

        // Close button
        notification.querySelector(".love-notification-close")
            .addEventListener("click", function () {
                notification.remove();
            });

        // Automatic removal
        setTimeout(function () {

            if (notification.isConnected) {
                notification.classList.add("notification-hide");

                setTimeout(function () {
                    notification.remove();
                }, 500);
            }

        }, 5500);

    };


    /* NOTIFICATION STYLES */

    if (!document.getElementById("love-notification-styles")) {

        const style = document.createElement("style");

        style.id = "love-notification-styles";

        style.textContent = `

            .love-notification {
                position: fixed;
                top: 25px;
                right: 25px;
                z-index: 10000;

                display: flex;
                align-items: center;
                gap: 15px;

                width: min(370px, calc(100% - 30px));
                padding: 18px;

                border: 1px solid rgba(244,166,186,0.4);
                border-radius: 18px;

                background: linear-gradient(
                    135deg,
                    #4b142b,
                    #210914
                );

                box-shadow: 0 12px 40px rgba(0,0,0,0.4);

                animation: notificationEnter 0.5s ease both;
            }

            .love-notification-icon {
                display: flex;
                align-items: center;
                justify-content: center;

                width: 45px;
                height: 45px;
                flex-shrink: 0;

                border-radius: 50%;

                color: white;
                font-size: 23px;

                background: linear-gradient(
                    135deg,
                    #e6395b,
                    #ff7895
                );
            }

            .love-notification-content {
                flex: 1;
                min-width: 0;
            }

            .love-notification-content h3 {
                margin: 0 0 5px;
                color: #ffe7ed;
                font-family: 'Cormorant Garamond', serif;
                font-size: 20px;
            }

            .love-notification-content p {
                margin: 0;
                color: #dcbac5;
                font-size: 12px;
                line-height: 1.5;
            }

            .love-notification-close {
                border: none;
                background: transparent;
                color: #f4a6ba;
                font-size: 24px;
                cursor: pointer;
            }

            .love-notification-close:hover {
                color: white;
            }

            .notification-hide {
                animation: notificationExit 0.5s ease forwards;
            }

            @keyframes notificationEnter {
                from {
                    opacity: 0;
                    transform: translateX(35px);
                }

                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes notificationExit {
                to {
                    opacity: 0;
                    transform: translateX(35px);
                }
            }

            @media(max-width: 480px) {
                .love-notification {
                    top: 12px;
                    right: 12px;
                }
            }

        `;

        document.head.appendChild(style);

    }


    /* WELCOME NOTIFICATION */

    document.addEventListener("DOMContentLoaded", function () {

        setTimeout(function () {

            if (typeof window.showWebsiteNotification === "function") {

                window.showWebsiteNotification(
                    "A Special Message ♥",
                    "This little website was created especially for Sara Mehar."
                );

            }

        }, 1800);

    });

})();
