# AGENTS.md · Nimbus

## Rol i mètode
- Agent `constructor`: una fase de `FASES.md` per sessió, sense avançar ni refactoritzar.
- Abans de tocar res, llegir aquest fitxer, `SPEC.md` i la fase indicada de `FASES.md`.
- Editar només els fitxers permesos per la fase; canvis mínims i contingut en català.
- En acabar, executar `npm run build` i corregir només els errors d'aquesta fase.
- No fer commits. No llegir imatges ni captures. No afegir dependències, CDN, estils en línia ni serveis externs.
- Després de cada fase, la persona revisa visualment les captures i decideix el commit; l'agent només indica la ruta `screenshots/latest/` i el manifest `screenshots/latest/manifest.txt`.

## Stack i comandes reals
- Vite 8.4.1, Tailwind CSS 4.3.5 i `@tailwindcss/vite`; npm, build multipàgina i base `./`.
- `npm install`; `npm run dev` (http://localhost:5173); `npm run stop`; `npm run build`; `npm run preview`.
- Paleta i tokens a `src/style.css` (`nimbus-50…950`, indigo `#6366f1`) i tipografia de sistema.
- Tres pàgines: `index.html`, `avis-legal.html` i `privacitat.html`; no canviar les rutes ni el build.

## Fitxers permesos i prohibits
- Permesos: `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`, `src/main.js` i, només si la fase ho autoritza, `public/*`.
- Prohibits: `opencode.json`, `.opencode/**`, `ENCARREC.md`, `SPEC.md`, `FASES.md`, `mockup.svg`, `package.json`, `package-lock.json`, `vite.config.js`, `node_modules/**`, `dist/**`, `screenshots/**` i `.git/**`.

## Regles de producte
- Mobile-first de 320 a 1440 px, sense desbordament horitzontal; funcions i preus passen d'1 a 3 columnes a `lg`.
- Accessibilitat: navegació amb teclat, focus visible, contrast AA, etiquetes, errors clars, `aria-*`, enllaç de salt i àrees tàctils de 44 px com a mínim.
- Formulari només de demostració: validació local i confirmació visible; cap petició de xarxa, emmagatzematge ni dades a la URL.
- Respectar ids, atributs `data-*`, textos i noms ficticis de `SPEC.md`; no inventar contractes nous.
- No duplicar estils ni crear components globals fora de l'abast de la fase.

## Format de resposta
- `Fase`: número i títol de la fase treballada.
- `Fitxers`: rutes modificades.
- `Comprovació`: comandes executades i resultat, incloent build i proves manuals.
- `Pendent`: propera fase o bloquejos; no obrir feina nova.
