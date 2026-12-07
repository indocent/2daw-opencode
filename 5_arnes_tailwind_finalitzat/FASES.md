# FASES · Construcció de la landing de Nimbus

Cada fase és una sessió. Els fitxers permesos són els únics que es poden editar; la resta és només lectura.
Ordre: base comuna, navegació, seccions segons `SPEC.md`, formulari, legals i validació final. Els ids, textos i regles són a `SPEC.md`.

## 1. Base comuna i navegació estàtica
**Objectiu:** deixar les tres pàgines amb estructura comuna i una base funcional sense JavaScript.
**Fitxers:** `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`.
**Tasques:** 1) definir contenidor, espaiat vertical, escala de títols, botons i targetes; 2) afegir enllaç de salt, capçalera amb logotip i navegació, `main` amb id i peu a les tres pàgines; 3) enllaçar àncores, CTA de demo i enllaços legals; 4) conservar favicon, títols, descripcions i rutes relatives; 5) comprovar el build i l'aspecte a 320 i 1440 px.
**Acceptació:** `npm run build` passa; les tres pàgines carreguen amb capçalera i peu; el salt arriba al contingut; no hi ha desbordament a 320 px.

## 2. Capçalera sticky i menú mòbil
**Objectiu:** fer la capçalera persistent i afegir el menú mòbil accessible.
**Fitxers:** `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`, `src/main.js`.
**Tasques:** 1) fer la capçalera sticky amb estat visual en desplaçar-se; 2) afegir botó i panell mòbil amb els ganxos i l'ARIA de `SPEC.md`; 3) sincronitzar `aria-expanded`, etiqueta i visibilitat en obrir i tancar; 4) tancar en triar enllaç, amb Escape retornant el focus i en arribar a `lg`; 5) amagar botó i panell a escriptori mantenint la navegació visible.
**Acceptació:** a 320 px el menú s'obre i tanca amb teclat i punter; Escape retorna el focus; els enllaços tanquen el panell; a 1024 px no apareix l'hamburguesa; consola neta.

## 3. Hero
**Objectiu:** construir la secció d'entrada amb text, accions, xifres i imatge del producte.
**Fitxers:** `index.html`, `src/style.css`.
**Tasques:** 1) afegir etiqueta, títol principal únic i text de suport; 2) crear els dos CTA amb les àncores correctes; 3) mostrar les tres xifres destacades; 4) col·locar la imatge del producte amb text alternatiu; 5) ajustar la composició d'una a dues columnes segons el breakpoint.
**Acceptació:** tots els elements del hero són visibles; els CTA porten a contacte i funcions; la imatge té alternativa; no hi ha desbordament entre 320 i 1440 px.

## 4. Funcions
**Objectiu:** presentar les tres funcions principals en targetes.
**Fitxers:** `index.html`, `src/style.css`.
**Tasques:** 1) afegir títol i introducció; 2) crear les tres targetes amb títol i descripció; 3) incloure icones SVG en línia amb tractament decoratiu; 4) disposar una columna a mòbil i tres a `lg`; 5) revisar espaiat, longitud de línia i llegibilitat.
**Acceptació:** hi ha exactament tres targetes amb icona, títol i descripció; la graella passa d'1 a 3 columnes a `lg`; cap text queda tallat a 320 px.

## 5. Preus
**Objectiu:** mostrar tres plans comparables amb el central recomanat.
**Fitxers:** `index.html`, `src/style.css`.
**Tasques:** 1) afegir títol i text de la secció; 2) construir els tres plans amb nom, preu, característiques i botó; 3) destacar el pla central amb el badge textual «Recomanat», no només amb color; 4) fer la graella d'1 a 3 columnes a `lg`; 5) alinear botons i característiques entre targetes.
**Acceptació:** els tres plans són complets i llegibles a 320 px; el central s'identifica pel text i no només pel color; tots els botons porten a contacte.

## 6. Testimoni
**Objectiu:** afegir una cita creïble amb atribució completa.
**Fitxers:** `index.html`, `src/style.css`.
**Tasques:** 1) crear la cita amb semàntica de citació; 2) afegir nom, càrrec i empresa; 3) incloure un avatar o marca fictícia amb alternativa correcta; 4) limitar l'amplada de lectura i centrar la composició; 5) revisar contrast i espaiat.
**Acceptació:** cita i atribució són visibles i llegibles; l'element té semàntica adequada; no hi ha desbordament ni problemes de contrast.

## 7. Contacte: estructura i privacitat
**Objectiu:** deixar el formulari complet a nivell estructural, sense validació avançada.
**Fitxers:** `index.html`, `src/style.css`, `src/main.js`.
**Tasques:** 1) afegir títol i text de contacte; 2) construir nom, correu i missatge amb etiquetes, ids i `data-*` de `SPEC.md`; 3) afegir la nota de privacitat enllaçada; 4) reservar la regió d'estat amb rol i live; 5) interceptar l'enviament perquè no surti de la pàgina.
**Acceptació:** tots els camps tenen etiqueta i ganxos correctes; l'enllaç de privacitat funciona; enviar el formulari no navega ni fa cap petició de xarxa.

## 8. Validació i confirmació del formulari
**Objectiu:** implementar la validació i el retorn visible sense enviar dades.
**Fitxers:** `index.html`, `src/style.css`, `src/main.js`.
**Tasques:** 1) validar nom, correu i missatge segons les regles de `SPEC.md`; 2) mostrar errors en línia associats amb `aria-invalid` i `aria-describedby`; 3) enfocar el primer camp incorrecte; 4) amagar l'error en corregir i la confirmació en un nou enviament; 5) mostrar confirmació amb `role="status"`, netejar el formulari i verificar que no hi ha xarxa, emmagatzematge ni dades a la URL.
**Acceptació:** un enviament buit o incorrecte mostra errors i focus adient; un enviament vàlid mostra la confirmació i buida els camps; no es fa cap petició ni s'emmagatzema res.

## 9. Avís legal
**Objectiu:** publicar l'avís legal amb el mateix marc visual que la landing.
**Fitxers:** `avis-legal.html`, `src/style.css`.
**Tasques:** 1) afegir títol, data i les seccions de l'avís legal indicades a `SPEC.md`; 2) incorporar les dades fictícies del titular; 3) mantenir capçalera i peu coherents; 4) enllaçar el retorn a la landing i la privacitat; 5) aplicar estils de text llarg i llistes amb amplada de lectura còmoda.
**Acceptació:** hi són tots els blocs requerits; els enllaços del peu, el retorn i el creuat funcionen; el contingut no desborda a 320 px.

## 10. Política de privacitat
**Objectiu:** publicar la privacitat i completar l'enllaç des del formulari.
**Fitxers:** `privacitat.html`, `src/style.css`.
**Tasques:** 1) afegir títol, data i les seccions de privacitat indicades a `SPEC.md`; 2) incloure responsable, dades, finalitat, base legal, conservació, drets i cookies; 3) mantenir capçalera i peu coherents; 4) enllaçar el retorn a la landing i l'avís legal; 5) verificar l'enllaç des de la nota del formulari i ajustar l'amplada de lectura.
**Acceptació:** hi ha tots els blocs requerits; el peu, el formulari i el retorn hi arriben; el contingut no desborda a 320 px.

## 11. Validació final
**Objectiu:** verificar l'entrega completa i corregir només defectes, sense afegir funcionalitats.
**Fitxers:** tots els existents, únicament per correccions mínimes; cap fitxer nou.
**Tasques:** 1) executar build i preview i comprovar les tres rutes i els assets relatius; 2) provar 320, 375, 768, 1024 i 1440 px sense desbordament; 3) recórrer tota la pàgina amb teclat, incloent salt, menú i formulari; 4) revisar contrast, jerarquia, alternatives i moviment reduït; 5) comprovar enllaços, 404, consola neta i absència de peticions del formulari.
**Acceptació:** es compleixen tots els criteris de `SPEC.md`; qualsevol canvi és una correcció mínima; el build torna a passar i la consola roman neta.
