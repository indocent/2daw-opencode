---
description: Revisió final humana de build, captures, consola i accessibilitat
agent: plan
---

Actua com a facilitador de la revisió final de Nimbus. No modifiquis cap fitxer
ni marquis cap fase com a `feta`: la decisió final és humana.

## 0. Estat previ
- Llegeix `AGENTS.md`, `SPEC.md`, `FASES.md` i `PROGRES.md`.
- Comprova que les fases 1-10 estan en estat `feta`. La fase 11 pot estar
  `per validar`; és l'objecte d'aquesta revisió.
- Si alguna altra fase està `pendent`, `en curs`, `per validar` o `bloquejada`,
  atura't i indica quines falten.

## 1. Build i verificació
- Executa `npm --prefix projecte ci` i `npm run verify` si els permisos ho permeten;
  si no, indica les comandes exactes perquè les executi la persona.
- Verifica que `projecte/dist/` conté `index.html`, `legal/avis-legal.html` i
  `legal/privacitat.html`.
- Mostra el resultat complet de build, check i screenshot.
- No corregeixis cap error en aquesta comanda.

## 2. Captures
- Llista les rutes que imprimeixi `npm run verify`.
- Si hi ha línies `AUDIT ERROR` (overflow, consola, peticions o recursos externs), inclou-les a la taula i deriva-les a `/arregla`.
- No obris, llegeixis, descriguis ni interpretis les imatges.
- Demana a la persona que revisi les captures a 320, 768 i 1440 px de les tres
  pàgines: jerarquia, espaiat, alineació, desbordaments, contrast visual, menú
  i formulari.

## 3. Consola
- Indica a la persona que executi `npm run preview` en un terminal i obri
  `http://localhost:4173/`, `/legal/avis-legal.html` i `/legal/privacitat.html`.
- Revisar a la consola del navegador:
  - [ ] cap error ni warning
  - [ ] cap petició fallida
  - [ ] cap recurs extern ni CDN
  - [ ] les imatges carreguen
  - [ ] el formulari no fa cap petició en enviar
- En acabar, atura el servidor amb Ctrl+C.

## 4. Accessibilitat
Marca cada punt com a OK o ERROR:
- [ ] navegació completa amb Tab/Shift+Tab, ordre lògic i focus visible
- [ ] skip link funcional
- [ ] menú mòbil: obre/tanca, Esc, clic fora/enllaç, retorn de focus i aria-expanded
- [ ] formulari: labels, errors inline, focus al primer error i confirmació
- [ ] un sol h1 per pàgina, jerarquia de headings i alt de les imatges
- [ ] contrast AA, prefers-reduced-motion i transicions curtes
- [ ] sense scroll horitzontal entre 320 i 1440 px

## 5. Resultat
- Revisa `git status --short` i `git diff --stat` per detectar canvis fora dels
  fitxers permesos de les fases; ignora els canvis preexistents.
- Presenta una taula `Comprovació | Resultat | Notes` amb build, check, captures,
  consola i accessibilitat.
- Per a cada defecte, indica `/arregla <descripció>`; no el corregeixis aquí.
- Si tot és correcte, indica a la persona que executi `/valida 11`. No marquis
  cap fase `feta` tu mateix.
