# Arnès de construcció · Nimbus

Aquest repositori separa l'arnès (arrel) del projecte Vite (`projecte/`).
L'agent constructor treballa una fase per sessió i la validació visual sempre
és humana.

## Requisits
- Node.js 22 o superior i npm.
- Chrome o Chromium per a les captures. Si no és al `PATH`:
  `CHROME_PATH=/ruta/al/chrome`.
- Connexió a internet per a les imatges de `placehold.co` durant les captures.

## Estructura
- `AGENTS.md`: contracte de l'agent.
- `SPEC.md`, `FASES.md` i `ENCARREC.md`: especificació, fases i encàrrec.
- `PROGRES.md`: estat de les fases (`pendent`, `en curs`, `per validar`, `feta`,
  `bloquejada`).
- `.opencode/`: agent constructor i comandes.
- `projecte/`: aplicació Vite, scripts, build i captures.
- `projecte/screenshots/latest/`: captures generades.

## Posada en marxa
```sh
npm --prefix projecte ci   # instal·lació neta
npm run dev                # servidor de desenvolupament (5173)
npm run stop               # atura el servidor
npm run verify             # build + check + screenshot
npm run preview            # serveix projecte/dist (4173)
```

Totes les comandes es poden executar des de l'arrel: el `package.json` arrel les
delega a `projecte/`.

## Flux de treball
1. Executa `/fase` per fer la propera fase, o `/fase N` per una de concreta.
2. L'agent llegeix `AGENTS.md`, `SPEC.md`, `FASES.md` i `PROGRES.md`, implementa
   només aquella fase i acaba amb `npm run verify`. La deixa en `per validar` o
   `bloquejada`.
3. Revisa les captures de `projecte/screenshots/latest/` a 320, 768 i 1440 px,
   la consola i l'accessibilitat. L'agent no interpreta les imatges.
4. Si tot és correcte: `/valida N`. Si hi ha un defecte: `/arregla <descripció>`.
5. Quan les fases 1-10 siguin `feta` i la 11 `per validar`, executa `/qa` per a
   la revisió final humana.

## Comandes
| Comanda | Funció |
| --- | --- |
| `/fase [N]` | Implementa una fase; sense N tria la propera. |
| `/arregla <defecte>` | Corregeix un sol defecte sense refactoritzar. |
| `/valida <N>` | Marca `feta` una fase `per validar` després de la revisió humana. |
| `/qa` | Guia la revisió final (build, captures, consola, accessibilitat). |

## Verificació
- `npm run check`: comprova les tres pàgines de `projecte/dist/`, enllaços,
  imatges, formularis, accessibilitat bàsica i `PROGRES.md`.
- `npm run screenshot`: genera les captures i audita desbordament horitzontal,
  errors de consola, peticions fallides i recursos externs.
- `npm run verify`: encadena build → check → screenshot. Si check falla, encara
  genera les captures per a la revisió humana; acaba amb codi 1.
- Les captures i l'auditoria no substitueixen la validació visual humana.

## Regles
- L'agent no fa commits ni escriptures Git; revisa i commit tu els canvis.
- No llegeix imatges ni captures; només les genera.
- No instal·la dependències ni afegeix CDN o serveis externs.
- Només edita els fitxers permesos per la fase i `PROGRES.md`.
- `PROGRES.md` només canvia d'estat; no n'alteris les fases ni l'ordre.
