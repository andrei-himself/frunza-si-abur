const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");
const sharp = require("sharp");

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
    obGalerie: null,
    folderScss: path.join(__dirname, "resurse", "scss"),
    folderCss: path.join(__dirname, "resurse", "css"),
    folderBackup: path.join(__dirname, "backup"),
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

// ---------- Compilarea automată a fișierelor SCSS ----------
/**
 * Compilează un fișier SCSS în CSS. Căile relative se consideră față de folderScss, respectiv folderCss.
 * Fără cale CSS, rezultatul primește numele fișierului SCSS cu extensia .css.
 * Înainte de suprascriere, CSS-ul vechi e copiat în backup/resurse/css, cu momentul copierii în nume.
 */
function compileazaScss(caleScss, caleCss) {
    if (!path.isAbsolute(caleScss)) {
        caleScss = path.join(obGlobal.folderScss, caleScss);
    }
    if (!caleCss) {
        // path.parse separă doar ultima extensie, deci merge și pentru „stil.frumos.scss” → „stil.frumos”.
        caleCss = path.parse(caleScss).name + ".css";
    }
    if (!path.isAbsolute(caleCss)) {
        caleCss = path.join(obGlobal.folderCss, caleCss);
    }

    const folderBackupCss = path.join(obGlobal.folderBackup, "resurse", "css");
    if (!fs.existsSync(folderBackupCss)) {
        fs.mkdirSync(folderBackupCss, { recursive: true });
    }
    if (fs.existsSync(caleCss)) {
        const { name, ext } = path.parse(caleCss);
        try {
            fs.copyFileSync(caleCss, path.join(folderBackupCss, `${name}_${Date.now()}${ext}`));
        } catch (eroare) {
            console.error(`Nu am putut copia ${caleCss} în backup:`, eroare.message);
        }
    }

    try {
        const rezultat = sass.compile(caleScss, {
            loadPaths: [path.join(__dirname, "node_modules")],
            // Bootstrap 5 folosește încă @import și funcții SASS vechi: avertismentele lui nu ne privesc.
            quietDeps: true,
            silenceDeprecations: ["import"],
        });
        fs.writeFileSync(caleCss, rezultat.css);
        console.log("Compilat:", path.relative(__dirname, caleScss), "->", path.relative(__dirname, caleCss));
    } catch (eroare) {
        console.error(`Eroare la compilarea ${caleScss}:\n${eroare.message}`);
    }
}

// Fișierele care încep cu „_” sunt parțiale SASS: nu se compilează singure, ci prin fișierele care le folosesc.
function compileazaToateScss() {
    for (const numeFisier of fs.readdirSync(obGlobal.folderScss)) {
        if (path.extname(numeFisier) === ".scss" && !numeFisier.startsWith("_")) {
            compileazaScss(numeFisier);
        }
    }
}

// fs.watch poate semnala aceeași salvare de mai multe ori, deci compilarea pornește după o scurtă pauză.
const temporizatoare = new Map();
function urmaresteScss() {
    fs.watch(obGlobal.folderScss, (eveniment, numeFisier) => {
        if (!numeFisier || path.extname(numeFisier) !== ".scss") {
            return;
        }
        clearTimeout(temporizatoare.get(numeFisier));
        temporizatoare.set(numeFisier, setTimeout(() => {
            if (!fs.existsSync(path.join(obGlobal.folderScss, numeFisier))) {
                return; // fișier șters sau redenumit
            }
            if (numeFisier.startsWith("_")) {
                compileazaToateScss(); // un parțial poate fi folosit de oricare fișier
            } else {
                compileazaScss(numeFisier);
            }
        }, 150));
    });
}

// ---------- Galeriile (resurse/json/galerie.json) ----------
const ZILE_SAPTAMANII = ["luni", "marti", "miercuri", "joi", "vineri", "sambata", "duminica"];
const NUME_ZILE = { luni: "luni", marti: "marți", miercuri: "miercuri", joi: "joi", vineri: "vineri", sambata: "sâmbătă", duminica: "duminică" };
// Lățimea imaginilor generate pentru ecranele medii și mici (imaginile originale au 480×360).
const DIMENSIUNI_GALERIE = { mediu: 400, mic: 360 };

function initGalerie() {
    const continut = fs.readFileSync(path.join(__dirname, "resurse", "json", "galerie.json"), "utf-8");
    obGlobal.obGalerie = JSON.parse(continut);
    verificaGalerie();
}

// Verifică la pornire că datele din JSON corespund fișierelor de pe disc.
function verificaGalerie() {
    const galerie = obGlobal.obGalerie;
    const folderGalerie = path.join(__dirname, galerie.cale_galerie);
    if (!fs.existsSync(folderGalerie)) {
        console.error(`Galerie: folderul indicat de "cale_galerie" ("${galerie.cale_galerie}") nu există.`
            + ` Am căutat la ${folderGalerie}. Corectați "cale_galerie" în resurse/json/galerie.json sau creați folderul.`);
        return;
    }
    galerie.imagini.forEach((imagine, index) => {
        if (!fs.existsSync(path.join(folderGalerie, imagine.fisier_imagine))) {
            console.error(`Galerie: imaginea "${imagine.fisier_imagine}" („${imagine.nume_poza}”, poziția ${index}`
                + ` din vectorul "imagini") nu există în ${folderGalerie}. Adăugați fișierul sau corectați "fisier_imagine".`);
        }
    });
}

// Ziua din săptămână în română, fără diacritice, ca în JSON. getDay() începe cu duminica (0).
function ziuaSaptamanii(data) {
    return ZILE_SAPTAMANII[(data.getDay() + 6) % 7];
}

// Imaginile din ziua dată (intervale închise; un interval ca ["vineri", "luni"] trece peste duminică),
// trunchiate la un număr par, ca forma în zig-zag a galeriei să rămână completă.
// Imaginile al căror fișier lipsește (semnalate la pornire de verificaGalerie) sunt sărite.
function imaginiPentruZi(zi) {
    const indexZi = ZILE_SAPTAMANII.indexOf(zi);
    const folderGalerie = path.join(__dirname, obGlobal.obGalerie.cale_galerie);
    const potrivite = obGlobal.obGalerie.imagini.filter((imagine) =>
        fs.existsSync(path.join(folderGalerie, imagine.fisier_imagine)) &&
        imagine.intervale_zile.some(([inceput, sfarsit]) => {
            const a = ZILE_SAPTAMANII.indexOf(inceput);
            const b = ZILE_SAPTAMANII.indexOf(sfarsit);
            return a <= b ? a <= indexZi && indexZi <= b : indexZi >= a || indexZi <= b;
        }));
    return potrivite.slice(0, potrivite.length - (potrivite.length % 2));
}

// Datele unei imagini pentru template: căile celor trei variante și textele.
function dateImagine(imagine) {
    const cale = (varianta) => path.join("/", obGlobal.obGalerie.cale_galerie, varianta, imagine.fisier_imagine);
    return {
        ...imagine,
        cale_mare: cale(""),
        cale_mediu: cale("mediu"),
        cale_mic: cale("mic"),
        alt: imagine.continut_alternativ || imagine.nume_poza,
    };
}

// Generează cu sharp variantele mai mici ale imaginilor, doar dacă nu există deja.
async function pregatesteImagini(imagini) {
    const folderGalerie = path.join(__dirname, obGlobal.obGalerie.cale_galerie);
    for (const [varianta, latime] of Object.entries(DIMENSIUNI_GALERIE)) {
        const folderVarianta = path.join(folderGalerie, varianta);
        if (!fs.existsSync(folderVarianta)) {
            fs.mkdirSync(folderVarianta, { recursive: true });
        }
        for (const imagine of imagini) {
            const caleNoua = path.join(folderVarianta, imagine.fisier_imagine);
            if (!fs.existsSync(caleNoua)) {
                await sharp(path.join(folderGalerie, imagine.fisier_imagine)).resize({ width: latime }).toFile(caleNoua);
            }
        }
    }
}

// Galeria statică pentru ziua curentă. Parametrul ?zi=... (de exemplu ?zi=sambata) simulează altă zi, pentru testare.
async function galerieStatica(req) {
    const ziCeruta = req.query.zi;
    const zi = ZILE_SAPTAMANII.includes(ziCeruta) ? ziCeruta : ziuaSaptamanii(new Date());
    const imagini = imaginiPentruZi(zi);
    await pregatesteImagini(imagini);
    return { zi, numeZi: NUME_ZILE[zi], imagini: imagini.map(dateImagine) };
}

// Galeria animată: un număr aleator de imagini consecutive (3, 6, 9, 12 sau 15), de la un offset aleator.
// CSS-ul ei e compilat din SASS pentru exact acest număr de imagini.
function galerieAnimata() {
    const toate = obGlobal.obGalerie.imagini;
    const variante = [3, 6, 9, 12, 15].filter((n) => n <= toate.length);
    const nrImagini = variante[Math.floor(Math.random() * variante.length)];
    const offset = Math.floor(Math.random() * (toate.length - nrImagini + 1));

    const folderGenerat = path.join(obGlobal.folderCss, "generat");
    if (!fs.existsSync(folderGenerat)) {
        fs.mkdirSync(folderGenerat, { recursive: true });
    }
    const numeCss = `galerie-animata-${nrImagini}.css`;
    const rezultat = sass.compileString(`@use "galerie-animata" with ($nr-imagini: ${nrImagini});`, {
        loadPaths: [obGlobal.folderScss],
    });
    fs.writeFileSync(path.join(folderGenerat, numeCss), rezultat.css);

    return {
        imagini: toate.slice(offset, offset + nrImagini).map(dateImagine),
        css: path.join("/resurse", "css", "generat", numeCss),
    };
}

// ---------- Pornirea ----------
initErori();
initGalerie();
compileazaToateScss();
urmaresteScss();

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

app.get(["/", "/index", "/home"], async (req, res) => {
    res.render("pagini/index", { galerie: await galerieStatica(req) });
});

app.get("/galerie", async (req, res) => {
    res.render("pagini/galerie", { galerie: await galerieStatica(req) });
});

app.get("/galerie-animata", (req, res) => {
    res.render("pagini/galerie-animata", { galerieAnimata: galerieAnimata() });
});

// Ruta generală: /pagina randează views/pagini/pagina.ejs. Trebuie să fie ultima.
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
