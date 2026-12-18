// Pagina de produse (etapa 6, cerința „format-entitati”): filtrarea, sortarea și calculul se fac în browser.
// Ceaiurile care nu se potrivesc sunt doar ascunse, nu șterse din DOM, ca să poată reapărea la filtrările următoare.
// Bonusuri: 3 (numărul afișat), 4 (filtrare la schimbarea inputurilor), 5 (paginare), 6 (cele trei butoane),
// 7 (fără diacritice), 8 (cheile de sortare alese de utilizator), 11 (modalul).

const CEAIURI_PE_PAGINA = 6;        // K: câte ceaiuri apar pe o pagină (bonusul 5)
const SECUNDE_REZULTAT_CALCUL = 2;  // cât stă pe ecran rezultatul calculului
const CHEIE_STERSE = "ceaiuri-sterse"; // în sessionStorage: ceaiurile ascunse în fila curentă (bonusul 6)

/** Textul fără diacritice, cu litere mici (bonusul 7): „Mușețel” → „musetel”. */
function normalizeaza(text) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/** Numărul minim de litere de inserat, șters sau înlocuit ca să ajungem de la a la b. */
function distantaLevenshtein(a, b) {
    let anterior = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const curent = [i];
        for (let j = 1; j <= b.length; j++) {
            curent[j] = Math.min(anterior[j] + 1, curent[j - 1] + 1, anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        anterior = curent;
    }
    return anterior[b.length];
}

/** Cuvintele unui text: doar literele contează („umami, flori” → ["umami", "flori"]). */
function cuvinte(text) {
    return normalizeaza(text).split(/[^\p{L}]+/u).filter(Boolean);
}

/** „un ceai”, „5 ceaiuri”, „20 de ceaiuri”: în română se pune „de” când ultimele două cifre fac cel puțin 20 (sau 00). */
function numarCeaiuri(numar) {
    if (numar === 1) {
        return "un ceai";
    }
    const rest = numar % 100;
    return rest >= 20 || (rest === 0 && numar > 0) ? `${numar} de ceaiuri` : `${numar} ceaiuri`;
}

function formatPret(pret) {
    return pret.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " lei";
}

// Comparațiile pentru cheile de sortare (bonusul 8); cheile implicite sunt cele din cerință: raport, apoi formă.
const COMPARATII = {
    raport: (a, b) => a.dataset.gramaj / a.dataset.pret - b.dataset.gramaj / b.dataset.pret,
    forma: (a, b) => a.dataset.forma.localeCompare(b.dataset.forma, "ro"),
    pret: (a, b) => a.dataset.pret - b.dataset.pret,
    nume: (a, b) => a.dataset.nume.localeCompare(b.dataset.nume, "ro"),
    data: (a, b) => a.dataset.data.localeCompare(b.dataset.data),
    gramaj: (a, b) => a.dataset.gramaj - b.dataset.gramaj,
};

window.addEventListener("DOMContentLoaded", () => {
    const lista = document.getElementById("lista-ceaiuri");
    const articole = [...lista.querySelectorAll("article.ceai")];
    const ordineInitiala = [...articole];
    let paginaCurenta = 1;

    const inputNume = document.getElementById("filtru-nume");
    const inputPret = document.getElementById("filtru-pret");
    const valoarePret = document.getElementById("valoare-pret");
    const inputForma = document.getElementById("filtru-forma");
    const selectBio = document.getElementById("filtru-bio");
    const selectOrigine = document.getElementById("filtru-origine");
    const textareaDescriere = document.getElementById("filtru-descriere");
    const checkboxuriArome = [...document.querySelectorAll('input[name="arome"]')];
    const selectCheie1 = document.getElementById("cheie-1");
    const selectCheie2 = document.getElementById("cheie-2");
    const formePosibile = [...document.querySelectorAll("#forme-ceai option")].map((optiune) => normalizeaza(optiune.value));

    // ---------- Ceaiurile ascunse în această filă (bonusul 6, al treilea buton) ----------
    function idSterse() {
        try {
            return JSON.parse(sessionStorage.getItem(CHEIE_STERSE)) ?? [];
        } catch {
            return [];
        }
    }

    function stergeInFila(id) {
        try {
            sessionStorage.setItem(CHEIE_STERSE, JSON.stringify([...new Set([...idSterse(), id])]));
        } catch {
            // Fără sessionStorage, ceaiul rămâne ascuns doar până la reîncărcare.
        }
    }

    // ---------- Validarea (înainte de filtrare, sortare și calcul) ----------
    function marcheaza(input, valid) {
        input.classList.toggle("is-invalid", !valid);
        // La textarea, containerul .form-floating primește și el is-invalid: produse.css colorează atunci floating label-ul.
        input.closest(".form-floating")?.classList.toggle("is-invalid", !valid);
        return valid;
    }

    const validari = {
        nume: () => marcheaza(inputNume, /^[\p{L}\s-]*$/u.test(inputNume.value)),
        descriere: () => marcheaza(textareaDescriere, /^[\p{L}\s,;.]*$/u.test(textareaDescriere.value)),
        forma: () => marcheaza(inputForma, inputForma.value.trim() === "" || formePosibile.includes(normalizeaza(inputForma.value))),
        chei: () => marcheaza(selectCheie2, selectCheie1.value !== selectCheie2.value),
    };

    // Toate verificările rulează (nu doar până la prima greșită), ca toate inputurile greșite să fie marcate.
    function filtreleSuntValide() {
        return [validari.nume(), validari.descriere(), validari.forma()].every(Boolean);
    }

    // ---------- Filtrarea ----------
    function valoriFiltre() {
        return {
            nume: normalizeaza(inputNume.value),
            pretMaxim: Number(inputPret.value),
            forma: normalizeaza(inputForma.value),
            bio: selectBio.value,
            origini: [...selectOrigine.selectedOptions].map((optiune) => optiune.value),
            cuvinte: cuvinte(textareaDescriere.value),
            // Pentru fiecare aromă bifată: are sau nu are (radio-urile de lângă ea).
            arome: checkboxuriArome.filter((checkbox) => checkbox.checked).map((checkbox) => ({
                aroma: checkbox.value,
                are: document.querySelector(`input[name="aroma-${checkbox.value}"]:checked`)?.value !== "nu-are",
            })),
        };
    }

    function sePotriveste(articol, filtre) {
        const date = articol.dataset;
        const nume = normalizeaza(date.nume);
        const arome = date.arome.split(",");
        const cuvinteDescriere = cuvinte(date.descriere);
        return (filtre.nume === "" || nume.includes(filtre.nume) || distantaLevenshtein(filtre.nume, nume) <= 2)
            && Number(date.pret) <= filtre.pretMaxim
            && (filtre.forma === "" || normalizeaza(date.forma) === filtre.forma)
            && (filtre.bio === "oricare" || date.bio === filtre.bio)
            && (filtre.origini.length === 0 || filtre.origini.includes(date.origine))
            // Fiecare cuvânt căutat trebuie să fie începutul unui cuvânt din descriere („fum” găsește „fumul”, nu „parfum”).
            && filtre.cuvinte.every((cuvant) => cuvinteDescriere.some((c) => c.startsWith(cuvant)))
            && filtre.arome.every(({ aroma, are }) => arome.includes(aroma) === are);
    }

    function filtreaza() {
        if (!filtreleSuntValide()) {
            return;
        }
        const filtre = valoriFiltre();
        for (const articol of articole) {
            articol.dataset.potrivit = sePotriveste(articol, filtre) ? "da" : "nu";
            delete articol.dataset.ascunsTemporar;
        }
        paginaCurenta = 1;
        actualizeazaAfisarea();
    }

    // ---------- Afișarea: filtrele, butoanele bonusului 6 și paginarea ----------
    /** Ceaiurile care trebuie afișate, în ordinea curentă din pagină (pe toate paginile). */
    function ceaiuriAfisate() {
        const sterse = idSterse();
        return [...lista.children].filter((articol) =>
            !sterse.includes(articol.dataset.id)
            && !articol.dataset.ascunsTemporar
            && (articol.dataset.potrivit !== "nu" || articol.classList.contains("pastrat")));
    }

    function actualizeazaAfisarea() {
        const afisate = ceaiuriAfisate();
        const nrPagini = Math.max(1, Math.ceil(afisate.length / CEAIURI_PE_PAGINA));
        paginaCurenta = Math.min(paginaCurenta, nrPagini);
        const paginaAfisata = afisate.slice((paginaCurenta - 1) * CEAIURI_PE_PAGINA, paginaCurenta * CEAIURI_PE_PAGINA);
        for (const articol of articole) {
            articol.hidden = !paginaAfisata.includes(articol);
        }

        // Bonusul 3: numărul ceaiurilor găsite și mesajul când nu e niciunul.
        document.getElementById("numar-ceaiuri").textContent =
            `Se afișează ${numarCeaiuri(afisate.length)}${nrPagini > 1 ? `, pe ${nrPagini} pagini` : ""}.`;
        document.getElementById("fara-ceaiuri").hidden = afisate.length > 0;

        deseneazaPaginarea(nrPagini);
    }

    // Bonusul 5: câte un buton pentru fiecare pagină, de la 1 la ⌈N / K⌉.
    function deseneazaPaginarea(nrPagini) {
        const paginare = document.getElementById("paginare");
        paginare.replaceChildren();
        if (nrPagini < 2) {
            return;
        }
        for (let pagina = 1; pagina <= nrPagini; pagina++) {
            const element = document.createElement("li");
            element.className = "page-item" + (pagina === paginaCurenta ? " active" : "");
            const buton = document.createElement("button");
            buton.type = "button";
            buton.className = "page-link";
            buton.textContent = pagina;
            buton.setAttribute("aria-label", `Pagina ${pagina}`);
            if (pagina === paginaCurenta) {
                buton.setAttribute("aria-current", "page");
            }
            buton.addEventListener("click", () => {
                paginaCurenta = pagina;
                actualizeazaAfisarea();
                document.getElementById("numar-ceaiuri").scrollIntoView({ block: "start" });
            });
            element.append(buton);
            paginare.append(element);
        }
    }

    // ---------- Sortarea după două chei ----------
    function sorteaza(sens) {
        // Sortarea verifică și filtrele (textul și textarea-ul), ca filtrarea și calculul; toate inputurile greșite se marchează.
        if (![validari.chei(), filtreleSuntValide()].every(Boolean)) {
            return;
        }
        const prima = COMPARATII[selectCheie1.value];
        const aDoua = COMPARATII[selectCheie2.value];
        const sortate = [...lista.children].sort((a, b) => sens * (prima(a, b) || aDoua(a, b)));
        lista.append(...sortate);
        for (const articol of articole) {
            delete articol.dataset.ascunsTemporar;
        }
        paginaCurenta = 1;
        actualizeazaAfisarea();
    }

    // ---------- Calculul: prețul mediu al ceaiurilor afișate ----------
    function calculeaza() {
        if (!filtreleSuntValide()) {
            return;
        }
        const afisate = ceaiuriAfisate();
        const preturi = afisate.map((articol) => Number(articol.dataset.pret));
        const rezultat = document.createElement("div");
        rezultat.id = "rezultat-calcul";
        rezultat.setAttribute("role", "status");
        rezultat.textContent = preturi.length === 0
            ? "Nu există ceaiuri afișate pentru calcul."
            : `Prețul mediu pentru ${numarCeaiuri(preturi.length)}: ${formatPret(preturi.reduce((s, p) => s + p, 0) / preturi.length)}`
                + ` (între ${formatPret(Math.min(...preturi))} și ${formatPret(Math.max(...preturi))}).`;
        document.getElementById("rezultat-calcul")?.remove();
        document.body.append(rezultat);
        setTimeout(() => rezultat.remove(), SECUNDE_REZULTAT_CALCUL * 1000);
    }

    // ---------- Resetarea ----------
    function reseteaza() {
        if (!confirm("Sigur vreți să resetați filtrele? Se afișează din nou toate ceaiurile, în ordinea inițială.")) {
            return;
        }
        inputNume.value = "";
        inputPret.value = inputPret.max;
        valoarePret.textContent = `(${inputPret.value})`;
        inputForma.value = "";
        selectBio.value = "oricare";
        for (const optiune of selectOrigine.options) {
            optiune.selected = false;
        }
        textareaDescriere.value = "";
        for (const checkbox of checkboxuriArome) {
            checkbox.checked = false;
            document.getElementById(`aroma-${checkbox.value}-are`).checked = true;
        }
        selectCheie1.value = "raport";
        selectCheie2.value = "forma";
        for (const input of [inputNume, inputForma, textareaDescriere, selectCheie2]) {
            marcheaza(input, true);
        }
        lista.append(...ordineInitiala);
        for (const articol of articole) {
            articol.dataset.potrivit = "da";
            delete articol.dataset.ascunsTemporar;
            seteazaPastrat(articol, false);
        }
        paginaCurenta = 1;
        actualizeazaAfisarea();
    }

    // ---------- Bonusul 6: păstrare, ascundere temporară, ascundere în fila curentă ----------
    function seteazaPastrat(articol, pastrat) {
        articol.classList.toggle("pastrat", pastrat);
        const buton = articol.querySelector(".buton-pastreaza");
        buton.setAttribute("aria-pressed", String(pastrat));
        buton.classList.toggle("active", pastrat);
        buton.querySelector("i").className = pastrat ? "bi bi-pin-angle-fill" : "bi bi-pin-angle";
    }

    lista.addEventListener("click", (eveniment) => {
        const articol = eveniment.target.closest("article.ceai");
        if (!articol) {
            return;
        }
        if (eveniment.target.closest(".buton-pastreaza")) {
            seteazaPastrat(articol, !articol.classList.contains("pastrat"));
            actualizeazaAfisarea();
        } else if (eveniment.target.closest(".buton-ascunde")) {
            articol.dataset.ascunsTemporar = "da";
            actualizeazaAfisarea();
        } else if (eveniment.target.closest(".buton-sterge")) {
            stergeInFila(articol.dataset.id);
            actualizeazaAfisarea();
        } else if (!eveniment.target.closest("a, button, .actiuni-ceai")) {
            // Modalul se deschide la clic pe ceai, dar nu pe bara cu butoane: acolo, un buton „compară” dezactivat
            // lasă clicul să treacă la învelișul lui.
            deschideModal(articol);
        }
    });

    // ---------- Bonusul 11: modalul cu datele ceaiului ----------
    const modal = document.getElementById("modal-ceai");
    function deschideModal(articol) {
        modal.querySelector(".modal-title").textContent = articol.dataset.nume;
        // Aceeași așezare ca în listă, dar cu toate caracteristicile (din template-ul ceaiului) în locul listei scurte.
        const continut = articol.querySelector(".coloane-ceai").cloneNode(true);
        continut.querySelector("img").loading = "eager";
        continut.querySelector(".caracteristici").replaceWith(articol.querySelector("template.detalii-modal").content.cloneNode(true));
        modal.querySelector(".modal-body").replaceChildren(continut);
        modal.querySelector("#link-modal-ceai").href = `/produs/${articol.dataset.id}`;
        bootstrap.Modal.getOrCreateInstance(modal).show();
    }

    // ---------- Evenimentele ----------
    document.getElementById("filtreaza").addEventListener("click", filtreaza);
    document.getElementById("sorteaza-crescator").addEventListener("click", () => sorteaza(1));
    document.getElementById("sorteaza-descrescator").addEventListener("click", () => sorteaza(-1));
    document.getElementById("calculeaza").addEventListener("click", calculeaza);
    document.getElementById("reseteaza").addEventListener("click", reseteaza);

    inputPret.addEventListener("input", () => {
        valoarePret.textContent = `(${inputPret.value})`;
    });
    // Eticheta textarea-ului redevine normală imediat ce valoarea e corectă.
    textareaDescriere.addEventListener("input", validari.descriere);
    selectCheie1.addEventListener("change", validari.chei);
    selectCheie2.addEventListener("change", validari.chei);

    // Bonusul 4: filtrarea pornește la fiecare schimbare, fără butonul „Filtrează”.
    // Textele și range-ul: la fiecare tastă (input); select-urile și aromele: la change.
    for (const input of [inputNume, inputPret, textareaDescriere]) {
        input.addEventListener("input", filtreaza);
    }
    // Forma (datalist): imediat ce valoarea e goală sau e o formă din listă (aleasă cu mouse-ul sau scrisă complet).
    // O formă scrisă pe jumătate se verifică abia la change (Enter sau ieșirea din câmp), ca să nu fie marcată greșită la fiecare tastă.
    inputForma.addEventListener("input", () => {
        const forma = normalizeaza(inputForma.value);
        if (forma === "" || formePosibile.includes(forma)) {
            filtreaza();
        }
    });
    for (const input of [inputForma, selectBio, selectOrigine, ...document.querySelectorAll('.arome input')]) {
        input.addEventListener("change", filtreaza);
    }

    // Unele browsere păstrează valorile inputurilor la reîncărcarea paginii; lista pornește filtrată după ele.
    filtreaza();
});
