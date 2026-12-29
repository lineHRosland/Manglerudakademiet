// Felles Firebase-oppsett for Manglerudakademiet.
// Brukes av innlogging.js og auth-nav.js, så Firebase bare startes én gang per side.

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// Denne konfigurasjonen er ikke hemmelig. Den kan ligge åpent i koden.
const firebaseConfig = {
    apiKey: "AIzaSyDMQ9CL_3ogSEj2jiclRCSzDxrqV_4vVeU",
    authDomain: "manglerudakademiet.firebaseapp.com",
    projectId: "manglerudakademiet",
    storageBucket: "manglerudakademiet.firebasestorage.app",
    messagingSenderId: "577426395916",
    appId: "1:577426395916:web:a1939c90df498fa9d8af29"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Innloggingen varer bare mens fanen er åpen
await setPersistence(auth, browserSessionPersistence);
