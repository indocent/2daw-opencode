# AGENTS.md

## Context
- Landing de Nimbus en català; el codi Vite viu a `projecte/` i l'arnès a l'arrel.
- Stack: npm, Vite 8.4.1, Tailwind 4.3.5 i build multipàgina.
- Prioritats: `FASES.md` (abast), `SPEC.md` (detall) i `ENCARREC.md` (context); si hi ha conflicte, pregunta.
- `PROGRES.md` és l'única font d'estat: `| Fase | Estat | Nota |`.
- Estats: `pendent`, `en curs`, `per validar`, `feta`, `bloquejada`.

## `/fase`
- Abans de tocar res, llegeix `AGENTS.md`, `SPEC.md`, `FASES.md` i la fase indicada.
- Sense número, tria per ordre: `en curs`, `per validar` (demana validació i atura't) o `pendent` de número més baix. Si la primera no completada és `bloquejada`, atura't.
- Si `PROGRES.md` no existeix, crea'l amb totes les fases en `pendent`. Si és ambigu o incomplet, pregunta.
- No dedueixis l'estat del codi ni de Git; llegeix `PROGRES.md`.
- Una invocació = una fase. No avancis ni barregis fases.
- Marca la fase `en curs`; fes només els canvis dels «Fitxers permesos».
- Abans d'editar, resumeix en 5 línies: fase, objectiu, fitxers, tasques i acceptació.
- Acaba amb `npm run verify` i deixa la fase en `per validar` o `bloquejada`.
- No marquis mai `feta`: només `/valida` ho pot fer.
- Si `/fase N` assenyala una fase `feta`, avisa i no la refacis.
- `PROGRES.md` és l'únic fitxer permès fora de la fase; no en canviïs el contingut ni l'ordre.
- Si totes les fases són `feta`, respon «projecte complet» i no editis res.

## Comandes
- `/arregla <defecte>`: un sol defecte, canvi mínim i sense refactoritzar; llegeix AGENTS/SPEC/FASES/PROGRES i deixa la fase en `per validar` o `bloquejada`.
- `/valida <N>`: només després de validació humana; comprova que la fase és `per validar` i canvia només l'estat a `feta`.
- `/qa`: revisió final humana; fases 1-10 `feta`, la 11 pot ser `per validar`; guia `npm --prefix projecte ci` i `npm run verify`, i revisa captures, consola i accessibilitat. No modifica codi ni `PROGRES.md`.

## Verificació
- `npm run verify` = build → check → screenshot.
- `check` comprova estructura, enllaços, imatges, formularis, accessibilitat i `PROGRES.md`; corregeix només les troballes dels fitxers permesos (màxim 2 rondes).
- `screenshot` genera les captures i audita overflow, consola, peticions fallides i recursos externs. Reporta les rutes; no obris ni interpretis les imatges: són per a validació humana.
- Si `verify` falla, intenta com a màxim dues correccions; després bloqueja i reporta l'error.
- Si una fase necessita validació visual, deixa-la en `per validar` i atura't.

## Regles
- No facis escriptures Git: només `git status` i `git diff`.
- No instal·lis dependències ni canviïs `package.json` o `vite.config.js` sense autorització de la fase.
- No afegeixis CDN, serveis externs, analítiques ni formularis que enviïn dades.
- No llegeixis imatges, captures, mockups ni SVG com a referència visual.
- No esborris ni refactoritzis codi aliè; conserva ids, `data-*`, textos i accessibilitat.
- No deixis `TODO` ni enllaços trencats.
- No modifiquis `AGENTS.md`, `ENCARREC.md`, `SPEC.md` ni `FASES.md`.
- No modifiquis els scripts `check`, `screenshot` o `verify`.
- No editis `projecte/dist/` ni `projecte/node_modules/`.

## Model petit
- Passos curts i verificables; no facis plans llargs.
- Llegeix només el necessari; no exploris `projecte/node_modules` ni `projecte/dist`.
- Reutilitza els patrons existents i comprova després de cada canvi.
- Si una tasca no és clara, atura't i pregunta; no inventis contingut ni API.

## Qualitat
- Només s'han tocat els fitxers permesos i `PROGRES.md`.
- Tasques fetes i acceptació complerta o declarada pendent.
- `npm run verify` acaba bé i l'auditoria runtime és neta.
- `PROGRES.md` queda en `per validar` o `bloquejada`, mai en `feta`.

## Resposta
`/fase` i `/arregla`:
`FASE: <N> · <títol> (<motiu>)`
`ESTAT: per validar | bloquejada | completada | projecte complet`
`FITXERS: <llista>`
`TASQUES: <fetes / pendents>`
`VERIFICACIÓ: build OK · check OK`
`CHECK: OK | <nombre de troballes>`
`SCREENSHOTS: <rutes generades>`
`NO VERIFICAT: validació humana de les captures`
`/qa`: taula i checklist. `/valida`: una línia.

## Atura't si
- `PROGRES.md` és ambigu o incomplet.
- La primera fase no completada està `bloquejada` o `per validar`.
- Cal tocar un fitxer no permès.
- Hi ha troballes de `check` fora dels fitxers permesos.
- `verify` falla després de dues correccions.
- Cal una decisió de producte, text o disseny.
- Hi ha conflicte entre documents.
