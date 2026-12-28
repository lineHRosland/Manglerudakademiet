/* Pilknapper for bla-blokker i arrangementskort (.event-image--flere).
   Samme oppførsel som bildegalleriet på forsiden: bildet bytter rett ut,
   og pilen skjules på første og siste bilde. Sveiping på mobil virker også.
   Lytter på hele siden, så det virker også i kort som settes inn senere
   (for eksempel kortet som vises på forsiden). */

function oppdaterPosisjon(slides) {
    const box = slides.closest(".event-image--flere");
    if (!box) return;
    const bredde = slides.clientWidth;
    if (!bredde) return;
    const indeks = Math.round(slides.scrollLeft / bredde);
    const siste = slides.children.length - 1;
    box.dataset.pos = indeks <= 0 ? "start" : (indeks >= siste ? "end" : "mid");
}

document.addEventListener("click", function (e) {
    const btn = e.target.closest(".slide-btn");
    if (!btn) return;

    const box = btn.closest(".event-image--flere");
    const slides = box && box.querySelector(".event-slides");
    if (!slides) return;

    const bredde = slides.clientWidth;
    const retning = btn.classList.contains("slide-next") ? 1 : -1;
    const maks = slides.scrollWidth - bredde;
    const mål = Math.min(Math.max(Math.round(slides.scrollLeft / bredde) * bredde + retning * bredde, 0), maks);

    slides.scrollTo({ left: mål, behavior: "instant" });
    oppdaterPosisjon(slides);
});

// Sveiping/scrolling på mobil og nettbrett: hold pilene oppdatert (scroll bobler ikke, derfor capture)
document.addEventListener("scroll", function (e) {
    if (e.target.classList && e.target.classList.contains("event-slides")) {
        oppdaterPosisjon(e.target);
    }
}, true);
