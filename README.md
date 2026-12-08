# Frunză și Abur

Site-ul unei ceainării de specialitate din București, cu ceai vrac, degustări, ateliere și un ghid de preparare.

Proiect pentru disciplina Tehnici Web, FMI, Universitatea din București, 2026–2027. Autor: Andrei Marius Coșniță.

![Prima pagină](documentatie/imagini/prima-pagina.jpg)

Tehnologii: Node.js, Express, EJS, HTML5, CSS3, Sass, Bootstrap 5, MathML; imaginile galeriei sunt redimensionate cu sharp.

## Rulare

Necesită Node.js 20 sau mai nou.

```
npm install
npm start
```

Apoi deschide <http://localhost:8080>. Alt port: `PORT=8081 npm start`. În timpul dezvoltării, `npm run dev` repornește serverul la modificarea lui `index.js` sau a fișierelor JSON.

La pornire, serverul compilează fișierele SCSS din `resurse/scss/` în `resurse/css/` și le recompilează la fiecare modificare; versiunea anterioară a fiecărui CSS se păstrează în `backup/`.

## Structură

| Cale | Conținut |
| --- | --- |
| `index.js` | serverul Express: rutele, erorile, compilarea SCSS, galeriile |
| `views/pagini/` | paginile EJS (prima pagină, Despre noi, galeriile, pagina de eroare) |
| `views/fragmente/` | părțile comune: `head`, `header`, `footer` și galeriile |
| `resurse/` | fișierele statice: CSS, SCSS, imagini, video, audio, PDF, JSON |
| `resurse/json/` | datele erorilor (`erori.json`) și ale galeriei (`galerie.json`) |

## Etape

| Etapa | Rezolvare |
| --- | --- |
| 0 | [documentul proiectului](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 1 | tag [`etapa-1`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-1): prima pagină în HTML |
| 2 | tag [`etapa-2`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-2): stilizare și layout responsive |
| 3 | tag [`etapa-3`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-3): meniul în Sass și stilul de printare |
| 4 | tag [`etapa-4`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-4): site-ul pe Node.js, Express și EJS |
| 5 | tag [`etapa-5`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-5): galeriile, SCSS compilat automat, Bootstrap, efecte CSS |

Fiecare cerință, cu linia la care e rezolvată: [documentatie/etape.md](documentatie/etape.md).
Surse și licențe: [documentatie/surse-si-licente.md](documentatie/surse-si-licente.md).

Cod sursă: <https://github.com/andrei-himself/frunza-si-abur>
