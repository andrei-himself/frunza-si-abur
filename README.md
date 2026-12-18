# Frunză și Abur

Site-ul unei ceainării de specialitate din București, cu ceai vrac, degustări, ateliere și un ghid de preparare.

Proiect pentru disciplina Tehnici Web, FMI, Universitatea din București, 2026–2027. Autor: Andrei Marius Coșniță.

![Prima pagină](documentatie/imagini/prima-pagina.jpg)

Tehnologii: Node.js, Express, EJS, PostgreSQL (prin `pg`, într-un container Docker), HTML5, CSS3, Sass, Bootstrap 5 cu Bootstrap Icons, JavaScript în browser, MathML; imaginile galeriei sunt redimensionate cu sharp.

## Rulare

Necesită Node.js 20.12 sau mai nou și Docker (cu Docker Compose), pentru baza de date.

```
npm install
cp .env.exemplu .env     # apoi alegeți parolele din .env
npm run bd:pornire       # pornește PostgreSQL; prima dată creează baza, tabelele și utilizatorul aplicației
npm start
```

Apoi deschide <http://localhost:8080>. Alt port: `PORT=8081 npm start`. În timpul dezvoltării, `npm run dev` repornește serverul la modificarea lui `index.js` sau a fișierelor JSON.

La pornire, serverul compilează fișierele SCSS din `resurse/scss/` în `resurse/css/` și le recompilează la fiecare modificare; versiunea anterioară a fiecărui CSS se păstrează în `backup/`.

## Baza de date

PostgreSQL 18 rulează în containerul `frunza-si-abur-bd`, definit în `compose.yaml`, doar când e nevoie de el:

| Comandă | Ce face |
| --- | --- |
| `npm run bd:pornire` | pornește baza de date (datele rămân în volumul Docker `date-bd`) |
| `npm run bd:oprire` | oprește baza de date |
| `npm run bd:psql` | deschide consola `psql` în baza `frunza_si_abur`, ca administrator |
| `npm run bd:reinitializare` | șterge volumul și recreează baza din scripturile din `bd/` |

La prima pornire, containerul rulează scripturile din `bd/`, în ordine:

- `01-ceaiuri.sql` creează enumerațiile, tabelele `ceaiuri`, `seturi` și `asociere_set` și le populează (20 de ceaiuri, 6 seturi);
- `02-utilizator.sh` creează utilizatorul aplicației și îi dă drepturi pe baza de date și pe tabele.

Numele bazei, utilizatorul și parolele vin din `.env`, citit atât de Docker Compose, cât și de `index.js`. Fără bază de date, paginile statice funcționează, iar paginile cu ceaiuri afișează o eroare 503.

## Structură

| Cale | Conținut |
| --- | --- |
| `index.js` | serverul Express: rutele, erorile, compilarea SCSS, galeriile, baza de date, ofertele |
| `bd/`, `compose.yaml` | scripturile bazei de date și containerul PostgreSQL |
| `views/pagini/` | paginile EJS (prima pagină, produsele, pagina unui ceai, seturile, căutarea, comparația, Despre noi, galeriile, pagina de eroare) |
| `views/fragmente/` | părțile comune: `head`, `header`, `footer`, orarul, filtrele, articolul unui ceai, galeriile |
| `resurse/` | fișierele statice: CSS, SCSS, JavaScript, imagini, video, audio, PDF, JSON |
| `resurse/js/` | JavaScript-ul din browser: filtrarea produselor, compararea, căutarea, tema, orarul, oferta, harta |
| `resurse/json/` | datele erorilor (`erori.json`), ale galeriei (`galerie.json`) și orarul (`orar.json`); `oferte.json` îl generează serverul |

## Etape

| Etapa | Rezolvare |
| --- | --- |
| 0 | [documentul proiectului](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 1 | tag [`etapa-1`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-1): prima pagină în HTML |
| 2 | tag [`etapa-2`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-2): stilizare și layout responsive |
| 3 | tag [`etapa-3`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-3): meniul în Sass și stilul de printare |
| 4 | tag [`etapa-4`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-4): site-ul pe Node.js, Express și EJS |
| 5 | tag [`etapa-5`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-5): galeriile, SCSS compilat automat, Bootstrap, efecte CSS |
| 6 | tag [`etapa-6`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-6): baza de date, pagina de produse cu filtrare, sortare și calcul, temele site-ului |

Fiecare cerință, cu linia la care e rezolvată: [documentatie/etape.md](documentatie/etape.md).
Surse și licențe: [documentatie/surse-si-licente.md](documentatie/surse-si-licente.md).

Cod sursă: <https://github.com/andrei-himself/frunza-si-abur>
