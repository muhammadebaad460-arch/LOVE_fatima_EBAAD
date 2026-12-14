
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDyq6Lck5TuQZgyBKdP-waxRCCemmy8-SE",
    authDomain: "love-6d5e9.firebaseapp.com",
    projectId: "love-6d5e9",
    storageBucket: "love-6d5e9.firebasestorage.app",
    messagingSenderId: "757668785137",
    appId: "1:757668785137:web:43b6ab2c46c5b0da0a3250"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
