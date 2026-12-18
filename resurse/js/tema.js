// Tema site-ului (etapa 6 și bonusul 2): luminoasă, întunecată sau sepia.
// Alegerea se păstrează în localStorage, deci rămâne la următoarea vizită și pe toate paginile.
const TEME = ["luminoasa", "intunecata", "sepia"];

function aplicaTema(tema) {
    document.documentElement.dataset.tema = tema;
    // Componentele Bootstrap (carduri, inputuri, modal) au propria variantă întunecată, activată de data-bs-theme.
    document.documentElement.dataset.bsTheme = tema === "intunecata" ? "dark" : "light";
}

function temaSalvata() {
    try {
        const tema = localStorage.getItem("tema");
        return TEME.includes(tema) ? tema : "luminoasa";
    } catch {
        return "luminoasa";
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const tema = temaSalvata();
    aplicaTema(tema);
    for (const radio of document.querySelectorAll('input[name="tema"]')) {
        radio.checked = radio.value === tema;
        radio.addEventListener("change", () => {
            aplicaTema(radio.value);
            try {
                localStorage.setItem("tema", radio.value);
            } catch {
                // Fără localStorage, tema se schimbă doar pe pagina curentă.
            }
        });
    }
});
