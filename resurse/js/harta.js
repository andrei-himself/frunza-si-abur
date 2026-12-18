// Harta de imagine din „Planul ceainăriei” (bonusul 15). Imaginea se redimensionează cu CSS (width: 100%),
// iar aici coordonatele zonelor se recalculează în aceeași proporție, ca fiecare zonă să rămână peste desenul ei.
window.addEventListener("DOMContentLoaded", () => {
    const imagine = document.querySelector('img[usemap="#harta-ceainarie"]');
    if (!imagine) {
        return;
    }
    const zone = [...document.querySelectorAll('map[name="harta-ceainarie"] area')];
    // Coordonatele din HTML sunt pentru lățimea originală a imaginii (atributul width).
    const latimeOriginala = Number(imagine.getAttribute("width"));
    for (const zona of zone) {
        zona.dataset.coordonate = zona.coords;
    }

    function scaleaza() {
        const factor = imagine.clientWidth / latimeOriginala;
        for (const zona of zone) {
            zona.coords = zona.dataset.coordonate.split(",").map((c) => Math.round(Number(c) * factor)).join(",");
        }
    }

    // ResizeObserver anunță fiecare schimbare a mărimii imaginii: la încărcare și la redimensionarea ferestrei.
    new ResizeObserver(scaleaza).observe(imagine);
});
