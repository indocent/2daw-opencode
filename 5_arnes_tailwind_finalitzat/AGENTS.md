# AGENTS.md

## Context
- Projecte: landing de Nimbus, en català, amb textos de farciment.
- Stack: npm, Vite 8.4.1, Tailwind CSS 4.3.5 i build multipàgina; el codi viu a `projecte/` i els camins de les fases hi són relatius.
- Documents: `ENCARREC.md`, `SPEC.md` i `FASES.md`. Prioritat: `FASES.md` per a
  l'abast, `SPEC.md` per als detalls i `ENCARREC.md` per al context; si hi ha
  conflicte, atura't i pregunta. No reinterpretis el SPEC.

## Estat i selecció de fase
- La font única d'estat és `PROGRES.md`, amb una fila per fase:
  `| Fase | Estat | Nota |`.
- Estats permesos: `pendent`, `en curs`, `per validar`, `feta`, `bloquejada`.
- Si `PROGRES.md` no existeix, crea'l amb totes les fases en `pendent` i continua.
- Si no és parsejable o no cobreix totes les fases, atura't i pregunta.
- Amb `/fase` sense número, tria per aquest ordre:
  1. La fase `en curs` de número més baix, per reprendre una sessió interrompuda.
  2. La fase `per validar` de número més baix: no editis res; demana la validació
     humana de les captures i atura't (si ja l'ha confirmada, marca-la `feta`).
  3. La fase `pendent` de número més baix.
  4. Si la primera fase no completada és `bloquejada`, atura't i informa'n.
  5. Si totes són `feta`, respon «projecte complet» i no editis res.
- Marca la fase triada com `en curs` abans d'editar.
- En acabar, marca-la `per validar` si l'acceptació es compleix, el build passa, `check` retorna `CHECK OK` i hi ha captures.
- Si no es compleix, marca-la `bloquejada` amb una nota breu.
- No la marquis mai `feta` pel teu compte: la validació visual és humana.
- No dedueixis l'estat del codi, de Git, de la memòria ni de suposicions.
- `/fase <N>` treballa només la fase N i n'actualitza l'estat; si ja era `feta`, avisa.
- `PROGRES.md` és l'únic fitxer permès fora de la fase; no en canviïs contingut ni ordre.

## Sessió `/fase`
- Llegeix la fase sencera de `FASES.md` i les seccions del SPEC que necessiti.
- Abans d'editar, resumeix en 5 línies: fase i motiu, objectiu, fitxers permesos, tasques i acceptació.
- Completa les tasques en ordre, d'una en una, amb canvis petits.
- Una invocació = una fase. No avancis ni barregis fases.
- No toquis fitxers fora de «Fitxers permesos», excepte `PROGRES.md`.
- Seqüència final: `npm run verify` (build → check → screenshot) → `PROGRES.md` → resposta.
- Si una fase necessita validació visual, deixa-la en `per validar` i atura't.

## Altres comandes
- `/arregla <defecte>`: corregeix un sol defecte amb canvi mínim i sense refactoritzar.
  Llegeix AGENTS.md, SPEC.md, la fase afectada i PROGRES.md; pot treballar sobre una
  fase `per validar`, `feta` o `bloquejada` i la deixa en `per validar` o `bloquejada`.
- `/valida <N>`: només després de validació humana; comprova que la fase és
  `per validar` i canvia només el seu estat a `feta`. No fa build/check/screenshot.
- `/qa`: revisió final humana. Comprova que les fases 1-10 són `feta`; la 11 pot
  estar `per validar`. Guia `npm --prefix projecte ci` i `npm run verify`; la persona revisa captures,
  consola i accessibilitat. No modifica codi ni PROGRES.md; tanca amb `/valida 11`.

## `check`
- Executa `npm run check` després de `npm run build`.
- És de només lectura: no modifica fitxers, no fa xarxa, no llegeix imatges ni obre
  cap navegador.
- Analitza les tres pàgines de `projecte/dist/` i els actius locals referenciats.
- No valida el contingut propi de la fase: textos, nombre de targetes, preus,
  disseny ni criteris d'acceptació.
- Comprovacions mínimes:
  1. `html` amb `lang`, `charset` i `viewport`; `title` no buit.
  2. Enllaços i rutes locals existents; cap `href` buit, `#` solt ni `javascript:`;
     àncores `#id` amb destinació; legals enllaçades des del peu i la nota del formulari.
  3. Totes les imatges tenen `alt` (buit només si són decoratives) i `src` local
     o de `placehold.co`.
  4. Tots els camps de formulari tenen `label` associada, `aria-label` o
     `aria-labelledby`; botons i enllaços tenen text accessible.
  5. Un sol `h1` per pàgina, ids únics i ordre de headings sense salts.
  6. Cap recurs extern de runtime ni CDN; només `placehold.co` per a imatges.
- Sortida: `CHECK OK` (codi 0) o `ERROR <fitxer>:<línia> · <regla> · <detall>` (codi 1); error d'execució, codi 2.
- Si `check` no existeix, falla o no es pot executar, atura't i bloqueja la fase.
- Corregeix només les troballes dels fitxers permesos i repeteix build i `check`
  (màxim 2 rondes). Si són fora dels fitxers permesos, bloqueja i reporta.
- `check` no substitueix el criteri d'acceptació: tots dos han de passar.

## `screenshot`
- Quan el build passi, executa `npm run screenshot`, encara que `check` hagi quedat bloquejat, perquè la persona revisi l'estat real.
- El script genera les captures de les tres pàgines en els viewports que defineixi.
  No els canviïs, no moguis els fitxers ni esborris captures.
- Reporta exactament les rutes que imprimeixi el script.
- Pots executar el script, però no obrir, llegir, descriure ni interpretar les imatges; no facis servir visió ni captures addicionals.
- No engeguis cap servidor manualment per fer les captures: el script se n'encarrega.
- El script també audita desbordament, consola, peticions fallides i recursos externs; si retorna `SCREENSHOT ERROR`, corregeix dins dels fitxers permesos o bloqueja.
- Si `screenshot` no existeix, falla o no genera les tres pàgines, bloqueja la fase.
- La validació de les captures és humana. Declara-la pendent i no afirmis que el
  resultat visual és correcte.
- Si la persona rebutja la validació, aplica només les correccions indicades dins dels fitxers permesos i repeteix build, `check` i `screenshot`.

## Regles dures
- No llegeixis imatges, captures, mockups ni SVG com a referència visual; executar `screenshot` no autoritza obrir ni interpretar les captures.
- No facis cap escriptura Git: `add`, `commit`, `push`, `tag`, `branch`, `checkout`
  ni `reset`. Només es permeten consultes de lectura com `git status` o `git diff`.
- No instal·lis dependències ni canviis `package.json` o `vite.config.js` si la
  fase no ho autoritza.
- No afegeixis CDN, serveis externs, analítiques ni formularis que enviïn dades.
- No esborris ni reescriguis codi aliè; fes edicions quirúrgiques i conserva ids, `data-*`, textos i accessibilitat.
- No deixis `TODO`, placeholders trencats ni enllaços sense destí.
- No refactoritzis codi aliè a la fase.
- No modifiquis `AGENTS.md`, `ENCARREC.md`, `SPEC.md` ni `FASES.md`.
- No crees ni modifiquis els scripts `check`, `screenshot` o `verify`; són eines externes.
- No editis `projecte/dist/` ni `projecte/node_modules/`.

## Mètode per a un model petit
- Treballa amb passos curts i verificables; no facis plans llargs.
- Llegeix només els fitxers necessaris; no exploris `projecte/node_modules` ni `projecte/dist` més enllà del que necessiten `check` i `screenshot`.
- Reutilitza els patrons i classes que ja existeixin al projecte.
- Fes una comprovació després de cada canvi rellevant.
- Si una tasca no és clara, atura't i pregunta; no inventis contingut ni API.
- Si el build o `check` fallen, intenta com a màxim dues correccions; després
  bloqueja la fase i explica l'error sense amagar-lo.
- Si necessites el servidor, atura'l amb `npm run stop` abans d'acabar.

## Criteris de qualitat
- Només s'han tocat els fitxers permesos i `PROGRES.md`.
- Totes les tasques de la fase estan completes.
- El criteri d'acceptació de `FASES.md` es compleix o es declara pendent.
- `npm run build` acaba sense errors i genera les tres pàgines.
- `npm run check` retorna codi 0 i `CHECK OK`.
- `npm run screenshot` genera les captures, l'auditoria runtime és neta i se'n reporten les rutes.
- No es fan afirmacions de verificació visual no comprovades.
- `PROGRES.md` deixa la fase en `per validar` o `bloquejada`, mai en `feta`.

## Format de resposta
Per a `/fase` i `/arregla`, respon amb aquestes vuit línies; per a `/qa`, taula i checklist; per a `/valida`, una línia:
`FASE: <N> · <títol> (<motiu de selecció>)`
`ESTAT: per validar | bloquejada | completada | projecte complet`
`FITXERS: <llista>`
`TASQUES: <fetes / pendents>`
`VERIFICACIÓ: build OK · check OK`
`CHECK: OK | <nombre de troballes>`
`SCREENSHOTS: <rutes generades>`
`NO VERIFICAT: validació humana de les captures`

## Condicions d'aturada
A `/fase`, atura't i pregunta si (a `/qa`, la fase 11 pot estar `per validar`):
- `PROGRES.md` és ambigu, malmès o no cobreix totes les fases;
- la primera fase no completada està `bloquejada` o `per validar`;
- cal tocar un fitxer no permès;
- `check`, `screenshot` o `verify` no existeixen, fallen o no es poden executar;
- hi ha troballes de `check` fora dels fitxers permesos;
- el build o `check` continuen fallant després de dues correccions;
- cal una decisió de producte, text o disseny no especificada;
- hi ha un conflicte entre documents.
