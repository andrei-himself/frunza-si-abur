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
| 0.1 | Linkuri: extern în tab nou; către id extern (adresa cu wbr); sus în footer; cu imagine; download | [views/pagini/index.ejs:236](../views/pagini/index.ejs#L236)<br>[views/pagini/index.ejs:192](../views/pagini/index.ejs#L192)<br>[views/fragmente/footer.ejs:12](../views/fragmente/footer.ejs#L12)<br>[views/pagini/index.ejs:257](../views/pagini/index.ejs#L257)<br>[views/pagini/index.ejs:328](../views/pagini/index.ejs#L328) |
| 0.05 | Iframe YouTube și div cu linkurile care se deschid în el | [views/pagini/index.ejs:273](../views/pagini/index.ejs#L273)<br>[views/pagini/index.ejs:278](../views/pagini/index.ejs#L278) |
| 0.1 | Tabel cu caption, thead, tbody, tfoot, th, rowspan/colspan, minim 5x4 | [views/pagini/index.ejs:54](../views/pagini/index.ejs#L54)<br>[views/pagini/index.ejs:75](../views/pagini/index.ejs#L75)<br>[views/pagini/index.ejs:136](../views/pagini/index.ejs#L136) |
| 0.025 | Zone details și summary | [views/pagini/index.ejs:333](../views/pagini/index.ejs#L333) |
| 0.05 | Două taguri meter: unul cu valoare mică, unul cu valoare mare | [views/pagini/index.ejs:220](../views/pagini/index.ejs#L220)<br>[views/pagini/index.ejs:305](../views/pagini/index.ejs#L305) |
| 0.1 | Footer cu address: telefon, adresă spre Google Maps cu br, e-mail, WhatsApp | [views/fragmente/footer.ejs:2](../views/fragmente/footer.ejs#L2)<br>[views/fragmente/footer.ejs:6](../views/fragmente/footer.ejs#L6)<br>[views/fragmente/footer.ejs:7](../views/fragmente/footer.ejs#L7)<br>[views/fragmente/footer.ejs:8](../views/fragmente/footer.ejs#L8) |
| 0.05 | Copyright: small, &copy;, data creării în time datetime | [views/fragmente/footer.ejs:11](../views/fragmente/footer.ejs#L11) |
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
| 0.05 | Repository local și proiectul pe GitHub | [README.md:47](../README.md#L47) |
| 0.05 | Schema cromatică (cerință individuală): variabile pe body, folosite doar prin var() | [resurse/css/general.css:6](../resurse/css/general.css#L6)<br>[documentul proiectului, secțiunea Schema cromatică](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 0.15 | Layout responsive (cerință individuală): grid-template-areas, 3 dimensiuni de ecran | [resurse/css/layout.css:33](../resurse/css/layout.css#L33)<br>[resurse/css/layout.css:96](../resurse/css/layout.css#L96)<br>[resurse/css/layout.css:120](../resurse/css/layout.css#L120) |
| 0.15 | Layout: textul scade cu ecranul, prin tranziție; animații oprite pe ecran mic | [resurse/css/layout.css:20](../resurse/css/layout.css#L20)<br>[resurse/css/layout.css:154](../resurse/css/layout.css#L154) |
| 0.25 | Design rudimentar: spațiere laterală și gap din variabile, zone izolate, padding egal, media în % | [resurse/css/layout.css:10](../resurse/css/layout.css#L10)<br>[resurse/css/general.css:172](../resurse/css/general.css#L172)<br>[resurse/css/general.css:201](../resurse/css/general.css#L201) |
| 0.05 | Font extern Google și iconuri Font Awesome (unul static, unul animat) | [views/fragmente/head.ejs:20](../views/fragmente/head.ejs#L20)<br>[views/pagini/index.ejs:198](../views/pagini/index.ejs#L198)<br>[views/pagini/index.ejs:223](../views/pagini/index.ejs#L223) |
| 0.05 | Stilizare tabel (cerință individuală) | [resurse/css/tabel.css:23](../resurse/css/tabel.css#L23)<br>[resurse/css/tabel.css:48](../resurse/css/tabel.css#L48)<br>[resurse/css/tabel.css:79](../resurse/css/tabel.css#L79) |
| 0.05 | Stilizare taburi (cerință individuală) | [resurse/css/taburi.css:13](../resurse/css/taburi.css#L13)<br>[resurse/css/taburi.css:32](../resurse/css/taburi.css#L32) |
| 0.05 | Link către începutul paginii (cerință individuală) | [resurse/css/link-top.css:6](../resurse/css/link-top.css#L6)<br>[views/fragmente/footer.ejs:12](../views/fragmente/footer.ejs#L12) |
| 0.05–0.15 (bonus) | Reset CSS în fișier separat, unități relative, variabile | [resurse/css/reset.css:8](../resurse/css/reset.css#L8) |
| 0.05–0.2 (bonus) | Stilizarea formulei MathML | [resurse/css/mathml.css:26](../resurse/css/mathml.css#L26) |

## Etapa 3 — meniul în SASS și stilul de printare (tag `etapa-3`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.25 | Meniul (cerință individuală), scris în SASS | [resurse/scss/nav.scss:70](../resurse/scss/nav.scss#L70)<br>[resurse/scss/nav.scss:182](../resurse/scss/nav.scss#L182)<br>[resurse/scss/nav.scss:200](../resurse/scss/nav.scss#L200) |
| 0.15 | Stilul pentru printare (cerință individuală) | [resurse/css/print.css:41](../resurse/css/print.css#L41)<br>[resurse/css/print.css:29](../resurse/css/print.css#L29)<br>[resurse/css/print.css:193](../resurse/css/print.css#L193) |
| 0.05 (bonus) | Hamburger din 3 span-uri poziționate absolut | [views/fragmente/header.ejs:8](../views/fragmente/header.ejs#L8)<br>[resurse/scss/nav.scss:246](../resurse/scss/nav.scss#L246) |
| 0.05 (bonus) | Animație la apariția hamburgerului (culoare, transformare, opacitate, 3 cadre) | [resurse/scss/nav.scss:201](../resurse/scss/nav.scss#L201) |
| 0.05 (bonus) | Animații decalate pe bare, generate cu @for în SASS | [resurse/scss/nav.scss:258](../resurse/scss/nav.scss#L258) |

## Etapa 4 — site-ul pe Node.js, Express și EJS (tag `etapa-4`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.05 | npm init: nume, autor, descriere, cuvinte cheie; express și ejs instalate | [package.json:5](../package.json#L5)<br>[package.json:27](../package.json#L27) |
| 0.05 | Server Express pe portul 8080; afișarea __dirname, __filename și process.cwd() | [index.js:7](../index.js#L7)<br>[index.js:12](../index.js#L12)<br>[index.js:127](../index.js#L127) |
| 0.1 | Pagini EJS în views/pagini, fragmente în views/fragmente (head, header, footer), incluse cu include() | [views/pagini/index.ejs:4](../views/pagini/index.ejs#L4)<br>[views/pagini/index.ejs:10](../views/pagini/index.ejs#L10)<br>[views/pagini/index.ejs:386](../views/pagini/index.ejs#L386)<br>[views/fragmente/head.ejs:6](../views/fragmente/head.ejs#L6) |
| 0.05 | Folderul resurse definit static; căile resurselor în stil cerere către server (/resurse/...) | [index.js:85](../index.js#L85)<br>[views/fragmente/head.ejs:26](../views/fragmente/head.ejs#L26) |
| 0.05 | Prima pagină la /, /index și /home (vector în app.get) | [index.js:92](../index.js#L92) |
| 0.1 | Ruta generală pentru orice pagină, ultima; callback la render: 404 sau eroare generală | [index.js:98](../index.js#L98)<br>[index.js:109](../index.js#L109)<br>[index.js:113](../index.js#L113) |
| 0.15 | erori.json (cale_baza, eroare_default, info_erori), câte o imagine pentru fiecare eroare | [resurse/json/erori.json:2](../resurse/json/erori.json#L2)<br>[resurse/json/erori.json:3](../resurse/json/erori.json#L3)<br>[resurse/json/erori.json:8](../resurse/json/erori.json#L8)<br>[resurse/imagini/erori/404.svg:1](../resurse/imagini/erori/404.svg#L1) |
| 0.15 | obGlobal.obErori, initErori() cu căile absolute ale imaginilor, afisareEroare() cu prioritatea argumentelor | [index.js:16](../index.js#L16)<br>[index.js:31](../index.js#L31)<br>[index.js:46](../index.js#L46)<br>[index.js:53](../index.js#L53) |
| 0.05 | Template-ul eroare.ejs, cu datele din locals | [views/pagini/eroare.ejs:5](../views/pagini/eroare.ejs#L5)<br>[views/pagini/eroare.ejs:13](../views/pagini/eroare.ejs#L13) |
| 0.05 | Pagina „Despre noi”, accesibilă din meniu | [views/pagini/despre.ejs:13](../views/pagini/despre.ejs#L13)<br>[views/fragmente/header.ejs:37](../views/fragmente/header.ejs#L37) |
| 0.05 | IP-ul utilizatorului în zona de date despre utilizator | [index.js:67](../index.js#L67)<br>[views/pagini/index.ejs:376](../views/pagini/index.ejs#L376) |
| 0.05 | 403 pentru un folder din /resurse; 400 pentru fișierele .ejs (același template de eroare) | [index.js:82](../index.js#L82)<br>[index.js:77](../index.js#L77) |
| 0.05 | Ruta /favicon.ico, cu sendFile() | [index.js:71](../index.js#L71) |
| 0.05 | vect_foldere: temp, logs, backup, fisiere_uploadate, create dacă nu există; path.join peste tot | [index.js:21](../index.js#L21)<br>[index.js:25](../index.js#L25) |
| 0.1 | Videoclip cu poster, controale, preload, 2 surse, 2 subtitrări VTT stilizate (cerință individuală) | [views/pagini/despre.ejs:42](../views/pagini/despre.ejs#L42)<br>[views/pagini/despre.ejs:45](../views/pagini/despre.ejs#L45)<br>[resurse/video/subtitrari-ro.vtt:1](../resurse/video/subtitrari-ro.vtt#L1)<br>[resurse/css/despre.css:20](../resurse/css/despre.css#L20) |
| 0.05 | Stilizarea linkurilor (cerință individuală): vizitate, externe cu ⮳, pata din gradient, border la click | [resurse/css/linkuri.css:18](../resurse/css/linkuri.css#L18)<br>[resurse/css/linkuri.css:31](../resurse/css/linkuri.css#L31)<br>[resurse/css/linkuri.css:64](../resurse/css/linkuri.css#L64)<br>[resurse/css/linkuri.css:78](../resurse/css/linkuri.css#L78) |
| 0.05 | .gitignore cu node_modules și folderele create de aplicație | [.gitignore:1](../.gitignore#L1)<br>[.gitignore:4](../.gitignore#L4) |
