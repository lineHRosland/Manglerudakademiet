// Innlogging for Manglerudakademiet (Firebase Authentication).
// Ingen registrering og ingen "glemt passord": administrator oppretter brukeren
// og bytter passord i Firebase-konsollen.

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
    getAuth,
    setPersistence,
    browserSessionPersistence,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// Denne konfigurasjonen er ikke hemmelig. Den kan ligge åpent i koden.
const firebaseConfig = {
    apiKey: "AIzaSyDMQ9CL_3ogSEj2jiclRCSzDxrqV_4vVeU",
    authDomain: "manglerudakademiet.firebaseapp.com",
    projectId: "manglerudakademiet",
    storageBucket: "manglerudakademiet.firebasestorage.app",
    messagingSenderId: "577426395916",
    appId: "1:577426395916:web:a1939c90df498fa9d8af29"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const skjema = document.getElementById("panel-login");
const innlogget = document.getElementById("panel-innlogget");
const epost = document.getElementById("login-email");
const passord = document.getElementById("login-password");
const knapp = document.getElementById("login-submit");
const loggUt = document.getElementById("logout-button");
const melding = document.getElementById("login-message");
const overskrift = document.getElementById("login-heading");
const undertekst = document.getElementById("login-sub");

const epostOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function si(tekst, type) {
    melding.textContent = tekst;
    melding.className = "login-message " + type;
    melding.hidden = false;
}

function feilTekst(kode) {
    switch (kode) {
        case "auth/too-many-requests":
            return "For mange forsøk. Vent litt og prøv igjen.";
        case "auth/network-request-failed":
            return "Ingen kontakt med tjenesten. Sjekk nettforbindelsen og prøv igjen.";
        case "auth/invalid-email":
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
        case "auth/missing-password":
            return "Feil e-post eller passord.";
        default:
            return "Innloggingen feilet. Prøv igjen senere.";
    }
}

// Innloggingen varer bare mens fanen er åpen
await setPersistence(auth, browserSessionPersistence);

skjema.addEventListener("submit", async (hendelse) => {
    hendelse.preventDefault();
    melding.hidden = true;

    if (!epostOk(epost.value.trim())) return si("Skriv inn en gyldig e-postadresse.", "error");
    if (!passord.value) return si("Skriv inn passordet ditt.", "error");

    knapp.disabled = true;
    try {
        await signInWithEmailAndPassword(auth, epost.value.trim(), passord.value);
        passord.value = "";
    } catch (feil) {
        si(feilTekst(feil.code), "error");
    } finally {
        knapp.disabled = false;
    }
});

loggUt.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (bruker) => {
    skjema.hidden = !!bruker;
    innlogget.hidden = !bruker;
    if (bruker) {
        overskrift.textContent = "Du er logget inn";
        undertekst.textContent = "Velkommen til medlemsområdet.";
        melding.hidden = true;
    } else {
        overskrift.textContent = "Logg inn";
        undertekst.textContent = "Velkommen tilbake. Skriv inn opplysningene dine.";
    }
});
