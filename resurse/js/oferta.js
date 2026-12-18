// Oferta de pe prima pagină (bonusul 12): temporizatorul arată în fiecare secundă cât mai durează oferta.
// În ultimele SECUNDE_FINAL secunde își schimbă stilul; la expirare oferta dispare,
// iar pagina cere serverului oferta nouă (serverul o generează imediat după expirarea celei vechi).
const SECUNDE_FINAL = 10;

function douaCifre(numar) {
    return String(numar).padStart(2, "0");
}

window.addEventListener("DOMContentLoaded", () => {
    const caseta = document.getElementById("oferta");
    if (!caseta) {
        return;
    }
    const temporizator = caseta.querySelector(".temporizator");
    let incepere = caseta.dataset.incepere;
    let finalizare = caseta.dataset.finalizare ? new Date(caseta.dataset.finalizare) : null;

    function actualizeaza() {
        if (!finalizare) {
            return;
        }
        const ramas = Math.max(0, Math.ceil((finalizare - Date.now()) / 1000));
        const ore = Math.floor(ramas / 3600);
        const minute = Math.floor((ramas % 3600) / 60);
        const secunde = ramas % 60;
        temporizator.textContent = `${douaCifre(ore)}:${douaCifre(minute)}:${douaCifre(secunde)}`;
        temporizator.dateTime = `PT${ore}H${minute}M${secunde}S`;
        caseta.classList.toggle("ultimele-secunde", ramas <= SECUNDE_FINAL);
        if (ramas === 0) {
            caseta.hidden = true;
            finalizare = null;
            cereOfertaNoua(1000);
        }
    }

    function arata(oferta) {
        incepere = oferta["data-incepere"];
        finalizare = new Date(oferta["data-finalizare"]);
        caseta.querySelector(".reducere-oferta").textContent = `-${oferta.reducere}%`;
        const link = caseta.querySelector(".categorie-oferta");
        link.textContent = oferta.categorie;
        link.href = `/produse?categorie=${encodeURIComponent(oferta.categorie)}`;
        caseta.hidden = false;
        actualizeaza();
    }

    // Reîncearcă până primește o ofertă nouă (sau, dacă baza de date nu răspunde, până pornește).
    async function cereOfertaNoua(pauza) {
        try {
            const { oferta } = await (await fetch("/api/oferta")).json();
            if (oferta && oferta["data-incepere"] !== incepere && new Date(oferta["data-finalizare"]) > Date.now()) {
                arata(oferta);
                return;
            }
        } catch {
            // Serverul nu răspunde: încercăm din nou.
        }
        setTimeout(() => cereOfertaNoua(pauza), pauza);
    }

    if (!finalizare) {
        cereOfertaNoua(10 * 1000);
    }
    actualizeaza();
    setInterval(actualizeaza, 1000);
});
