// Compararea a două ceaiuri (bonusul 20), pe pagina de produse și pe pagina fiecărui ceai.
// Lista de comparat stă în localStorage: rămâne la reîncărcare și după închiderea browserului.
// Dacă timp de o zi nu s-a apăsat niciun buton „compară”, lista se golește și containerul dispare.
const CHEIE_COMPARARE = "comparare-ceaiuri";
const ORE_PASTRARE_COMPARARE = 24;
const MESAJ_LISTA_PLINA = "ștergeți un produs din lista de comparare";

function citesteComparare() {
    try {
        const date = JSON.parse(localStorage.getItem(CHEIE_COMPARARE));
        if (date && Date.now() - date.ultimulClick < ORE_PASTRARE_COMPARARE * 60 * 60 * 1000) {
            return date;
        }
        localStorage.removeItem(CHEIE_COMPARARE);
    } catch {
        // localStorage blocat sau conținut stricat: pornim cu lista goală.
    }
    return { ceaiuri: [], ultimulClick: 0 };
}

function salveazaComparare(date) {
    try {
        if (date.ceaiuri.length) {
            localStorage.setItem(CHEIE_COMPARARE, JSON.stringify(date));
        } else {
            localStorage.removeItem(CHEIE_COMPARARE);
        }
    } catch {
        // Fără localStorage, lista rămâne doar pe pagina curentă.
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const butoane = [...document.querySelectorAll(".buton-compara")];
    let date = citesteComparare();

    function deseneaza() {
        let container = document.getElementById("container-comparare");
        if (date.ceaiuri.length === 0) {
            container?.remove();
        } else {
            if (!container) {
                container = document.createElement("aside");
                container.id = "container-comparare";
                container.setAttribute("aria-labelledby", "titlu-comparare");
                document.body.append(container);
            }
            const titlu = document.createElement("h2");
            titlu.id = "titlu-comparare";
            titlu.textContent = "De comparat";
            const lista = document.createElement("ul");
            for (const ceai of date.ceaiuri) {
                const element = document.createElement("li");
                const nume = document.createElement("span");
                nume.textContent = ceai.nume;
                const sterge = document.createElement("button");
                sterge.type = "button";
                sterge.className = "btn btn-sm btn-outline-secondary";
                sterge.title = `Scoate ${ceai.nume} din comparare`;
                sterge.setAttribute("aria-label", sterge.title);
                sterge.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';
                sterge.addEventListener("click", () => {
                    date.ceaiuri = date.ceaiuri.filter((c) => c.id !== ceai.id);
                    salveazaComparare(date);
                    deseneaza();
                });
                element.append(nume, sterge);
                lista.append(element);
            }
            container.replaceChildren(titlu, lista);
            if (date.ceaiuri.length === 2) {
                const afiseaza = document.createElement("button");
                afiseaza.type = "button";
                afiseaza.className = "btn btn-primary btn-sm";
                afiseaza.textContent = "afișează";
                afiseaza.addEventListener("click", () => {
                    const [primul, alDoilea] = date.ceaiuri;
                    // Fereastra nouă primește dimensiunile, deci browserul o deschide separat, nu ca filă.
                    window.open(`/comparare?id=${primul.id}&id=${alDoilea.id}`, "comparare-ceaiuri", "width=900,height=720");
                });
                container.append(afiseaza);
            }
        }

        // Cu două ceaiuri în listă, toate butoanele „compară” se dezactivează. Un buton dezactivat nu primește
        // evenimentele mouse-ului (Bootstrap îi pune pointer-events: none), deci mesajul stă pe învelișul lui.
        const plin = date.ceaiuri.length >= 2;
        for (const buton of butoane) {
            const dejaAles = date.ceaiuri.some((ceai) => ceai.id === buton.dataset.id);
            buton.disabled = plin || dejaAles;
            buton.parentElement.title = plin ? MESAJ_LISTA_PLINA : dejaAles ? "Ceaiul e deja în lista de comparare" : "";
        }
    }

    for (const buton of butoane) {
        buton.addEventListener("click", () => {
            date = citesteComparare();
            if (date.ceaiuri.length < 2 && !date.ceaiuri.some((ceai) => ceai.id === buton.dataset.id)) {
                date.ceaiuri.push({ id: buton.dataset.id, nume: buton.dataset.nume });
            }
            date.ultimulClick = Date.now();
            salveazaComparare(date);
            deseneaza();
        });
    }

    deseneaza();
    // O pagină lăsată deschisă află și ea de expirarea listei (o zi fără click pe „compară”): verificarea se repetă în fiecare minut.
    // Containerul se redesenează doar dacă lista s-a schimbat, ca să nu piardă focusul tastaturii la fiecare minut.
    setInterval(() => {
        const curente = citesteComparare();
        if (JSON.stringify(curente.ceaiuri) !== JSON.stringify(date.ceaiuri)) {
            date = curente;
            deseneaza();
        }
    }, 60 * 1000);
});
