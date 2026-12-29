// Felles menyscript for alle sider: viser «Logg ut», navn og medlemslenker når man er innlogget.
// Sider med data-beskyttet="true" sendes til innlogging hvis man ikke er innlogget.

import { auth, db } from "./firebase-oppsett.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const nav = document.querySelector(".nav nav");
const loggInn = nav.querySelector(".nav-login");
const beskyttet = document.body.dataset.beskyttet === "true";

// Medlemslenkene legges ved siden av Arkiv (fungerer både med vanlig lenke og rullemeny)
const arkivLenke = [...nav.querySelectorAll("a")].find(a => a.getAttribute("href") === "om_oss.html");
const arkivDel = arkivLenke.closest(".nav-dropdown") || arkivLenke;
const medlemsliste = Object.assign(document.createElement("a"), { href: "medlemsliste.html", textContent: "Medlemsliste", hidden: true });
const rediger = Object.assign(document.createElement("a"), { href: "rediger_nettside.html", textContent: "Rediger nettside", hidden: true });
arkivDel.after(medlemsliste, rediger);

const navnVisning = Object.assign(document.createElement("span"), { className: "nav-bruker", hidden: true });
loggInn.before(navnVisning);

onAuthStateChanged(auth, async (bruker) => {
    if (!bruker) {
        if (beskyttet) location.replace("logg_inn.html");
        return;
    }

    let navn = bruker.email;
    let rolle = "";
    try {
        const snap = await getDoc(doc(db, "brukere", bruker.uid));
        if (snap.exists()) {
            navn = snap.data().navn || navn;
            rolle = snap.data().rolle || "";
        }
    } catch (feil) {
        // Mangler dokument eller tilgang: viser e-postadressen i stedet for navn
    }

    navnVisning.textContent = rolle ? `${navn}, ${rolle}` : navn;
    navnVisning.hidden = false;
    medlemsliste.hidden = false;
    rediger.hidden = false;

    loggInn.textContent = "Logg ut";
    loggInn.href = "#";
    loggInn.onclick = (e) => {
        e.preventDefault();
        signOut(auth).then(() => { location.href = "index.html"; });
    };
});
