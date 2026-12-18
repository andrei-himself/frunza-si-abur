const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");
const sharp = require("sharp");
const pg = require("pg");

// Configurarea locală (numele bazei, utilizatorul, parola) stă în .env, care nu se publică; modelul e .env.exemplu.
// process.loadEnvFile pune variabilele din fișier în process.env.
try {
    process.loadEnvFile(path.join(__dirname, ".env"));
} catch {
    console.warn("Lipsește fișierul .env: copiați .env.exemplu în .env (vezi README), altfel baza de date nu e accesibilă.");
}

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
    categorii: null,
    oferte: null,
    orar: null,
    imaginiProduse: null,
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

// ---------- Baza de date (PostgreSQL) ----------
// NUMERIC (1700) vine implicit ca text, ca să nu piardă zecimale; prețurile au două zecimale, deci le citim ca numere.
pg.types.setTypeParser(1700, parseFloat);
// DATE (1082) rămâne textul „AAAA-LL-ZZ”: convertit în Date ar primi ora și fusul orar al serverului.
pg.types.setTypeParser(1082, (valoare) => valoare);

// Pool-ul deschide conexiunile la nevoie: serverul pornește și când baza e oprită,
// iar paginile de produse merg imediat ce baza pornește (npm run bd:pornire).
const pool = new pg.Pool({
    host: "localhost",
    port: Number(process.env.BD_PORT) || 5432,
    database: process.env.BD_NUME || "frunza_si_abur",
    user: process.env.BD_UTILIZATOR || "frunza_web",
    password: process.env.BD_PAROLA,
    connectionTimeoutMillis: 3000,
});
// O conexiune nefolosită se poate închide (de exemplu, la oprirea bazei): fără acest handler, procesul s-ar opri.
pool.on("error", (eroare) => console.error("Baza de date:", mesajEroare(eroare)));

// Când baza e oprită, eroarea de conexiune are doar codul (ECONNREFUSED), fără mesaj.
function mesajEroare(eroare) {
    return eroare.message || eroare.code || String(eroare);
}

/** Ce poate face cine pornește serverul: baza e oprită sau datele de conectare din .env sunt greșite. */
function indiciuEroareBd(eroare) {
    // 28P01: parolă greșită; 28000: utilizator fără drept de conectare; 3D000: baza nu există.
    if (["28P01", "28000", "3D000"].includes(eroare.code)) {
        return "Verificați BD_NUME, BD_UTILIZATOR și BD_PAROLA din fișierul .env.";
    }
    return "Verificați că baza e pornită: npm run bd:pornire";
}

/** Valorile unei enumerații din baza de date, în ordinea din CREATE TYPE. */
async function valoriEnum(tip) {
    // Numele tipului nu poate fi parametru ($1); vine doar din lista de mai jos, nu de la utilizator.
    if (!["categorie_ceai", "forma_ceai", "tara_origine"].includes(tip)) {
        throw new Error(`Enumerație necunoscută: ${tip}`);
    }
    const rezultat = await pool.query(`SELECT unnest(enum_range(NULL::${tip}))::text AS valoare`);
    return rezultat.rows.map((rand) => rand.valoare);
}

/**
 * Categoriile mari (enumerația categorie_ceai), pentru meniu și pentru oferte. Se citesc o singură dată;
 * dacă baza nu răspunde, întoarce un vector gol și reîncearcă la următoarea cerere.
 */
async function categoriiCeai() {
    if (!obGlobal.categorii) {
        try {
            obGlobal.categorii = await valoriEnum("categorie_ceai");
        } catch (eroare) {
            console.error("Nu am putut citi categoriile din baza de date:", mesajEroare(eroare), "\n" + indiciuEroareBd(eroare));
            return [];
        }
    }
    return obGlobal.categorii;
}

// Etichetele coloanelor (COMMENT ON COLUMN din bd/01-ceaiuri.sql), folosite pentru label-urile filtrelor.
async function eticheteColoane() {
    const rezultat = await pool.query(`
        SELECT attname AS coloana, col_description(attrelid, attnum) AS eticheta
        FROM pg_attribute
        WHERE attrelid = 'ceaiuri'::regclass AND attnum > 0 AND NOT attisdropped`);
    return Object.fromEntries(rezultat.rows.map((rand) => [rand.coloana, rand.eticheta]));
}

/**
 * Datele pentru inputurile de filtrare, toate din baza de date (bonusul 1):
 * etichetele, limitele prețului, lungimea maximă a textelor și valorile posibile ale fiecărui filtru.
 */
async function dateFiltre() {
    const [etichete, limite, forme, origini, arome, bio] = await Promise.all([
        eticheteColoane(),
        pool.query(`SELECT floor(min(pret))::int AS pret_min, ceil(max(pret))::int AS pret_max,
                           max(char_length(nume)) AS lungime_nume, max(char_length(descriere)) AS lungime_descriere,
                           (array_agg(nume ORDER BY id))[1] AS exemplu_nume
                    FROM ceaiuri`),
        valoriEnum("forma_ceai"),
        valoriEnum("tara_origine"),
        pool.query("SELECT DISTINCT unnest(arome) AS aroma FROM ceaiuri ORDER BY aroma"),
        pool.query("SELECT DISTINCT bio FROM ceaiuri ORDER BY bio DESC"),
    ]);
    return {
        etichete,
        ...limite.rows[0],
        forme,
        origini,
        arome: arome.rows.map((rand) => rand.aroma),
        valoriBio: bio.rows.map((rand) => rand.bio),
    };
}

const COLOANE_LISTA = `id, nume, descriere, imagine, categorie::text, forma::text, pret, gramaj, data_adaugare,
    origine::text, arome, bio`;

// ---------- Formatarea datelor pentru pagini ----------
const LUNI = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];

/** „2025-03-12” → „12 Martie 2025 [Miercuri]”, formatul cerut pentru tagul time. */
function dataRomana(sirData) {
    const [an, luna, zi] = sirData.split("-").map(Number);
    const data = new Date(an, luna - 1, zi);
    return `${zi} ${LUNI[luna - 1]} ${an} [${ZILE[data.getDay()]}]`;
}

function formatPret(pret) {
    return pret.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " lei";
}

/** Secundele de infuzare, ca text: 90 → „1 min 30 s”. */
function formatTimp(secunde) {
    const minute = Math.floor(secunde / 60);
    const rest = secunde % 60;
    return [minute && `${minute} min`, rest && `${rest} s`].filter(Boolean).join(" ");
}

// Funcțiile sunt disponibile în toate template-urile EJS.
Object.assign(app.locals, { dataRomana, formatPret, formatTimp });

/** „5 ceaiuri”, „20 de ceaiuri”: în română se pune „de” când ultimele două cifre fac cel puțin 20 (sau 00). */
function numarSiCuvant(numar, plural) {
    const rest = numar % 100;
    return rest >= 20 || (rest === 0 && numar > 0) ? `${numar} de ${plural}` : `${numar} ${plural}`;
}

/** „un ceai”, „5 ceaiuri”, „20 de ceaiuri”. */
function numarCeaiuri(numar) {
    return numar === 1 ? "un ceai" : numarSiCuvant(numar, "ceaiuri");
}

/** „o zi”, „7 zile”, „90 de zile”. */
function numarZile(numar) {
    return numar === 1 ? "o zi" : numarSiCuvant(numar, "zile");
}
Object.assign(app.locals, { numarCeaiuri, numarZile });

/** Textul fără diacritice (bonusul 7): „Mușețel” → „Musetel”. */
function faraDiacritice(text) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

// ---------- Produse noi (bonusul 18) ----------
// Un ceai e nou dacă a intrat în ofertă în ultimele ZILE_PRODUS_NOU zile (pentru prezentare se poate micșora).
const ZILE_PRODUS_NOU = 90;
function esteNou(sirData) {
    const [an, luna, zi] = sirData.split("-").map(Number);
    const vechime = (Date.now() - new Date(an, luna - 1, zi).getTime()) / (24 * 60 * 60 * 1000);
    return vechime <= ZILE_PRODUS_NOU;
}

// ---------- Ofertele (bonusul 12, resurse/json/oferte.json) ----------
// T: la fiecare INTERVAL_OFERTA_MIN minute se generează o ofertă nouă. Pentru prezentare e 2 minute; pe un site real, o zi (24 * 60).
const INTERVAL_OFERTA_MIN = 2;
// T2: ofertele expirate de mai mult de PASTRARE_OFERTE_MIN minute se șterg din JSON.
const PASTRARE_OFERTE_MIN = 10;
const REDUCERI = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const CALE_OFERTE = path.join(__dirname, "resurse", "json", "oferte.json");

function citesteOferte() {
    if (!fs.existsSync(CALE_OFERTE)) {
        fs.writeFileSync(CALE_OFERTE, JSON.stringify({ oferte: [] }, null, 4) + "\n");
    }
    obGlobal.oferte = JSON.parse(fs.readFileSync(CALE_OFERTE, "utf-8"));
}

/** Prima ofertă din vector, dacă n-a expirat încă; altfel null. */
function ofertaCurenta() {
    const oferta = obGlobal.oferte.oferte[0];
    return oferta && new Date(oferta["data-finalizare"]) > new Date() ? oferta : null;
}

/** Prețul unui ceai cu reducerea ofertei curente, sau null dacă ceaiul nu e în ofertă. */
function pretRedus(ceai) {
    const oferta = ofertaCurenta();
    if (!oferta || oferta.categorie !== ceai.categorie) {
        return null;
    }
    return Math.round(ceai.pret * (100 - oferta.reducere)) / 100;
}

async function genereazaOferta() {
    const categorii = await categoriiCeai();
    if (categorii.length === 0) {
        return false; // baza nu răspunde: reîncercăm mai târziu
    }
    const anterioara = obGlobal.oferte.oferte[0];
    // Două oferte consecutive nu au aceeași categorie.
    const posibile = categorii.filter((categorie) => categorie !== anterioara?.categorie);
    const acum = new Date();
    const oferta = {
        categorie: posibile[Math.floor(Math.random() * posibile.length)],
        "data-incepere": acum.toISOString(),
        "data-finalizare": new Date(acum.getTime() + INTERVAL_OFERTA_MIN * 60 * 1000).toISOString(),
        reducere: REDUCERI[Math.floor(Math.random() * REDUCERI.length)],
    };
    const limita = acum.getTime() - PASTRARE_OFERTE_MIN * 60 * 1000;
    obGlobal.oferte.oferte = [oferta, ...obGlobal.oferte.oferte]
        .filter((o) => new Date(o["data-finalizare"]).getTime() >= limita);
    fs.writeFileSync(CALE_OFERTE, JSON.stringify(obGlobal.oferte, null, 4) + "\n");
    console.log(`Ofertă nouă: -${oferta.reducere}% la categoria ${oferta.categorie}, până la ${oferta["data-finalizare"]}`);
    return true;
}

// Generează o ofertă când cea curentă expiră (și la pornire, dacă nu există una valabilă), apoi se reprogramează.
async function actualizeazaOferta() {
    if (!ofertaCurenta()) {
        await genereazaOferta();
    }
    const curenta = ofertaCurenta();
    const pauza = curenta ? new Date(curenta["data-finalizare"]) - Date.now() + 50 : 10 * 1000;
    setTimeout(actualizeazaOferta, pauza);
}

// ---------- Ștergerea backup-urilor vechi (bonusul 13) ----------
// T: fișierele din backup mai vechi de PASTRARE_BACKUP_MIN minute se șterg; verificarea se repetă la INTERVAL_BACKUP_MIN minute.
const PASTRARE_BACKUP_MIN = 60;
const INTERVAL_BACKUP_MIN = 10;

function stergeBackupVechi(folder = obGlobal.folderBackup) {
    if (!fs.existsSync(folder)) {
        return;
    }
    const limita = Date.now() - PASTRARE_BACKUP_MIN * 60 * 1000;
    for (const intrare of fs.readdirSync(folder, { withFileTypes: true })) {
        const cale = path.join(folder, intrare.name);
        if (intrare.isDirectory()) {
            stergeBackupVechi(cale);
        } else if (fs.statSync(cale).mtimeMs < limita) {
            fs.unlinkSync(cale);
            console.log("Backup vechi șters:", path.relative(__dirname, cale));
        }
    }
}

// ---------- Orarul (bonusul 19, resurse/json/orar.json) ----------
function initOrar() {
    obGlobal.orar = JSON.parse(fs.readFileSync(path.join(__dirname, "resurse", "json", "orar.json"), "utf-8"));
}

// ---------- Imaginile produselor ----------
const FOLDER_PRODUSE = path.join(__dirname, "resurse", "imagini", "produse");

// Textul alternativ și atribuirea (autorul, licența, sursa) fiecărei fotografii, din resurse/json/imagini-produse.json.
function initImaginiProduse() {
    const continut = fs.readFileSync(path.join(__dirname, "resurse", "json", "imagini-produse.json"), "utf-8");
    obGlobal.imaginiProduse = JSON.parse(continut).imagini;
}

/** Toate imaginile unui ceai (bonusul 9): fișierele din folderul imaginii lui principale, în ordinea numelor. */
function imaginiCeai(imaginePrincipala) {
    const folder = path.dirname(imaginePrincipala);
    const caleFolder = path.join(FOLDER_PRODUSE, folder);
    if (!fs.existsSync(caleFolder)) {
        return [];
    }
    return fs.readdirSync(caleFolder)
        .filter((fisier) => [".jpg", ".jpeg", ".png", ".webp"].includes(path.extname(fisier).toLowerCase()))
        .sort()
        .map((fisier) => ({
            cale: `/resurse/imagini/produse/${folder}/${fisier}`,
            // „2-infuzie.jpg” → „infuzie”: tipul imaginii, pentru butoanele caruselului.
            tip: path.parse(fisier).name.replace(/^\d+-/, ""),
            // Alt-ul și atribuirea; o imagine fără date în JSON primește în pagină un alt generic.
            ...obGlobal.imaginiProduse[`${folder}/${fisier}`],
        }));
}

// Descrierea fiecărui tip de imagine, pentru textul alternativ.
const TIPURI_IMAGINI = {
    "frunze-uscate": "frunzele uscate",
    "infuzie": "ceaiul preparat",
    "frunze-umede": "frunzele după infuzare",
    "plantatie": "planta sau grădina de ceai",
    "preparare": "prepararea",
};

/** Adaugă la fiecare ceai datele calculate pentru afișare: oferta, marcajul „nou” și calea imaginii. */
function pregatesteCeai(ceai) {
    return {
        ...ceai,
        pret_redus: pretRedus(ceai),
        nou: esteNou(ceai.data_adaugare),
        cale_imagine: `/resurse/imagini/produse/${ceai.imagine}`,
        alt_imagine: obGlobal.imaginiProduse[ceai.imagine]?.alt ?? `${ceai.nume}: ceaiul uscat, înainte de preparare`,
    };
}

// ---------- Seturile de ceaiuri (bonusul 17) ----------
/** Prețul unui set: suma prețurilor, cu reducerea de min(5, n) × 5%, unde n e numărul de ceaiuri din set. */
function pretSet(ceaiuri) {
    const suma = ceaiuri.reduce((total, ceai) => total + ceai.pret, 0);
    const reducere = Math.min(5, ceaiuri.length) * 5;
    return { suma, reducere, pret: Math.round(suma * (100 - reducere)) / 100 };
}

/** Seturile (toate sau doar cele care conțin ceaiul idCeai), fiecare cu ceaiurile și prețul lui. */
async function seturiCeai(idCeai = null) {
    const rezultat = await pool.query(`
        SELECT s.id, s.nume_set, s.descriere_set,
               json_agg(json_build_object('id', c.id, 'nume', c.nume, 'imagine', c.imagine, 'pret', c.pret) ORDER BY c.nume) AS ceaiuri
        FROM seturi s
        JOIN asociere_set a ON a.id_set = s.id
        JOIN ceaiuri c ON c.id = a.id_produs
        WHERE $1::int IS NULL OR s.id IN (SELECT id_set FROM asociere_set WHERE id_produs = $1)
        GROUP BY s.id
        ORDER BY s.id`, [idCeai]);
    // json_agg întoarce prețul ca număr JSON, deci nu mai trece prin parserul pentru NUMERIC.
    return rezultat.rows.map((set) => ({ ...set, ...pretSet(set.ceaiuri) }));
}

// ---------- Căutarea pe server (bonusul 10) ----------
// Cheile de sortare permise: numele vine de la utilizator, expresia SQL doar din această listă.
const CHEI_SORTARE = {
    raport: { eticheta: "raportul gramaj / preț", sql: "gramaj / pret" },
    forma: { eticheta: "formă", sql: "forma::text" },
    pret: { eticheta: "preț", sql: "pret" },
    nume: { eticheta: "nume", sql: "nume" },
    data: { eticheta: "data intrării în ofertă", sql: "data_adaugare" },
    gramaj: { eticheta: "gramaj", sql: "gramaj" },
};

/** Primul element dacă parametrul e repetat (?nume=a&nume=b), ca să nu ajungă un vector unde așteptăm text. */
function parametruText(valoare) {
    return (Array.isArray(valoare) ? valoare[0] : valoare ?? "").toString().trim();
}

function parametruLista(valoare) {
    return (Array.isArray(valoare) ? valoare : valoare ? [valoare] : []).map(String);
}

/**
 * Filtrează și sortează ceaiurile în SQL, după aceleași reguli ca filtrele din pagina de produse.
 * Toate valorile primite de la utilizator ajung în interogare doar ca parametri ($1, $2...).
 */
async function cautaCeaiuri(cerere, filtre) {
    const conditii = [];
    const valori = [];
    const parametru = (valoare) => {
        valori.push(valoare);
        return `$${valori.length}`;
    };

    // Numele și descrierea se compară fără majuscule și fără diacritice (unaccent în SQL, faraDiacritice aici).
    const nume = faraDiacritice(parametruText(cerere.nume).toLowerCase());
    if (nume) {
        // În LIKE, % și _ sunt caractere speciale: cele scrise de utilizator se caută ca text, cu \ în față.
        const tipar = parametru(`%${nume.replace(/[\\%_]/g, "\\$&")}%`);
        // Acceptă și numele cu cel mult 2 litere greșite (distanța levenshtein).
        conditii.push(`(unaccent(lower(nume)) LIKE ${tipar} OR levenshtein(unaccent(lower(nume)), ${parametru(nume)}) <= 2)`);
    }
    // Din descriere contează doar cuvintele (literele). Fiecare trebuie să fie începutul unui cuvânt din descriere:
    // în expresia regulată, \m marchează începutul unui cuvânt („fum” găsește „fumul”, nu „parfum”).
    const cuvinte = faraDiacritice(parametruText(cerere.descriere).toLowerCase()).split(/[^\p{L}]+/u).filter(Boolean);
    if (cuvinte.length) {
        conditii.push(`unaccent(lower(descriere)) ~ ALL (${parametru(cuvinte.map((c) => `\\m${c}`))}::text[])`);
    }
    const categorie = parametruText(cerere.categorie);
    if (categorie && filtre.categorii.includes(categorie)) {
        conditii.push(`categorie = ${parametru(categorie)}::categorie_ceai`);
    }
    const pretMaxim = Number(parametruText(cerere.pret));
    if (parametruText(cerere.pret) && Number.isFinite(pretMaxim)) {
        conditii.push(`pret <= ${parametru(pretMaxim)}`);
    }
    const forma = parametruText(cerere.forma);
    if (forma && filtre.forme.includes(forma)) {
        conditii.push(`forma = ${parametru(forma)}::forma_ceai`);
    }
    const bio = parametruText(cerere.bio);
    if (bio === "da" || bio === "nu") {
        conditii.push(`bio = ${parametru(bio === "da")}`);
    }
    const origini = parametruLista(cerere.origine).filter((o) => filtre.origini.includes(o));
    if (origini.length) {
        conditii.push(`origine = ANY (${parametru(origini)}::tara_origine[])`);
    }
    // Aromele bifate: fiecare are lângă ea „are” sau „nu are” (parametrul aroma-<nume>).
    const aromeBifate = parametruLista(cerere.arome).filter((a) => filtre.arome.includes(a));
    const are = aromeBifate.filter((a) => parametruText(cerere[`aroma-${a}`]) !== "nu-are");
    const nuAre = aromeBifate.filter((a) => parametruText(cerere[`aroma-${a}`]) === "nu-are");
    if (are.length) {
        conditii.push(`arome @> ${parametru(are)}::varchar[]`);
    }
    if (nuAre.length) {
        conditii.push(`NOT (arome && ${parametru(nuAre)}::varchar[])`);
    }

    const cheie1 = CHEI_SORTARE[parametruText(cerere.cheie1)] ? parametruText(cerere.cheie1) : "raport";
    const cheie2 = CHEI_SORTARE[parametruText(cerere.cheie2)] ? parametruText(cerere.cheie2) : "forma";
    const directie = parametruText(cerere.ordine) === "desc" ? "DESC" : "ASC";

    const rezultat = await pool.query(`
        SELECT ${COLOANE_LISTA} FROM ceaiuri
        ${conditii.length ? "WHERE " + conditii.join(" AND ") : ""}
        ORDER BY ${CHEI_SORTARE[cheie1].sql} ${directie}, ${CHEI_SORTARE[cheie2].sql} ${directie}, id`, valori);
    return { ceaiuri: rezultat.rows.map(pregatesteCeai), cheie1, cheie2, ordine: directie.toLowerCase() };
}

// ---------- Pornirea ----------
initErori();
initGalerie();
initOrar();
initImaginiProduse();
citesteOferte();
compileazaToateScss();
urmaresteScss();
actualizeazaOferta();
stergeBackupVechi();
setInterval(stergeBackupVechi, INTERVAL_BACKUP_MIN * 60 * 1000);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Date disponibile în toate paginile: IP-ul vizitatorului (zona „Datele tale”), categoriile de ceai
// pentru meniul „Produse” (generate din enumerația din baza de date) și orarul (bonusul 19).
app.use(async (req, res, next) => {
    res.locals.ip = req.ip;
    // Cererile de fișiere (CSS, imagini, fonturi) nu așteaptă baza de date: folosesc categoriile deja citite.
    // Altfel, cu baza oprită, fiecare fișier al unei pagini ar încerca o conexiune.
    res.locals.categoriiMeniu = path.extname(req.path) ? obGlobal.categorii ?? [] : await categoriiCeai();
    res.locals.orar = obGlobal.orar;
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

// JavaScript-ul componentelor Bootstrap și fonturile Bootstrap Icons, direct din pachetele instalate cu npm.
app.use("/resurse/biblioteci/bootstrap", express.static(path.join(__dirname, "node_modules", "bootstrap", "dist", "js")));
app.use("/resurse/biblioteci/bootstrap-icons", express.static(path.join(__dirname, "node_modules", "bootstrap-icons", "font")));

app.use("/resurse", express.static(path.join(__dirname, "resurse")));

// Un fișier cerut din /resurse care nu există: 404 (altfel ar ajunge la ruta generală a paginilor).
app.use("/resurse", (req, res) => {
    afisareEroare(res, 404);
});

// Pagina de eroare pentru cererile care au nevoie de baza de date, când aceasta nu răspunde.
function eroareBd(res, eroare) {
    console.error("Eroare la baza de date:", mesajEroare(eroare), "\n" + indiciuEroareBd(eroare));
    afisareEroare(res, 503);
}

// Prima pagină: galeria, oferta curentă și ceaiurile noi. Fără baza de date, pagina se afișează fără ceaiurile noi.
async function ceaiuriNoi() {
    try {
        const rezultat = await pool.query(`SELECT ${COLOANE_LISTA} FROM ceaiuri ORDER BY data_adaugare DESC, nume`);
        return rezultat.rows.filter((ceai) => esteNou(ceai.data_adaugare)).map(pregatesteCeai);
    } catch (eroare) {
        console.error("Ceaiurile noi nu au putut fi citite:", mesajEroare(eroare));
        return null;
    }
}

app.get(["/", "/index", "/home"], async (req, res) => {
    res.render("pagini/index", {
        galerie: await galerieStatica(req),
        oferta: ofertaCurenta(),
        ceaiuriNoi: await ceaiuriNoi(),
        zileProdusNou: ZILE_PRODUS_NOU,
    });
});

// Pagina de produse. Categoria din meniu (?categorie=verde) se filtrează aici, pe server; restul filtrelor, în browser.
app.get("/produse", async (req, res) => {
    const categorii = await categoriiCeai();
    const categorie = req.query.categorie;
    // Fără categorii (baza nu răspunde), cererea ajunge la interogare, care dă eroarea 503, nu 404.
    if (categorie !== undefined && categorii.length > 0 && !categorii.includes(categorie)) {
        afisareEroare(res, 404);
        return;
    }
    try {
        const [rezultat, filtre, minime] = await Promise.all([
            // Toate coloanele: lista arată doar o parte, restul ajung în modal (bonusul 11).
            pool.query("SELECT * FROM ceaiuri WHERE $1::categorie_ceai IS NULL OR categorie = $1 ORDER BY id",
                [categorie ?? null]),
            dateFiltre(),
            // Cel mai mic preț din fiecare categorie (bonusul 14).
            pool.query("SELECT categorie, min(pret) AS pret_minim FROM ceaiuri GROUP BY categorie"),
        ]);
        const pretMinim = Object.fromEntries(minime.rows.map((rand) => [rand.categorie, rand.pret_minim]));
        res.render("pagini/produse", {
            ceaiuri: rezultat.rows.map((ceai) => ({ ...pregatesteCeai(ceai), cel_mai_ieftin: ceai.pret === pretMinim[ceai.categorie] })),
            categorie,
            filtre,
            chei: CHEI_SORTARE,
            oferta: ofertaCurenta(),
        });
    } catch (eroare) {
        eroareBd(res, eroare);
    }
});

// Pagina proprie a unui ceai, cu toate detaliile, imaginile, ceaiurile similare și seturile din care face parte.
app.get("/produs/:id", async (req, res) => {
    const id = Number(req.params.id);
    // Doar numere întregi pozitive care încap în tipul INT al coloanei id.
    if (!/^\d+$/.test(req.params.id) || id > 2147483647) {
        afisareEroare(res, 404);
        return;
    }
    try {
        const rezultat = await pool.query("SELECT * FROM ceaiuri WHERE id = $1", [id]);
        if (rezultat.rows.length === 0) {
            afisareEroare(res, 404);
            return;
        }
        const ceai = pregatesteCeai(rezultat.rows[0]);
        // Ceaiurile similare (bonusul 16): aceeași categorie, întâi cele cu cele mai multe arome comune.
        const similare = await pool.query(`
            SELECT ${COLOANE_LISTA},
                   cardinality(ARRAY(SELECT unnest(arome) INTERSECT SELECT unnest($2::varchar[]))) AS arome_comune
            FROM ceaiuri
            WHERE categorie = $1 AND id <> $3
            ORDER BY arome_comune DESC, nume
            LIMIT 4`, [ceai.categorie, ceai.arome, ceai.id]);
        res.render("pagini/produs", {
            ceai,
            // Fără folderul cu imagini, caruselul are măcar imaginea principală.
            imagini: imaginiCeai(ceai.imagine).length ? imaginiCeai(ceai.imagine) : [{ cale: ceai.cale_imagine, tip: "frunze-uscate" }],
            tipuriImagini: TIPURI_IMAGINI,
            similare: similare.rows.map(pregatesteCeai),
            seturi: await seturiCeai(ceai.id),
            oferta: ofertaCurenta(),
        });
    } catch (eroare) {
        eroareBd(res, eroare);
    }
});

// Seturile de ceaiuri (bonusul 17).
app.get("/seturi", async (req, res) => {
    try {
        res.render("pagini/seturi", { seturi: await seturiCeai() });
    } catch (eroare) {
        eroareBd(res, eroare);
    }
});

// Compararea a două ceaiuri (bonusul 20): /comparare?id=3&id=8, deschisă într-o fereastră nouă.
app.get("/comparare", async (req, res) => {
    const iduri = parametruLista(req.query.id);
    // Două id-uri diferite: un ceai nu se compară cu el însuși.
    if (iduri.length !== 2 || iduri[0] === iduri[1] || !iduri.every((id) => /^\d{1,9}$/.test(id))) {
        afisareEroare(res, 404);
        return;
    }
    try {
        const rezultat = await pool.query("SELECT * FROM ceaiuri WHERE id = ANY ($1::int[])", [iduri.map(Number)]);
        // Ordinea din adresă, nu cea din baza de date.
        const ceaiuri = iduri.map((id) => rezultat.rows.find((ceai) => ceai.id === Number(id)));
        if (ceaiuri.some((ceai) => !ceai)) {
            afisareEroare(res, 404);
            return;
        }
        res.render("pagini/comparare", { ceaiuri: ceaiuri.map(pregatesteCeai), etichete: await eticheteColoane() });
    } catch (eroare) {
        eroareBd(res, eroare);
    }
});

// Căutarea pe server (bonusul 10): formularul trimite filtrele la server, care întoarce ceaiurile potrivite.
async function filtreCautare() {
    return { ...(await dateFiltre()), categorii: await categoriiCeai() };
}

app.get("/cautare", async (req, res) => {
    try {
        const filtre = await filtreCautare();
        const cautare = Object.keys(req.query).length ? await cautaCeaiuri(req.query, filtre) : null;
        res.render("pagini/cautare", { filtre, chei: CHEI_SORTARE, cerere: req.query, cautare });
    } catch (eroare) {
        eroareBd(res, eroare);
    }
});

// Aceeași căutare, pentru fetch(): răspunsul e JSON cu numărul de ceaiuri și HTML-ul rezultatelor,
// randat cu același fragment EJS ca pagina /cautare, deci rezultatele arată la fel în ambele cazuri.
app.get("/api/ceaiuri", async (req, res) => {
    try {
        const cautare = await cautaCeaiuri(req.query, await filtreCautare());
        res.render("fragmente/rezultate-cautare", { cautare, chei: CHEI_SORTARE }, (eroare, html) => {
            if (eroare) {
                console.error(eroare);
                res.status(500).json({ eroare: "Rezultatele nu au putut fi afișate." });
            } else {
                res.json({ numar: cautare.ceaiuri.length, html });
            }
        });
    } catch (eroare) {
        console.error("Eroare la baza de date:", mesajEroare(eroare));
        res.status(503).json({ eroare: "Baza de date nu răspunde. Încercați din nou peste câteva momente." });
    }
});

// Oferta curentă, pentru temporizatorul de pe prima pagină: după expirare, pagina cere oferta nouă.
app.get("/api/oferta", (req, res) => {
    res.json({ oferta: ofertaCurenta() });
});

app.get("/galerie", async (req, res) => {
    res.render("pagini/galerie", { galerie: await galerieStatica(req) });
});

app.get("/galerie-animata", (req, res) => {
    res.render("pagini/galerie-animata", { galerieAnimata: galerieAnimata() });
});

// Ruta generală: /pagina randează views/pagini/pagina.ejs. Trebuie să fie ultima.
// În Express 5, caracterul * trebuie să aibă un nume: /*pagina.
// Paginile cu rută proprie (produs, comparare) au nevoie de date, deci nici ele nu se cer prin ruta generală.
const PAGINI_INTERNE = ["eroare", "produs", "comparare"];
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

// În Express 5, funcția primește eroarea de pornire: de exemplu, portul e ocupat de un server pornit mai devreme.
app.listen(PORT, (eroare) => {
    if (eroare) {
        console.error(`Serverul nu poate asculta pe portul ${PORT}:`, eroare.message);
        process.exit(1);
    }
    console.log(`Serverul ascultă pe http://localhost:${PORT}`);
});
