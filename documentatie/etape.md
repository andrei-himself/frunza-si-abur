# Etapele proiectului

Pentru fiecare etapă: cerințele rezolvate, punctajul recomandat și locul din cod unde sunt implementate.
Linkurile deschid fișierul la linia respectivă. Starea codului la finalul fiecărei etape e marcată cu un tag Git.

## Etapa 0 — tema și organizarea site-ului

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.35 | Tema, descrierea, categoriile, paginile, cuvintele cheie, site-uri similare | [documentul proiectului (Google Docs)](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |

## Etapa 1 — prima pagină în HTML (tag `etapa-1`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.025 | Folderul proiectului, index.html, doctype, limba documentului | [index.html:1](../index.html#L1)<br>[index.html:2](../index.html#L2) |
| 0.05 | Title și cele 4 meta: charset, autor, cuvinte cheie, descriere | [index.html:6](../index.html#L6)<br>[index.html:4](../index.html#L4)<br>[index.html:7](../index.html#L7)<br>[index.html:9](../index.html#L9)<br>[index.html:8](../index.html#L8) |
| 0.025 | Cuvintele cheie apar în text, de mai multe ori, în taguri relevante | [index.html:87](../index.html#L87) |
| 0.025 | Folderul resurse/ico, favicon complet și culoarea tile-ului | [index.html:11](../index.html#L11)<br>[index.html:17](../index.html#L17)<br>[resurse/ico/site.webmanifest:4](../resurse/ico/site.webmanifest#L4) |
| 0.025 | Body împărțit în header, main, footer | [index.html:38](../index.html#L38)<br>[index.html:80](../index.html#L80)<br>[index.html:453](../index.html#L453) |
| 0.05 | Taguri de secționare imbricate, cu headinguri pe nivelul corect | [index.html:296](../index.html#L296)<br>[index.html:299](../index.html#L299)<br>[index.html:300](../index.html#L300) |
| 0.025 | Heading cu subtitlu în hgroup | [index.html:40](../index.html#L40) |
| 0.05 | Navigare: nav cu listă de linkuri, subopțiuni imbricate pentru Acasă; h1 în header | [index.html:44](../index.html#L44)<br>[index.html:56](../index.html#L56)<br>[index.html:41](../index.html#L41) |
| 0.025 | Taguri de grupare: p, blockquote, dl | [index.html:306](../index.html#L306)<br>[index.html:361](../index.html#L361) |
| 0.05 | Secțiunea de evenimente: listă, time cu datetime, nume în b | [index.html:265](../index.html#L265)<br>[index.html:270](../index.html#L270) |
| 0.05 | figure, figcaption, title și picture cu 3 variante de imagine | [index.html:97](../index.html#L97)<br>[index.html:102](../index.html#L102) |
| 0.075 | Marcare text: b, i, strong, em, s/ins, abbr, dfn, q, cite (toate) | [index.html:302](../index.html#L302)<br>[index.html:292](../index.html#L292)<br>[index.html:219](../index.html#L219)<br>[index.html:220](../index.html#L220)<br>[index.html:317](../index.html#L317)<br>[index.html:215](../index.html#L215)<br>[index.html:368](../index.html#L368)<br>[index.html:371](../index.html#L371) |
| 0.1 | Linkuri: extern în tab nou; către id extern (adresa cu wbr); sus în footer; cu imagine; download | [index.html:304](../index.html#L304)<br>[index.html:260](../index.html#L260)<br>[index.html:464](../index.html#L464)<br>[index.html:325](../index.html#L325)<br>[index.html:396](../index.html#L396) |
| 0.05 | Iframe YouTube și div cu linkurile care se deschid în el | [index.html:341](../index.html#L341)<br>[index.html:346](../index.html#L346) |
| 0.1 | Tabel cu caption, thead, tbody, tfoot, th, rowspan/colspan, minim 5x4 | [index.html:122](../index.html#L122)<br>[index.html:143](../index.html#L143)<br>[index.html:204](../index.html#L204) |
| 0.025 | Zone details și summary | [index.html:401](../index.html#L401) |
| 0.05 | Două taguri meter: unul cu valoare mică, unul cu valoare mare | [index.html:288](../index.html#L288)<br>[index.html:373](../index.html#L373) |
| 0.1 | Footer cu address: telefon, adresă spre Google Maps cu br, e-mail, WhatsApp | [index.html:454](../index.html#L454)<br>[index.html:458](../index.html#L458)<br>[index.html:459](../index.html#L459)<br>[index.html:460](../index.html#L460) |
| 0.05 | Copyright: small, &copy;, data creării în time datetime | [index.html:463](../index.html#L463) |
| 0.15 | Pagina validă W3C, fără erori | [index.html:1](../index.html#L1) |
| 0.05–0.2 (bonus) | Formulă MathML relevantă pentru site | [index.html:224](../index.html#L224) |
| 0.05 (bonus) | PDF afișat în pagină cu object | [index.html:393](../index.html#L393) |
| 0.2–0.3 (bonus) | Hartă de imagine cu map și area (4 zone, forme diferite) | [index.html:380](../index.html#L380)<br>[index.html:382](../index.html#L382) |
| 0.05 (bonus) | Iframe Google Maps cu locația facultății | [index.html:426](../index.html#L426) |
| 0.05 (bonus) | Playlist YouTube care rulează automat și se reia (doar din parametri) | [index.html:352](../index.html#L352) |
| 0.05 (bonus) | Tagul ruby pentru pronunția numelor japoneze | [index.html:309](../index.html#L309) |
| 0.05 (bonus) | Audio cu prezentarea firmei, două surse de tipuri diferite | [index.html:107](../index.html#L107) |

## Etapa 2 — stilizare și layout responsive (tag `etapa-2`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.05 | Repository local și proiectul pe GitHub | [README.md:33](../README.md#L33) |
| 0.05 | Schema cromatică (cerință individuală): variabile pe body, folosite doar prin var() | [resurse/css/general.css:6](../resurse/css/general.css#L6)<br>[documentul proiectului, secțiunea Schema cromatică](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 0.15 | Layout responsive (cerință individuală): grid-template-areas, 3 dimensiuni de ecran | [resurse/css/layout.css:33](../resurse/css/layout.css#L33)<br>[resurse/css/layout.css:89](../resurse/css/layout.css#L89)<br>[resurse/css/layout.css:113](../resurse/css/layout.css#L113) |
| 0.15 | Layout: textul scade cu ecranul, prin tranziție; animații oprite pe ecran mic | [resurse/css/layout.css:20](../resurse/css/layout.css#L20)<br>[resurse/css/layout.css:148](../resurse/css/layout.css#L148) |
| 0.25 | Design rudimentar: spațiere laterală și gap din variabile, zone izolate, padding egal, media în % | [resurse/css/layout.css:10](../resurse/css/layout.css#L10)<br>[resurse/css/general.css:171](../resurse/css/general.css#L171)<br>[resurse/css/general.css:200](../resurse/css/general.css#L200) |
| 0.05 | Font extern Google și iconuri Font Awesome (unul static, unul animat) | [index.html:21](../index.html#L21)<br>[index.html:266](../index.html#L266)<br>[index.html:291](../index.html#L291) |
| 0.05 | Stilizare tabel (cerință individuală) | [resurse/css/tabel.css:23](../resurse/css/tabel.css#L23)<br>[resurse/css/tabel.css:48](../resurse/css/tabel.css#L48)<br>[resurse/css/tabel.css:79](../resurse/css/tabel.css#L79) |
| 0.05 | Stilizare taburi (cerință individuală) | [resurse/css/taburi.css:13](../resurse/css/taburi.css#L13)<br>[resurse/css/taburi.css:32](../resurse/css/taburi.css#L32) |
| 0.05 | Link către începutul paginii (cerință individuală) | [resurse/css/link-top.css:6](../resurse/css/link-top.css#L6)<br>[index.html:464](../index.html#L464) |
| 0.05–0.15 (bonus) | Reset CSS în fișier separat, unități relative, variabile | [resurse/css/reset.css:8](../resurse/css/reset.css#L8) |
| 0.05–0.2 (bonus) | Stilizarea formulei MathML | [resurse/css/mathml.css:26](../resurse/css/mathml.css#L26) |

## Etapa 3 — meniul în SASS și stilul de printare (tag `etapa-3`)

| Punctaj | Cerință | Implementare |
| --- | --- | --- |
| 0.25 | Meniul (cerință individuală), scris în SASS | [resurse/scss/nav.scss:70](../resurse/scss/nav.scss#L70)<br>[resurse/scss/nav.scss:179](../resurse/scss/nav.scss#L179)<br>[resurse/scss/nav.scss:199](../resurse/scss/nav.scss#L199) |
| 0.15 | Stilul pentru printare (cerință individuală) | [resurse/css/print.css:40](../resurse/css/print.css#L40)<br>[resurse/css/print.css:28](../resurse/css/print.css#L28)<br>[resurse/css/print.css:187](../resurse/css/print.css#L187) |
| 0.05 (bonus) | Hamburger din 3 span-uri poziționate absolut | [index.html:45](../index.html#L45)<br>[resurse/scss/nav.scss:241](../resurse/scss/nav.scss#L241) |
| 0.05 (bonus) | Animație la apariția hamburgerului (culoare, transformare, opacitate, 3 cadre) | [resurse/scss/nav.scss:200](../resurse/scss/nav.scss#L200) |
| 0.05 (bonus) | Animații decalate pe bare, generate cu @for în SASS | [resurse/scss/nav.scss:253](../resurse/scss/nav.scss#L253) |
