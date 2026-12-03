# Frunză și Abur

Site-ul unei ceainării de specialitate din București, cu ceai vrac, degustări, ateliere și un ghid de preparare.

Proiect pentru disciplina Tehnici Web, FMI, Universitatea din București, 2026–2027. Autor: Andrei Marius Coșniță.

![Prima pagină](documentatie/imagini/prima-pagina.jpg)

Tehnologii: HTML5, CSS3, Sass, MathML.

## Rulare

```
python3 -m http.server 8080
```

Apoi deschide <http://localhost:8080>. Pagina trebuie servită prin HTTP, nu deschisă direct din fișier, pentru ca videoclipurile YouTube să meargă.

Stilurile meniului sunt scrise în Sass și se compilează cu `npm install`, apoi `npm run css`.

## Etape

| Etapa | Rezolvare |
| --- | --- |
| 0 | [documentul proiectului](https://docs.google.com/document/d/1ppwrSuNuxZuzvQNXFyFg3eOrG-FSE32tCJB2ZW2Y_-U/edit?usp=sharing) |
| 1 | tag [`etapa-1`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-1): prima pagină în HTML |
| 2 | tag [`etapa-2`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-2): stilizare și layout responsive |
| 3 | tag [`etapa-3`](https://github.com/andrei-himself/frunza-si-abur/tree/etapa-3): meniul în Sass și stilul de printare |

Fiecare cerință, cu linia la care e rezolvată: [documentatie/etape.md](documentatie/etape.md).
Surse și licențe: [documentatie/surse-si-licente.md](documentatie/surse-si-licente.md).

Cod sursă: <https://github.com/andrei-himself/frunza-si-abur>
