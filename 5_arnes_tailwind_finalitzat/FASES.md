# FASES · Landing de Nimbus

Punt de partida: l'scaffold Vite + Tailwind ja existeix dins de `projecte/` (`package.json`, `vite.config.js`, `src/main.js`, `src/style.css`, tres HTML buits i els scripts `dev`/`stop`). Els camins de fitxers de les fases són relatius a `projecte/`. Cada fase és una sessió; no se n'ha d'endur més d'una.

## Fase 1 · Base funcional i shell compartit
- **Objectiu:** deixar les tres pàgines navegables amb capçalera, contingut buit i peu comuns.
- **Fitxers permesos:** `index.html`, `legal/avis-legal.html`, `legal/privacitat.html`, `src/style.css`, `src/main.js`.
- **Tasques:** 1) completar `lang`, títol, meta viewport i favicon a les tres pàgines; 2) crear skip link, header amb logotip, nav i CTA, i `main`; 3) crear seccions buides amb ids `#inici`, `#funcions`, `#preus`, `#testimoni` i `#contacte` perquè les àncores del nav resolguin; 4) crear peu amb logotip, eslògan, enllaços legals/contacte i copyright 2026; 5) afegir a `style.css` contenidor, tipografia, espaiat i estats bàsics d'enllaços i botons; 6) comprovar que tots els enllaços interns existeixen.
- **Acceptació:** `npm run build` genera les tres pàgines, tots els enllaços interns i les àncores del nav responen sense 404; header i peu es veuen correctes a 320 i 1440 px.

## Fase 2 · Capçalera sticky i menú mòbil
- **Objectiu:** fer operable la navegació en mòbil i donar estat visual a la capçalera en desplaçar-se.
- **Fitxers permesos:** `index.html`, `legal/avis-legal.html`, `legal/privacitat.html`, `src/style.css`, `src/main.js`, `src/menu.js`.
- **Tasques:** 1) afegir `#menu-toggle`, `#menu-mobil` i els `data-*` del SPEC; 2) amagar el panell a `lg` i mostrar el botó per sota; 3) implementar obertura, tancament, Esc, clic fora i clic en enllaç amb retorn de focus; 4) sincronitzar `aria-expanded` i `aria-controls`; 5) aplicar estat sticky i ombra via `data-scrolled`; 6) importar `menu.js` des de `main.js`.
- **Acceptació:** amb teclat es pot obrir i tancar el menú, Esc tanca i retorna el focus, els enllaços tanquen el panell i `aria-expanded` canvia; funciona de 320 a 1023 px i el panell s'amaga a 1024 px.

## Fase 3 · Hero
- **Objectiu:** construir la primera secció de la landing amb el missatge i els CTA principals.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear o omplir la secció `#inici` amb etiqueta curta, `h1` i text de suport; 2) afegir els botons «Demana una demo» i «Veure funcions» amb àncores; 3) maquetar les tres xifres destacades; 4) inserir la imatge de producte des de `placehold.co` amb `alt` i dimensions; 5) adaptar l'espaiat i l'apilament a mòbil.
- **Acceptació:** a 320, 768 i 1440 px la secció no desborda; els CTA porten a `#contacte` i `#funcions`; la imatge carrega i té text alternatiu.

## Fase 4 · Funcions
- **Objectiu:** presentar les tres capacitats del producte amb targetes clares.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear o omplir la secció `#funcions` amb títol i introducció; 2) afegir tres targetes amb títol i descripció de farciment; 3) incloure icones SVG en línia amb `aria-hidden`; 4) muntar la graella d'una a tres columnes; 5) ajustar l'ancoratge perquè el header sticky no tapi el títol.
- **Acceptació:** es veuen exactament tres targetes, una columna per sota de 1024 px i tres columnes a partir de 1024 px; no hi ha icones externes i l'àncora deixa el títol visible.

## Fase 5 · Preus
- **Objectiu:** comparar els tres plans i destacar el recomanat.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear o omplir la secció `#preus` amb títol i introducció; 2) afegir els plans Bàsic, Equip i Empresa amb preus del SPEC; 3) llistar característiques i CTA de cada pla; 4) destacar el pla central amb badge i vora; 5) igualar alçades i alineació en escriptori.
- **Acceptació:** els tres plans mostren els preus correctes, el central és visualment el recomanat i no hi ha desbordament entre 320 i 1440 px.

## Fase 6 · Testimoni
- **Objectiu:** afegir una prova social breu i creïble.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear o omplir la secció `#testimoni`; 2) marcar la cita amb `blockquote`; 3) afegir nom, càrrec i empresa amb `figcaption`; 4) aplicar estil de targeta amb contrast suficient; 5) revisar l'ancoratge des del menú.
- **Acceptació:** la cita és semàntica, es llegeix amb contrast AA i l'enllaç «Testimoni» del menú hi arriba sense quedar tapada.

## Fase 7 · Contacte: estructura
- **Objectiu:** deixar el formulari complet i etiquetat, encara sense comportament.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear o omplir la secció `#contacte` amb títol i text; 2) muntar els camps nom, correu i missatge amb `label` associada; 3) afegir la nota de privacitat enllaçada; 4) crear `#form-estat` buit amb `role="status"`; 5) afegir el botó d'enviament i el layout responsive.
- **Acceptació:** cada camp té etiqueta associada, la nota enllaça a `legal/privacitat.html`, `#form-estat` existeix buit i el formulari no desborda a 320 px.

## Fase 8 · Contacte: validació i confirmació
- **Objectiu:** validar el formulari en client i confirmar l'enviament simulat.
- **Fitxers permesos:** `src/form.js`, `src/main.js`, `index.html`, `src/style.css`.
- **Tasques:** 1) validar nom, correu i missatge amb els mínims del SPEC; 2) mostrar errors en línia amb `aria-invalid` i `aria-describedby`; 3) bloquejar l'enviament real i evitar `fetch` i emmagatzematge; 4) enfocar el primer camp invàlid; 5) mostrar confirmació a `#form-estat` i netejar errors en editar; 6) importar `form.js` des de `main.js`.
- **Acceptació:** un enviament invàlid mostra els errors i el focus al primer camp; un de vàlid mostra la confirmació; la pestanya Network no registra cap petició i no es desa res.

## Fase 9 · Pàgines legals
- **Objectiu:** completar l'avís legal i la política de privacitat enllaçats.
- **Fitxers permesos:** `legal/avis-legal.html`, `legal/privacitat.html`, `src/style.css`.
- **Tasques:** 1) redactar les seccions de l'avís legal; 2) redactar les seccions de privacitat; 3) afegir l'enllaç de tornada a l'inici; 4) mantenir capçalera i peu coherents amb la landing; 5) revisar títols i metadades de cada pàgina.
- **Acceptació:** les dues pàgines contenen totes les seccions del SPEC, s'hi arriba des del peu i des de la nota del formulari, i apareixen a `projecte/dist/`.

## Fase 10 · Accessibilitat, responsive i moviment
- **Objectiu:** polir l'experiència en tots els breakpoints sense afegir funcionalitats.
- **Fitxers permesos:** tots els HTML, `src/style.css`, `src/menu.js`, `src/form.js`, `src/main.js`.
- **Tasques:** 1) revisar 320, 768 i 1440 px buscant desbordaments; 2) assegurar focus visible i contrast AA; 3) ordenar headings i landmarks amb un sol `h1` per pàgina; 4) revisar `alt`, etiquetes i atributs ARIA; 5) respectar `prefers-reduced-motion` i limitar transicions a 150–250 ms; 6) corregir els defectes trobats.
- **Acceptació:** no hi ha scroll horitzontal entre 320 i 1440 px, tota la pàgina és operable amb teclat amb focus visible i cada pàgina té un sol `h1`.

## Fase 11 · Validació final
- **Objectiu:** verificar el lliurament complet sense introduir funcionalitats noves.
- **Fitxers permesos:** cap de nou; només correccions puntuals si la validació detecta un defecte.
- **Tasques:** 1) fer `npm --prefix projecte ci` i `npm run verify` des de zero; 2) servir `projecte/dist/` amb `npm run preview` i recórrer tots els enllaços; 3) provar menú i formulari només amb teclat; 4) comprovar Network i consola del navegador; 5) capturar les tres pàgines a 320, 768 i 1440 px; 6) repassar la llista d'acceptació del SPEC.
- **Acceptació:** `npm --prefix projecte ci && npm run verify` acaba sense errors, les tres pàgines es generen, no hi ha enllaços trencats ni errors de consola i es compleixen tots els criteris del SPEC.
