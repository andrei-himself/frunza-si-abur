# Etapele proiectului

Pentru fiecare etapă: cerințele rezolvate, punctajul recomandat și locul din cod unde sunt implementate.
Linkurile deschid fișierul la linia respectivă, în versiunea curentă a codului.
Starea codului la finalul fiecărei etape e marcată cu un tag Git. Din etapa 4, prima pagină e randată din
`views/pagini/index.ejs` și din fragmentele din `views/fragmente/`, deci și cerințele etapelor 1–3 trimit acolo.

## Etapa 0 — tema și organizarea site-ului

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.35 | Tema, descrierea, categoriile, paginile, cuvintele cheie, site-uri similare | [documentul proiectului (Google Docs)](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |

## Etapa 1 — prima pagină în HTML (tag `etapa-1`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.025 | Folderul proiectului, index.html, doctype, limba documentului | [views/pagini/index.ejs:1](../views/pagini/index.ejs#L1)<br>[views/pagini/index.ejs:2](../views/pagini/index.ejs#L2) |
| 0.05 | Title și cele 4 meta: charset, autor, cuvinte cheie, descriere | [views/pagini/index.ejs:5](../views/pagini/index.ejs#L5)<br>[views/fragmente/head.ejs:6](../views/fragmente/head.ejs#L6)<br>[views/fragmente/head.ejs:8](../views/fragmente/head.ejs#L8)<br>[views/pagini/index.ejs:7](../views/pagini/index.ejs#L7)<br>[views/pagini/index.ejs:6](../views/pagini/index.ejs#L6) |
| 0.025 | Cuvintele cheie apar în text, de mai multe ori, în taguri relevante | [views/pagini/index.ejs:19](../views/pagini/index.ejs#L19) |
| 0.025 | Folderul resurse/ico, favicon complet și culoarea tile-ului | [views/fragmente/head.ejs:10](../views/fragmente/head.ejs#L10)<br>[views/fragmente/head.ejs:16](../views/fragmente/head.ejs#L16)<br>[resurse/ico/site.webmanifest:4](../resurse/ico/site.webmanifest#L4) |
| 0.025 | Body împărțit în header, main, footer | [views/fragmente/header.ejs:1](../views/fragmente/header.ejs#L1)<br>[views/pagini/index.ejs:12](../views/pagini/index.ejs#L12)<br>[views/fragmente/footer.ejs:1](../views/fragmente/footer.ejs#L1) |
| 0.05 | Taguri de secționare imbricate, cu headinguri pe nivelul corect | [views/pagini/index.ejs:228](../views/pagini/index.ejs#L228)<br>[views/pagini/index.ejs:231](../views/pagini/index.ejs#L231)<br>[views/pagini/index.ejs:232](../views/pagini/index.ejs#L232) |
| 0.025 | Heading cu subtitlu în hgroup | [views/pagini/index.ejs:14](../views/pagini/index.ejs#L14) |
| 0.05 | Navigare: nav cu listă de linkuri, subopțiuni imbricate pentru Acasă; h1 în header | [views/fragmente/header.ejs:7](../views/fragmente/header.ejs#L7)<br>[views/fragmente/header.ejs:19](../views/fragmente/header.ejs#L19)<br>[views/fragmente/header.ejs:4](../views/fragmente/header.ejs#L4) |
| 0.025 | Taguri de grupare: p, blockquote, dl | [views/pagini/index.ejs:238](../views/pagini/index.ejs#L238)<br>[views/pagini/index.ejs:293](../views/pagini/index.ejs#L293) |
| 0.05 | Secțiunea de evenimente: listă, time cu datetime, nume în b | [views/pagini/index.ejs:197](../views/pagini/index.ejs#L197)<br>[views/pagini/index.ejs:202](../views/pagini/index.ejs#L202) |
| 0.05 | figure, figcaption, title și picture cu 3 variante de imagine | [views/pagini/index.ejs:29](../views/pagini/index.ejs#L29)<br>[views/pagini/index.ejs:34](../views/pagini/index.ejs#L34) |
| 0.075 | Marcare text: b, i, strong, em, s/ins, abbr, dfn, q, cite (toate) | [views/pagini/index.ejs:234](../views/pagini/index.ejs#L234)<br>[views/pagini/index.ejs:224](../views/pagini/index.ejs#L224)<br>[views/pagini/index.ejs:151](../views/pagini/index.ejs#L151)<br>[views/pagini/index.ejs:152](../views/pagini/index.ejs#L152)<br>[views/pagini/index.ejs:249](../views/pagini/index.ejs#L249)<br>[views/pagini/index.ejs:147](../views/pagini/index.ejs#L147)<br>[views/pagini/index.ejs:300](../views/pagini/index.ejs#L300)<br>[views/pagini/index.ejs:303](../views/pagini/index.ejs#L303) |
| 0.1 | Linkuri: extern în tab nou; către id extern (adresa cu wbr); sus în footer; cu imagine; download | [views/pagini/index.ejs:236](../views/pagini/index.ejs#L236)<br>[views/pagini/index.ejs:192](../views/pagini/index.ejs#L192)<br>[views/fragmente/footer.ejs:18](../views/fragmente/footer.ejs#L18)<br>[views/pagini/index.ejs:257](../views/pagini/index.ejs#L257)<br>[views/pagini/index.ejs:328](../views/pagini/index.ejs#L328) |
| 0.05 | Iframe YouTube și div cu linkurile care se deschid în el | [views/pagini/index.ejs:273](../views/pagini/index.ejs#L273)<br>[views/pagini/index.ejs:278](../views/pagini/index.ejs#L278) |
| 0.1 | Tabel cu caption, thead, tbody, tfoot, th, rowspan/colspan, minim 5x4 | [views/pagini/index.ejs:54](../views/pagini/index.ejs#L54)<br>[views/pagini/index.ejs:75](../views/pagini/index.ejs#L75)<br>[views/pagini/index.ejs:136](../views/pagini/index.ejs#L136) |
| 0.025 | Zone details și summary | [views/pagini/index.ejs:333](../views/pagini/index.ejs#L333) |
| 0.05 | Două taguri meter: unul cu valoare mică, unul cu valoare mare | [views/pagini/index.ejs:220](../views/pagini/index.ejs#L220)<br>[views/pagini/index.ejs:305](../views/pagini/index.ejs#L305) |
| 0.1 | Footer cu address: telefon, adresă spre Google Maps cu br, e-mail, WhatsApp | [views/fragmente/footer.ejs:2](../views/fragmente/footer.ejs#L2)<br>[views/fragmente/footer.ejs:6](../views/fragmente/footer.ejs#L6)<br>[views/fragmente/footer.ejs:7](../views/fragmente/footer.ejs#L7)<br>[views/fragmente/footer.ejs:8](../views/fragmente/footer.ejs#L8) |
| 0.05 | Copyright: small, &copy;, data creării în time datetime | [views/fragmente/footer.ejs:17](../views/fragmente/footer.ejs#L17) |
| 0.15 | Pagina validă W3C, fără erori | [views/pagini/index.ejs:1](../views/pagini/index.ejs#L1) |
| 0.05–0.2 (bonus) | Formulă MathML relevantă pentru site | [views/pagini/index.ejs:156](../views/pagini/index.ejs#L156) |
| 0.05 (bonus) | PDF afișat în pagină cu object | [views/pagini/index.ejs:325](../views/pagini/index.ejs#L325) |
| 0.2–0.3 (bonus) | Hartă de imagine cu map și area (4 zone, forme diferite) | [views/pagini/index.ejs:312](../views/pagini/index.ejs#L312)<br>[views/pagini/index.ejs:314](../views/pagini/index.ejs#L314) |
| 0.05 (bonus) | Iframe Google Maps cu locația facultății | [views/pagini/index.ejs:358](../views/pagini/index.ejs#L358) |
| 0.05 (bonus) | Playlist YouTube care rulează automat și se reia (doar din parametri) | [views/pagini/index.ejs:284](../views/pagini/index.ejs#L284) |
| 0.05 (bonus) | Tagul ruby pentru pronunția numelor japoneze | [views/pagini/index.ejs:241](../views/pagini/index.ejs#L241) |
| 0.05 (bonus) | Audio cu prezentarea firmei, două surse de tipuri diferite | [views/pagini/index.ejs:39](../views/pagini/index.ejs#L39) |

## Etapa 2 — stilizare și layout responsive (tag `etapa-2`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.05 | Repository local și proiectul pe GitHub | [README.md:71](../README.md#L71) |
| 0.05 | Schema cromatică (cerință individuală): variabile pe body, folosite doar prin var() | [resurse/css/general.css:6](../resurse/css/general.css#L6)<br>[documentul proiectului, secțiunea Schema cromatică](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 0.15 | Layout responsive (cerință individuală): grid-template-areas, 3 dimensiuni de ecran | [resurse/css/layout.css:33](../resurse/css/layout.css#L33)<br>[resurse/css/layout.css:98](../resurse/css/layout.css#L98)<br>[resurse/css/layout.css:123](../resurse/css/layout.css#L123) |
| 0.15 | Layout: textul scade cu ecranul, prin tranziție; animații oprite pe ecran mic | [resurse/css/layout.css:20](../resurse/css/layout.css#L20)<br>[resurse/css/layout.css:158](../resurse/css/layout.css#L158) |
| 0.25 | Design rudimentar: spațiere laterală și gap din variabile, zone izolate, padding egal, media în % | [resurse/css/layout.css:10](../resurse/css/layout.css#L10)<br>[resurse/css/general.css:174](../resurse/css/general.css#L174)<br>[resurse/css/general.css:204](../resurse/css/general.css#L204) |
| 0.05 | Font extern Google și iconuri Font Awesome (unul static, unul animat) | [views/fragmente/head.ejs:20](../views/fragmente/head.ejs#L20)<br>[views/pagini/index.ejs:198](../views/pagini/index.ejs#L198)<br>[views/pagini/index.ejs:223](../views/pagini/index.ejs#L223) |
| 0.05 | Stilizare tabel (cerință individuală) | [resurse/css/tabel.css:23](../resurse/css/tabel.css#L23)<br>[resurse/css/tabel.css:49](../resurse/css/tabel.css#L49)<br>[resurse/css/tabel.css:79](../resurse/css/tabel.css#L79) |
| 0.05 | Stilizare taburi (cerință individuală) | [resurse/css/taburi.css:13](../resurse/css/taburi.css#L13)<br>[resurse/css/taburi.css:30](../resurse/css/taburi.css#L30) |
| 0.05 | Link către începutul paginii (cerință individuală) | [resurse/css/link-top.css:6](../resurse/css/link-top.css#L6)<br>[views/fragmente/footer.ejs:18](../views/fragmente/footer.ejs#L18) |
| 0.05–0.15 (bonus) | Reset CSS în fișier separat, unități relative, variabile | [resurse/css/reset.css:8](../resurse/css/reset.css#L8) |
| 0.05–0.2 (bonus) | Stilizarea formulei MathML | [resurse/css/mathml.css:27](../resurse/css/mathml.css#L27) |

## Etapa 3 — meniul în SASS și stilul de printare (tag `etapa-3`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.25 | Meniul (cerință individuală), scris în SASS | [resurse/scss/nav.scss:70](../resurse/scss/nav.scss#L70)<br>[resurse/scss/nav.scss:182](../resurse/scss/nav.scss#L182)<br>[resurse/scss/nav.scss:200](../resurse/scss/nav.scss#L200) |
| 0.15 | Stilul pentru printare (cerință individuală) | [resurse/css/print.css:42](../resurse/css/print.css#L42)<br>[resurse/css/print.css:30](../resurse/css/print.css#L30)<br>[resurse/css/print.css:199](../resurse/css/print.css#L199) |
| 0.05 (bonus) | Hamburger din 3 span-uri poziționate absolut | [views/fragmente/header.ejs:8](../views/fragmente/header.ejs#L8)<br>[resurse/scss/nav.scss:246](../resurse/scss/nav.scss#L246) |
| 0.05 (bonus) | Animație la apariția hamburgerului (culoare, transformare, opacitate, 3 cadre) | [resurse/scss/nav.scss:201](../resurse/scss/nav.scss#L201) |
| 0.05 (bonus) | Animații decalate pe bare, generate cu @for în SASS | [resurse/scss/nav.scss:258](../resurse/scss/nav.scss#L258) |

## Etapa 4 — site-ul pe Node.js, Express și EJS (tag `etapa-4`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.05 | npm init: nume, autor, descriere, cuvinte cheie; express și ejs instalate | [package.json:5](../package.json#L5)<br>[package.json:31](../package.json#L31) |
| 0.05 | Server Express pe portul 8080; afișarea __dirname, __filename și process.cwd() | [index.js:18](../index.js#L18)<br>[index.js:23](../index.js#L23)<br>[index.js:902](../index.js#L902) |
| 0.1 | Pagini EJS în views/pagini, fragmente în views/fragmente (head, header, footer), incluse cu include() | [views/pagini/index.ejs:4](../views/pagini/index.ejs#L4)<br>[views/pagini/index.ejs:10](../views/pagini/index.ejs#L10)<br>[views/pagini/index.ejs:419](../views/pagini/index.ejs#L419)<br>[views/fragmente/head.ejs:6](../views/fragmente/head.ejs#L6) |
| 0.05 | Folderul resurse definit static; căile resurselor în stil cerere către server (/resurse/...) | [index.js:690](../index.js#L690)<br>[views/fragmente/head.ejs:29](../views/fragmente/head.ejs#L29) |
| 0.05 | Prima pagină la /, /index și /home (vector în app.get) | [index.js:717](../index.js#L717) |
| 0.1 | Ruta generală pentru orice pagină, ultima; callback la render: 404 sau eroare generală | [index.js:873](../index.js#L873)<br>[index.js:884](../index.js#L884)<br>[index.js:888](../index.js#L888) |
| 0.15 | erori.json (cale_baza, eroare_default, info_erori), câte o imagine pentru fiecare eroare | [resurse/json/erori.json:2](../resurse/json/erori.json#L2)<br>[resurse/json/erori.json:3](../resurse/json/erori.json#L3)<br>[resurse/json/erori.json:8](../resurse/json/erori.json#L8)<br>[resurse/imagini/erori/404.svg:1](../resurse/imagini/erori/404.svg#L1) |
| 0.15 | obGlobal.obErori, initErori() cu căile absolute ale imaginilor, afisareEroare() cu prioritatea argumentelor | [index.js:27](../index.js#L27)<br>[index.js:50](../index.js#L50)<br>[index.js:65](../index.js#L65)<br>[index.js:72](../index.js#L72) |
| 0.05 | Template-ul eroare.ejs, cu datele din locals | [views/pagini/eroare.ejs:5](../views/pagini/eroare.ejs#L5)<br>[views/pagini/eroare.ejs:13](../views/pagini/eroare.ejs#L13) |
| 0.05 | Pagina „Despre noi”, accesibilă din meniu | [views/pagini/despre.ejs:13](../views/pagini/despre.ejs#L13)<br>[views/fragmente/header.ejs:46](../views/fragmente/header.ejs#L46) |
| 0.05 | IP-ul utilizatorului în zona de date despre utilizator | [index.js:669](../index.js#L669)<br>[views/pagini/index.ejs:408](../views/pagini/index.ejs#L408) |
| 0.05 | 403 pentru un folder din /resurse; 400 pentru fișierele .ejs (același template de eroare) | [index.js:686](../index.js#L686)<br>[index.js:681](../index.js#L681) |
| 0.05 | Ruta /favicon.ico, cu sendFile() | [index.js:675](../index.js#L675) |
| 0.05 | vect_foldere: temp, logs, backup, fisiere_uploadate, create dacă nu există; path.join peste tot | [index.js:40](../index.js#L40)<br>[index.js:44](../index.js#L44) |
| 0.1 | Videoclip cu poster, controale, preload, 2 surse, 2 subtitrări VTT stilizate (cerință individuală) | [views/pagini/despre.ejs:48](../views/pagini/despre.ejs#L48)<br>[views/pagini/despre.ejs:51](../views/pagini/despre.ejs#L51)<br>[resurse/video/subtitrari-ro.vtt:1](../resurse/video/subtitrari-ro.vtt#L1)<br>[resurse/css/despre.css:21](../resurse/css/despre.css#L21) |
| 0.05 | Stilizarea linkurilor (cerință individuală): vizitate, externe cu ⮳, pata din gradient, border la click | [resurse/css/linkuri.css:18](../resurse/css/linkuri.css#L18)<br>[resurse/css/linkuri.css:31](../resurse/css/linkuri.css#L31)<br>[resurse/css/linkuri.css:64](../resurse/css/linkuri.css#L64)<br>[resurse/css/linkuri.css:78](../resurse/css/linkuri.css#L78) |
| 0.05 | .gitignore cu node_modules și folderele create de aplicație | [.gitignore:1](../.gitignore#L1)<br>[.gitignore:4](../.gitignore#L4) |

## Etapa 5 — galeriile, SCSS compilat automat, Bootstrap, efecte CSS (tag `etapa-5`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.35 | Galeria statică (cerință individuală): JSON, filtrare după zi, număr par, sharp, grid în zig-zag, tranziție | [resurse/json/galerie.json:2](../resurse/json/galerie.json#L2)<br>[index.js:190](../index.js#L190)<br>[index.js:200](../index.js#L200)<br>[index.js:226](../index.js#L226)<br>[views/fragmente/galerie-statica.ejs:17](../views/fragmente/galerie-statica.ejs#L17)<br>[resurse/scss/galerie-statica.scss:14](../resurse/scss/galerie-statica.scss#L14)<br>[resurse/scss/galerie-statica.scss:64](../resurse/scss/galerie-statica.scss#L64)<br>[resurse/scss/galerie-statica.scss:8](../resurse/scss/galerie-statica.scss#L8)<br>[views/pagini/galerie.ejs:13](../views/pagini/galerie.ejs#L13) |
| 0.25 | Compilare SCSS automată: folderScss/folderCss, compileazaScss cu backup, compilare la pornire și cu fs.watch | [index.js:34](../index.js#L34)<br>[index.js:84](../index.js#L84)<br>[index.js:103](../index.js#L103)<br>[index.js:145](../index.js#L145)<br>[index.js:135](../index.js#L135) |
| 0.25 | Bootstrap personalizat: culori, font, breakpoint-uri, raze, titluri; corecturi; elemente Bootstrap | [resurse/scss/custom.scss:15](../resurse/scss/custom.scss#L15)<br>[resurse/scss/custom.scss:29](../resurse/scss/custom.scss#L29)<br>[resurse/scss/custom.scss:46](../resurse/scss/custom.scss#L46)<br>[resurse/scss/custom.scss:55](../resurse/scss/custom.scss#L55)<br>[resurse/scss/custom.scss:52](../resurse/scss/custom.scss#L52)<br>[views/fragmente/head.ejs:28](../views/fragmente/head.ejs#L28)<br>[resurse/css/reset.css:129](../resurse/css/reset.css#L129)<br>[views/pagini/despre.ejs:79](../views/pagini/despre.ejs#L79) |
| 0.1 | Efect CSS: stilizarea hr (cerință individuală) | [resurse/css/efecte.css:16](../resurse/css/efecte.css#L16)<br>[views/pagini/index.ejs:376](../views/pagini/index.ejs#L376) |
| 0.05 | Efect CSS: duotone, grayscale la hover (cerință individuală) | [resurse/css/efecte.css:61](../resurse/css/efecte.css#L61)<br>[views/pagini/despre.ejs:60](../views/pagini/despre.ejs#L60) |
| 0.15 | Efect CSS: reflexia textului, blurată, alungită la hover (cerință individuală) | [resurse/css/efecte.css:95](../resurse/css/efecte.css#L95)<br>[views/pagini/despre.ejs:17](../views/pagini/despre.ejs#L17) |
| 0.025 (bonus) | Efect CSS în plus: ::selection cu culorile schemei | [resurse/css/efecte.css:39](../resurse/css/efecte.css#L39) |
| 0.025 (bonus) | Efect CSS în plus: text pe coloane (column-count, column-rule), o coloană pe ecran mediu și mic | [resurse/css/efecte.css:114](../resurse/css/efecte.css#L114)<br>[views/pagini/despre.ejs:19](../views/pagini/despre.ejs#L19) |
| 0.5 (bonus) | Galeria animată (cerință individuală): 3–15 imagini, SASS compilat pentru numărul lor, clip-path, pauză la hover | [index.js:243](../index.js#L243)<br>[resurse/scss/_galerie-animata.scss:33](../resurse/scss/_galerie-animata.scss#L33)<br>[resurse/scss/_galerie-animata.scss:74](../resurse/scss/_galerie-animata.scss#L74)<br>[resurse/scss/_galerie-animata.scss:111](../resurse/scss/_galerie-animata.scss#L111)<br>[views/fragmente/galerie-animata.ejs:13](../views/fragmente/galerie-animata.ejs#L13) |
| 0.05 (bonus) | Backup cu momentul copierii în numele fișierului | [index.js:103](../index.js#L103) |
| 0.025 (bonus) | Compilarea merge și pentru fișiere cu puncte în nume | [index.js:90](../index.js#L90) |
| 0.05 (bonus) | Verificarea la pornire a JSON-ului galeriei (folderul și fiecare imagine) | [index.js:166](../index.js#L166)<br>[index.js:653](../index.js#L653) |

## Etapa 6 — baza de date, produsele cu filtrare, sortare și calcul, temele (tag `etapa-6`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.05 | Linkurile din meniu duc spre paginile reale; opțiunea „Produse”, cu categoriile generate din enumerația din baza de date | [views/fragmente/header.ejs:27](../views/fragmente/header.ejs#L27)<br>[views/fragmente/header.ejs:31](../views/fragmente/header.ejs#L31)<br>[index.js:670](../index.js#L670)<br>[index.js:290](../index.js#L290) |
| 1.2 | Produse (cerință individuală „format-entitati”): baza de date cu tabelul de ceaiuri, enumerațiile și utilizatorul aplicației | [compose.yaml:13](../compose.yaml#L13)<br>[bd/01-ceaiuri.sql:13](../bd/01-ceaiuri.sql#L13)<br>[bd/01-ceaiuri.sql:19](../bd/01-ceaiuri.sql#L19)<br>[bd/01-ceaiuri.sql:56](../bd/01-ceaiuri.sql#L56)<br>[bd/02-utilizator.sh:8](../bd/02-utilizator.sh#L8)<br>[index.js:273](../index.js#L273) |
| (din 1.2) | Pagina de produse: categoria din meniu filtrată pe server, același EJS; articolul cu id artc-, clasa categoriei, două coloane, caracteristicile, data în română | [index.js:727](../index.js#L727)<br>[index.js:736](../index.js#L736)<br>[views/fragmente/articol-ceai.ejs:7](../views/fragmente/articol-ceai.ejs#L7)<br>[views/fragmente/articol-ceai.ejs:24](../views/fragmente/articol-ceai.ejs#L24)<br>[views/fragmente/articol-ceai.ejs:35](../views/fragmente/articol-ceai.ejs#L35)<br>[index.js:359](../index.js#L359)<br>[resurse/css/produse.css:118](../resurse/css/produse.css#L118) |
| (din 1.2) | Pagina proprie a fiecărui ceai, cu toate detaliile, generată din baza de date | [index.js:756](../index.js#L756)<br>[views/pagini/produs.ejs:60](../views/pagini/produs.ejs#L60) |
| (din 1.2) | Filtrele: 8 tipuri de input cu label, în secțiune (nu formular); numele cu cel mult 2 litere greșite; checkbox + radio „are / nu are” | [views/pagini/produse.ejs:22](../views/pagini/produse.ejs#L22)<br>[views/fragmente/filtre-ceaiuri.ejs:16](../views/fragmente/filtre-ceaiuri.ejs#L16)<br>[views/fragmente/filtre-ceaiuri.ejs:27](../views/fragmente/filtre-ceaiuri.ejs#L27)<br>[views/fragmente/filtre-ceaiuri.ejs:36](../views/fragmente/filtre-ceaiuri.ejs#L36)<br>[views/fragmente/filtre-ceaiuri.ejs:60](../views/fragmente/filtre-ceaiuri.ejs#L60)<br>[views/fragmente/filtre-ceaiuri.ejs:70](../views/fragmente/filtre-ceaiuri.ejs#L70)<br>[views/fragmente/filtre-ceaiuri.ejs:80](../views/fragmente/filtre-ceaiuri.ejs#L80)<br>[views/fragmente/filtre-ceaiuri.ejs:95](../views/fragmente/filtre-ceaiuri.ejs#L95)<br>[resurse/js/produse.js:16](../resurse/js/produse.js#L16)<br>[resurse/js/produse.js:140](../resurse/js/produse.js#L140) |
| (din 1.2) | Butoanele: filtrare, sortare după raportul gramaj/preț și formă, calcul într-un div fix creat dinamic (2 s), resetare cu confirm, validarea inputurilor | [resurse/js/produse.js:143](../resurse/js/produse.js#L143)<br>[resurse/js/produse.js:212](../resurse/js/produse.js#L212)<br>[resurse/js/produse.js:228](../resurse/js/produse.js#L228)<br>[resurse/js/produse.js:247](../resurse/js/produse.js#L247)<br>[resurse/js/produse.js:99](../resurse/js/produse.js#L99) |
| 0.3 | Stilizarea inputurilor cu Bootstrap: variabile SASS (border, rază, range), butoane primary/secondary cu Bootstrap Icons, doar iconuri pe ecran mic, floating label invalid, toggle buttons, grid row/col, alegerea temei | [resurse/scss/custom.scss:69](../resurse/scss/custom.scss#L69)<br>[resurse/scss/custom.scss:81](../resurse/scss/custom.scss#L81)<br>[views/pagini/produse.ejs:28](../views/pagini/produse.ejs#L28)<br>[views/fragmente/filtre-ceaiuri.ejs:79](../views/fragmente/filtre-ceaiuri.ejs#L79)<br>[resurse/js/produse.js:95](../resurse/js/produse.js#L95)<br>[views/fragmente/filtre-ceaiuri.ejs:13](../views/fragmente/filtre-ceaiuri.ejs#L13)<br>[views/fragmente/header.ejs:51](../views/fragmente/header.ejs#L51) |
| 0.2 | Tema light/dark cu variabile CSS: butoane cu soare și lună, tema păstrată în localStorage pe toate paginile | [resurse/css/teme.css:37](../resurse/css/teme.css#L37)<br>[views/fragmente/header.ejs:53](../views/fragmente/header.ejs#L53)<br>[resurse/js/tema.js:28](../resurse/js/tema.js#L28)<br>[views/fragmente/head.ejs:46](../views/fragmente/head.ejs#L46) |
| 0.8 (bonus) | Bonus 1: etichetele și atributele celor 8 inputuri, generate din baza de date | [index.js:329](../index.js#L329)<br>[index.js:319](../index.js#L319)<br>[bd/01-ceaiuri.sql:40](../bd/01-ceaiuri.sql#L40)<br>[views/fragmente/filtre-ceaiuri.ejs:15](../views/fragmente/filtre-ceaiuri.ejs#L15) |
| 0.15 (bonus) | Bonus 2: trei teme (luminoasă, întunecată, sepia), alese cu butoane radio, păstrate în localStorage | [resurse/css/teme.css:141](../resurse/css/teme.css#L141)<br>[resurse/js/tema.js:3](../resurse/js/tema.js#L3) |
| 0.05 (bonus) | Bonus 3: mesaj când nu e niciun ceai și numărul ceaiurilor afișate | [resurse/js/produse.js:175](../resurse/js/produse.js#L175)<br>[views/pagini/produse.ejs:47](../views/pagini/produse.ejs#L47) |
| 0.4 (bonus) | Bonus 4: filtrarea la schimbarea fiecărui input, fără butonul „Filtrează” | [resurse/js/produse.js:333](../resurse/js/produse.js#L333) |
| 0.5 (bonus) | Bonus 5: paginarea, K ceaiuri pe pagină, ⌈N / K⌉ butoane | [resurse/js/produse.js:6](../resurse/js/produse.js#L6)<br>[resurse/js/produse.js:184](../resurse/js/produse.js#L184) |
| 0.5 (bonus) | Bonus 6: trei butoane pe fiecare ceai: păstrare la filtrare, ascundere temporară, ascundere în fila curentă (sessionStorage) | [views/fragmente/articol-ceai.ejs:47](../views/fragmente/articol-ceai.ejs#L47)<br>[resurse/js/produse.js:280](../resurse/js/produse.js#L280)<br>[resurse/js/produse.js:85](../resurse/js/produse.js#L85) |
| 0.15 (bonus) | Bonus 7: căutarea în nume și descriere fără diacritice | [resurse/js/produse.js:11](../resurse/js/produse.js#L11)<br>[index.js:601](../index.js#L601) |
| 0.35 (bonus) | Bonus 8: cele două chei de sortare alese de utilizator, din 6 posibile | [views/fragmente/filtre-ceaiuri.ejs:111](../views/fragmente/filtre-ceaiuri.ejs#L111)<br>[resurse/js/produse.js:47](../resurse/js/produse.js#L47) |
| 0.5 (bonus) | Bonus 9: mai multe imagini pentru fiecare ceai, într-un carusel pe pagina lui | [index.js:502](../index.js#L502)<br>[views/pagini/produs.ejs:26](../views/pagini/produs.ejs#L26) |
| 0.5 (bonus) | Bonus 10a: filtrarea și sortarea pe server, cu formular | [views/pagini/cautare.ejs:20](../views/pagini/cautare.ejs#L20)<br>[index.js:587](../index.js#L587)<br>[index.js:565](../index.js#L565) |
| 0.1 (bonus) | Bonus 10b: trimiterea datelor cu fetch() | [resurse/js/cautare.js:63](../resurse/js/cautare.js#L63)<br>[index.js:839](../index.js#L839) |
| 0.4 (bonus) | Bonus 11: modal cu datele ceaiului, la click pe el | [views/pagini/produse.ejs:63](../views/pagini/produse.ejs#L63)<br>[resurse/js/produse.js:309](../resurse/js/produse.js#L309)<br>[resurse/css/produse.css:206](../resurse/css/produse.css#L206) |
| 1.2 (bonus) | Bonus 12: ofertele din oferte.json: generare la T minute, anunț cu temporizator pe prima pagină, prețuri reduse, ștergere după T2 | [index.js:405](../index.js#L405)<br>[index.js:433](../index.js#L433)<br>[index.js:407](../index.js#L407)<br>[views/pagini/index.ejs:367](../views/pagini/index.ejs#L367)<br>[resurse/js/oferta.js:29](../resurse/js/oferta.js#L29)<br>[views/fragmente/articol-ceai.ejs:27](../views/fragmente/articol-ceai.ejs#L27) |
| 0.15 (bonus) | Bonus 13: ștergerea periodică a fișierelor vechi din backup | [index.js:471](../index.js#L471)<br>[index.js:661](../index.js#L661) |
| 0.3 (bonus) | Bonus 14: cel mai ieftin ceai din fiecare categorie, marcat | [index.js:740](../index.js#L740)<br>[views/fragmente/articol-ceai.ejs:19](../views/fragmente/articol-ceai.ejs#L19) |
| 0.15 (bonus) | Bonus 15: harta de imagine redimensionată, cu zonele recalculate în JavaScript | [resurse/css/general.css:247](../resurse/css/general.css#L247)<br>[resurse/js/harta.js:23](../resurse/js/harta.js#L23) |
| 0.3 (bonus) | Bonus 16: ceaiuri similare pe pagina fiecărui ceai | [index.js:773](../index.js#L773)<br>[views/pagini/produs.ejs:108](../views/pagini/produs.ejs#L108) |
| 1.0 (bonus) | Bonus 17: seturile de ceaiuri: tabelele, pagina din meniu, prețul cu reducere, seturile pe pagina ceaiului | [bd/01-ceaiuri.sql:99](../bd/01-ceaiuri.sql#L99)<br>[bd/01-ceaiuri.sql:105](../bd/01-ceaiuri.sql#L105)<br>[views/fragmente/header.ejs:34](../views/fragmente/header.ejs#L34)<br>[index.js:542](../index.js#L542)<br>[views/pagini/produs.ejs:97](../views/pagini/produs.ejs#L97) |
| 0.2 (bonus) | Bonus 18: ceaiurile noi, marcate pe pagina de produse și pe pagina lor, și listate pe prima pagină | [index.js:396](../index.js#L396)<br>[views/fragmente/articol-ceai.ejs:15](../views/fragmente/articol-ceai.ejs#L15)<br>[views/pagini/index.ejs:390](../views/pagini/index.ejs#L390) |
| 0.2 (bonus) | Bonus 19: orarul, vizibil pe orice pagină, cu ziua de azi marcată și starea deschis/închis | [resurse/json/orar.json:3](../resurse/json/orar.json#L3)<br>[views/fragmente/orar.ejs:3](../views/fragmente/orar.ejs#L3)<br>[resurse/js/orar.js:19](../resurse/js/orar.js#L19) |
| 1.5 (bonus) | Bonus 20: compararea a două ceaiuri: containerul fix, lista în localStorage cu expirare, butoanele dezactivate, fereastra cu tabelul | [resurse/js/comparare.js:44](../resurse/js/comparare.js#L44)<br>[resurse/js/comparare.js:5](../resurse/js/comparare.js#L5)<br>[resurse/js/comparare.js:6](../resurse/js/comparare.js#L6)<br>[resurse/js/comparare.js:79](../resurse/js/comparare.js#L79)<br>[views/pagini/comparare.ejs:14](../views/pagini/comparare.ejs#L14) |
