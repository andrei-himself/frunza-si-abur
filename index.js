const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
// Portul implicit e 8080; altul se poate da din linia de comandă: PORT=8081 npm start
const PORT = process.env.PORT || 8080;

// __dirname: folderul în care se află index.js; __filename: calea completă a fișierului;
// process.cwd(): folderul din care a fost pornit procesul. Primele două nu depind de locul
// din care rulăm comanda; cwd diferă dacă pornim serverul din alt folder (node project/index.js).
console.log("Folderul fișierului index.js (__dirname):", __dirname);
console.log("Calea fișierului (__filename):", __filename);
console.log("Folderul curent de lucru (process.cwd()):", process.cwd());

const obGlobal = {
    obErori: null,
};

// ---------- Folderele generate de aplicație ----------
const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];
for (const folder of vect_foldere) {
    const caleFolder = path.join(__dirname, folder);
    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder, { recursive: true });
        console.log("Am creat folderul", caleFolder);
    }
}

// ---------- Erorile (resurse/json/erori.json) ----------
function initErori() {
    const continut = fs.readFileSync(path.join(__dirname, "resurse", "json", "erori.json"), "utf-8");
    const erori = JSON.parse(continut);
    // Imaginile din JSON sunt relative la cale_baza; în memorie păstrăm calea absolută (URL-ul imaginii).
    erori.eroare_default.imagine = path.join(erori.cale_baza, erori.eroare_default.imagine);
    for (const eroare of erori.info_erori) {
        eroare.imagine = path.join(erori.cale_baza, eroare.imagine);
    }
    obGlobal.obErori = erori;
}

/**
 * Afișează pagina de eroare. Titlul, textul și imaginea primite ca argumente au prioritate
 * față de cele din JSON; fără identificator (sau cu unul necunoscut) se folosește eroarea implicită.
 */
function afisareEroare(res, identificator, titlu, text, imagine) {
    const eroare = obGlobal.obErori.info_erori.find((e) => e.identificator === identificator);
    const date = eroare || obGlobal.obErori.eroare_default;
    if (eroare && eroare.status) {
        res.status(eroare.identificator);
    }
    res.render("pagini/eroare", {
        titlu: titlu || date.titlu,
        text: text || date.text,
        imagine: imagine || date.imagine,
    });
}

// ---------- Pornirea ----------
initErori();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// IP-ul vizitatorului e disponibil în toate paginile (zona „Datele tale”).
app.use((req, res, next) => {
    res.locals.ip = req.ip;
    next();
});

app.get("/favicon.ico", (req, res) => {
    res.sendFile(path.join(__dirname, "resurse", "ico", "favicon.ico"));
});

// Fișierele .ejs sunt șabloane de server: nu se trimit niciodată clientului.
app.get(/\.ejs$/, (req, res) => {
    afisareEroare(res, 400);
});

// O cale din /resurse fără fișier (un folder) nu se listează.
app.get(/^\/resurse(\/[\w-]+)*\/?$/, (req, res) => {
    afisareEroare(res, 403);
});

app.use("/resurse", express.static(path.join(__dirname, "resurse")));

// Un fișier cerut din /resurse care nu există: 404 (altfel ar ajunge la ruta generală a paginilor).
app.use("/resurse", (req, res) => {
    afisareEroare(res, 404);
});

app.get(["/", "/index", "/home"], (req, res) => {
    res.render("pagini/index");
});

// În Express 5, caracterul * trebuie să aibă un nume: /*pagina.
const PAGINI_INTERNE = ["eroare"];
app.get("/*pagina", (req, res) => {
    const caleView = path.join("pagini", ...req.params.pagina);
    // path.join rezolvă „..”: o cale care iese din views/pagini nu e o pagină. Paginile nu au extensie
    // (/despre, nu /despre.html), iar cele interne, ca template-ul erorilor, nu se cer direct.
    if (!caleView.startsWith("pagini" + path.sep) || path.extname(caleView)
        || PAGINI_INTERNE.includes(path.basename(caleView))) {
        afisareEroare(res, 404);
        return;
    }
    res.render(caleView, function (eroare, rezultatRandare) {
        if (eroare) {
            if (eroare.message.startsWith("Failed to lookup view")) {
                afisareEroare(res, 404);
            } else {
                console.error(eroare);
                afisareEroare(res);
            }
        } else {
            res.send(rezultatRandare);
        }
    });
});

// Orice eroare neprinsă dintr-o rută ajunge aici și se afișează cu pagina de eroare generală.
app.use((eroare, req, res, next) => {
    console.error(eroare);
    afisareEroare(res);
});

app.listen(PORT, () => {
    console.log(`Serverul ascultă pe http://localhost:${PORT}`);
});
