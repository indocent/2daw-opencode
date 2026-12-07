# AGENTS.md · Nimbus

## Rol i mètode
- L'agent `constructor` treballa una sola fase de `FASES.md` per sessió; `/fase <n>` per implementar, `/arregla <defecte>` per corregir i `/qa` per tancar; no avança ni refactoritza fases futures.
- Abans de tocar res, llegeix `ENCARREC.md`, `SPEC.md`, `FASES.md` i aquest fitxer.
- Edita només els fitxers permesos per la fase; `/arregla` només pot tocar els indispensables del defecte, sense refactoritzar.
- En acabar, executa `npm run build`, `npm run validate` i `npm run screenshots`; corregeix només els errors d'aquesta fase.
- No fa commits ni llegeix imatges: executa el script i només indica la ruta de les captures i el manifest.
- Després de cada fase, la persona revisa visualment les captures i decideix el commit.

## Stack i comandes reals
- npm, Vite 8.4.1, Tailwind CSS 4.3.5 i `@tailwindcss/vite` 4.3.5; build multipàgina amb `base: './'`.
- Comandes: `npm install`, `npm run dev` (http://localhost:5173), `npm run stop`, `npm run build`, `npm run preview`, `npm run validate`, `npm run screenshots`.
- No hi ha scripts de test ni lint: la validació és `npm run validate` i les captures són `npm run screenshots`; no inventar-ne d'altres.
- Tres pàgines: `index.html`, `avis-legal.html` i `privacitat.html`; no canviar rutes ni configuració del build.
- Paleta `nimbus-50…950` (indigo `#6366f1`) i tipografia de sistema definides a `src/style.css`.

## Fitxers permesos i prohibits
- Permesos: només els «Fitxers permesos» de la fase actual.
- Font permesa habitual: `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`, `src/main.js`; `public/*` només si la fase ho autoritza.
- Prohibits: `opencode.json`, `.opencode/**`, `ENCARREC.md`, `SPEC.md`, `FASES.md`, `AGENTS.md`, `mockup.svg`, `package.json`, `package-lock.json`, `vite.config.js`, `scripts/**`, `node_modules/**`, `dist/**`, `screenshots/**` i `.git/**`.
- No crear dependències, scripts, CDN, estils en línia ni serveis externs.

## Captures i manifest
- Les captures es generen amb `npm run screenshots` (320 i 1440 px per defecte) a `screenshots/latest/`; el manifest és `screenshots/latest/manifest.txt`.
- L'agent no obre ni interpreta les imatges i no edita `screenshots/**` a mà; només executa el script i n'esmenta la ruta.
- Si no hi ha captures o manifest, ho indica a `Pendent`; la persona no pot validar la fase sense aquesta revisió.

## Producte i qualitat
- Mobile-first de 320 a 1440 px, sense desbordament; funcions i preus passen d'1 a 3 columnes a `lg`.
- Accessibilitat AA: teclat, focus visible, ordre lògic, contrast, etiquetes, errors associats, enllaç de salt i àrees tàctils de 44 px.
- Formulari només de demostració: validació local i confirmació visible; cap petició de xarxa, emmagatzematge ni dades a la URL.
- Consola neta, cap enllaç ni àncora trencada; la validació genèrica ha de passar i respectar ids, `data-*` i textos ficticis de `SPEC.md`.
- No duplicar estils ni crear components globals fora de l'abast de la fase.

## Format de resposta
- `Fase`: número i títol de la fase treballada.
- `Fitxers`: només les rutes creades o modificades.
- `Comprovació`: comandes executades, resultat, ruta de captures i manifest.
- `Pendent`: incidències o «Cap»; no obrir feina de fases següents.
