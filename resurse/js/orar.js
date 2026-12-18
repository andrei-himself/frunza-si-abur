// Orarul (bonusul 19): butonul din footer îl deschide pe orice pagină; se închide din buton, cu Escape
// sau singur, după SECUNDE_AFISARE secunde. Ziua de azi e marcată, iar sub tabel apare dacă suntem deschiși acum.
const SECUNDE_AFISARE = 30;

function minuteDinOra(ora) {
    const [ore, minute] = ora.split(":").map(Number);
    return ore * 60 + minute;
}

window.addEventListener("DOMContentLoaded", () => {
    const orar = document.getElementById("orar");
    const buton = document.getElementById("buton-orar");
    if (!orar || !buton) {
        return;
    }
    const stare = orar.querySelector(".stare-orar");
    let temporizator;

    function actualizeaza() {
        const acum = new Date();
        // În orar.json zilele încep cu luni; getDay() începe cu duminica (0).
        const indexZi = (acum.getDay() + 6) % 7;
        const minuteAcum = acum.getHours() * 60 + acum.getMinutes();
        let randAzi = null;
        for (const rand of orar.querySelectorAll("tbody tr")) {
            const esteAzi = Number(rand.dataset.zi) === indexZi;
            rand.classList.toggle("azi", esteAzi);
            if (esteAzi) {
                randAzi = rand;
            }
        }
        const { deschidere, inchidere } = randAzi?.dataset ?? {};
        const deschis = Boolean(deschidere) && minuteDinOra(deschidere) <= minuteAcum && minuteAcum < minuteDinOra(inchidere);
        stare.textContent = deschis ? `Acum suntem deschiși, până la ${inchidere}.` : "Acum suntem închiși.";
        stare.classList.toggle("deschis", deschis);
    }

    function inchide() {
        clearTimeout(temporizator);
        orar.hidden = true;
        buton.setAttribute("aria-expanded", "false");
    }

    function deschide() {
        actualizeaza();
        orar.hidden = false;
        buton.setAttribute("aria-expanded", "true");
        temporizator = setTimeout(inchide, SECUNDE_AFISARE * 1000);
    }

    buton.addEventListener("click", () => (orar.hidden ? deschide() : inchide()));
    orar.querySelector(".btn-close").addEventListener("click", inchide);
    document.addEventListener("keydown", (eveniment) => {
        if (eveniment.key === "Escape" && !orar.hidden) {
            inchide();
        }
    });
});
