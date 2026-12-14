
import { db } from "./firebase.js";

import {
    addDoc,
    collection,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

async function saveResponse(choice, message, statusId) {
    const status = document.getElementById(statusId);

    status.textContent = "Submitting your response...";

    try {
        await addDoc(collection(db, "responses"), {
            choice: choice,
            message: message,
            createdAt: serverTimestamp()
        });

        status.textContent = "Your response has been submitted. Thank you! ♡";

    } catch (error) {
        console.error("Firebase Error:", error);
        status.textContent = "Unable to submit. Please try again.";
    }
}

window.submitAcceptedMessage = function () {
    const message = document
        .getElementById("acceptedMessage")
        .value.trim();

    saveResponse("accepted", message, "acceptedStatus");
};

window.submitDeclinedMessage = function () {
    const message = document
        .getElementById("declinedMessage")
        .value.trim();

    saveResponse("declined", message, "declinedStatus");
};
