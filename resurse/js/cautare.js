// Căutarea pe server cu fetch() (bonusul 10b). Formularul nu mai reîncarcă pagina: datele lui ajung la /api/ceaiuri,
// iar HTML-ul primit înlocuiește doar zona cu rezultate. Adresa paginii se actualizează, ca o căutare să poată fi
// salvată sau trimisă ca link. Fără JavaScript, același formular merge prin GET /cautare (bonusul 10a).

function normalizeazaText(text) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

window.addEventListener("DOMContentLoaded", () => {
    const formular = document.getElementById("formular-cautare");
    const rezultate = document.getElementById("rezultate-cautare");
    const inputPret = document.getElementById("filtru-pret");
    const valoarePret = document.getElementById("valoare-pret");
    const inputNume = document.getElementById("filtru-nume");
    const inputForma = document.getElementById("filtru-forma");
    const textareaDescriere = document.getElementById("filtru-descriere");
    const selectCheie1 = document.getElementById("cheie-1");
    const selectCheie2 = document.getElementById("cheie-2");
    const formePosibile = [...document.querySelectorAll("#forme-ceai option")].map((optiune) => normalizeazaText(optiune.value));

    inputPret.addEventListener("input", () => {
        valoarePret.textContent = `(${inputPret.value})`;
    });

    function marcheaza(input, valid) {
        input.classList.toggle("is-invalid", !valid);
        input.closest(".form-floating")?.classList.toggle("is-invalid", !valid);
        return valid;
    }

    // Aceleași reguli ca pe pagina de produse; serverul le verifică oricum din nou.
    function esteValid() {
        return [
            marcheaza(inputNume, /^[\p{L}\s-]*$/u.test(inputNume.value)),
            marcheaza(textareaDescriere, /^[\p{L}\s,;.]*$/u.test(textareaDescriere.value)),
            marcheaza(inputForma, inputForma.value.trim() === "" || formePosibile.includes(normalizeazaText(inputForma.value))),
            marcheaza(selectCheie2, selectCheie1.value !== selectCheie2.value),
        ].every(Boolean);
    }
    textareaDescriere.addEventListener("input", () => marcheaza(textareaDescriere, /^[\p{L}\s,;.]*$/u.test(textareaDescriere.value)));

    /** Datele formularului, fără câmpurile goale și fără „are/nu are” la aromele nebifate (adresa rămâne scurtă). */
    function parametri() {
        const date = new URLSearchParams(new FormData(formular));
        const bifate = date.getAll("arome");
        for (const [cheie, valoare] of [...date]) {
            const aroma = cheie.startsWith("aroma-") ? cheie.slice("aroma-".length) : null;
            if (valoare.trim() === "" || (aroma !== null && !bifate.includes(aroma))) {
                date.delete(cheie, valoare);
            }
        }
        return date;
    }

    formular.addEventListener("submit", async (eveniment) => {
        eveniment.preventDefault();
        if (!esteValid()) {
            return;
        }
        const cerere = parametri();
        rezultate.setAttribute("aria-busy", "true");
        try {
            const raspuns = await fetch(`/api/ceaiuri?${cerere}`);
            const date = await raspuns.json();
            if (!raspuns.ok) {
                throw new Error(date.eroare);
            }
            rezultate.innerHTML = date.html;
            history.replaceState(null, "", `/cautare?${cerere}`);
        } catch (eroare) {
            const mesaj = document.createElement("p");
            mesaj.className = "alert alert-secondary";
            mesaj.textContent = eroare.message || "Căutarea nu a reușit. Încercați din nou.";
            rezultate.replaceChildren(mesaj);
        } finally {
            rezultate.removeAttribute("aria-busy");
        }
    });
});
