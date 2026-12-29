// Innlogging for Manglerudakademiet (Firebase Authentication).
// Ingen registrering og ingen "glemt passord": administrator oppretter brukeren
// og bytter passord i Firebase-konsollen.

import { auth } from "./firebase-oppsett.js";
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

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
    // Innlogget bruker sendes rett til medlemslisten
    if (bruker) {
        location.replace("medlemsliste.html");
        return;
    }
    skjema.hidden = false;
    innlogget.hidden = true;
    overskrift.textContent = "Logg inn";
    undertekst.textContent = "Velkommen tilbake. Skriv inn opplysningene dine.";
});
