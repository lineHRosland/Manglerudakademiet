// Felles menyscript for alle sider: viser «Logg ut», navn og medlemslenker når man er innlogget.
// Sider med data-beskyttet="true" sendes til innlogging hvis man ikke er innlogget.

import { auth } from "./firebase-oppsett.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const nav = document.querySelector(".nav nav");
const loggInn = nav.querySelector(".nav-login");
const beskyttet = document.body.dataset.beskyttet === "true";

// Medlemslenkene legges ved siden av Arkiv (fungerer både med vanlig lenke og rullemeny)
const arkivLenke = [...nav.querySelectorAll("a")].find(a => a.getAttribute("href") === "om_oss.html");
const arkivDel = arkivLenke.closest(".nav-dropdown") || arkivLenke;
const medlemsliste = Object.assign(document.createElement("a"), { href: "medlemsliste.html", textContent: "Medlemsliste", hidden: true });
const epost = Object.assign(document.createElement("a"), { href: "epost.html", textContent: "E-post", hidden: true });
const rediger = Object.assign(document.createElement("a"), { href: "rediger_nettside.html", textContent: "Rediger nettside", hidden: true });
arkivDel.after(medlemsliste, epost, rediger);

const navnVisning = Object.assign(document.createElement("span"), { className: "nav-bruker", hidden: true });
loggInn.before(navnVisning);

onAuthStateChanged(auth, async (bruker) => {
    // Elementer merket data-kun-innlogget (f.eks. Møtereferat) vises bare for innloggede
    document.querySelectorAll("[data-kun-innlogget]").forEach(el => { el.style.display = bruker ? "" : "none"; });

    if (!bruker) {
        if (beskyttet) location.replace("logg_inn.html");
        return;
    }

    // Alle som logger inn er styremedlemmer, så det vises fast tekst
    navnVisning.textContent = "Styremedlem";
    navnVisning.hidden = false;
    medlemsliste.hidden = false;
    epost.hidden = false;
    rediger.hidden = false;

    loggInn.textContent = "Logg ut";
    loggInn.href = "#";
    loggInn.onclick = (e) => {
        e.preventDefault();
        signOut(auth).then(() => { location.href = "index.html"; });
    };
});
