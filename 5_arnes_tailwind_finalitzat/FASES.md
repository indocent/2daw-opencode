# FASES · Construcció de la landing de Nimbus

Cada fase és una sessió de treball. Els fitxers permesos són els únics que es poden editar en aquella fase; la resta és només lectura. Els textos i valors surten de `SPEC.md`.

## Fase 1 · Base comuna i navegació estàtica
- **Objectiu:** deixar les tres pàgines amb estructura comuna, estils base i navegació funcional sense JavaScript.
- **Fitxers permesos:** `src/style.css`, `index.html`, `avis-legal.html`, `privacitat.html`.
- **Tasques:** 1) definir contenidor, espaiat vertical, escala de títols, botons i targetes; 2) afegir enllaç de salt, capçalera amb logotip i navegació, contenidor principal amb id i peu a les tres pàgines; 3) enllaçar àncores, CTA de demo i enllaços legals; 4) mantenir favicon, títols, descripcions i rutes relatives; 5) comprovar el build i l'aspecte a 320 i 1440 px.
- **Acceptació:** `npm run build` passa, les tres pàgines carreguen amb capçalera i peu, el salt arriba al contingut i no hi ha desbordament a 320 px.

## Fase 2 · Capçalera sticky i menú mòbil
- **Objectiu:** fer la capçalera persistent i afegir un menú mòbil accessible.
- **Fitxers permesos:** `src/style.css`, `src/main.js`, `index.html`, `avis-legal.html`, `privacitat.html`.
- **Tasques:** 1) fer la capçalera sticky amb estat visual en desplaçar-se; 2) afegir botó i panell mòbil amb els ganxos i l'ARIA de `SPEC.md`; 3) implementar obertura i tancament sincronitzant `aria-expanded` i l'etiqueta; 4) tancar en triar enllaç, amb Escape retornant el focus i en arribar a `lg`; 5) amagar botó i panell a escriptori mantenint la navegació visible.
- **Acceptació:** a 320 px el menú s'obre i tanca amb teclat i punter, Escape retorna el focus, els enllaços tanquen el panell i a 1024 px no apareix l'hamburguesa; consola neta.

## Fase 3 · Hero
- **Objectiu:** construir la secció d'entrada amb text, accions, xifres i imatge del producte.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir etiqueta, títol i text de suport; 2) crear els dos CTA amb les àncores correctes; 3) mostrar les tres xifres destacades; 4) col·locar la imatge del producte amb text alternatiu; 5) ajustar la composició d'una a dues columnes sense trencar mòbil.
- **Acceptació:** tots els elements del hero són visibles, els CTA porten a contacte i funcions, la imatge té alternativa i no hi ha desbordament entre 320 i 1440 px.

## Fase 4 · Funcions
- **Objectiu:** presentar les tres funcions principals en targetes.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir títol i introducció; 2) crear les tres targetes amb títol i descripció; 3) incloure icones SVG en línia amb tractament decoratiu; 4) disposar una columna a mòbil i tres a `lg`; 5) revisar espaiat, longitud de línia i llegibilitat.
- **Acceptació:** hi ha exactament tres targetes amb icona, títol i descripció; la graella passa d'1 a 3 columnes a `lg` i cap text queda tallat a 320 px.

## Fase 5 · Preus
- **Objectiu:** mostrar tres plans comparables amb el central recomanat.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir títol i text de la secció; 2) construir els tres plans amb nom, preu, característiques i botó; 3) destacar el pla central amb badge textual «Recomanat», no només amb color; 4) graella d'1 a 3 columnes a `lg`; 5) alinear botons i característiques entre targetes.
- **Acceptació:** els tres plans són complets i llegibles a 320 px, el central s'identifica pel text i no només pel color, i els botons porten a contacte.

## Fase 6 · Testimoni
- **Objectiu:** afegir una cita creïble amb atribució completa.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear la cita amb semàntica de citació; 2) afegir nom, càrrec i empresa; 3) incloure un avatar o marca fictícia amb alternativa correcta; 4) limitar l'amplada de lectura i centrar la composició; 5) revisar contrast i espaiat.
- **Acceptació:** cita i atribució són visibles i llegibles, l'element té semàntica adequada i no genera desbordament ni problemes de contrast.

## Fase 7 · Contacte: estructura i privacitat
- **Objectiu:** deixar el formulari complet a nivell estructural, sense validació avançada.
- **Fitxers permesos:** `index.html`, `src/style.css`, `src/main.js`.
- **Tasques:** 1) afegir títol i text de contacte; 2) construir els camps de nom, correu i missatge amb etiquetes, ids i `data-*` de `SPEC.md`; 3) afegir la nota de privacitat enllaçada; 4) reservar la regió d'estat amb rol i live; 5) interceptar l'enviament perquè no surti de la pàgina.
- **Acceptació:** tots els camps tenen etiqueta i ganxos correctes, l'enllaç de privacitat funciona i enviar el formulari no navega ni fa cap petició de xarxa.

## Fase 8 · Validació i confirmació del formulari
- **Objectiu:** implementar la validació i el retorn visible sense enviar dades.
- **Fitxers permesos:** `src/main.js`, `index.html`, `src/style.css`.
- **Tasques:** 1) validar nom, correu i missatge segons les regles de `SPEC.md`; 2) mostrar errors en línia associats amb `aria-invalid` i `aria-describedby`; 3) enfocar el primer camp incorrecte; 4) amagar l'error en corregir i la confirmació en un nou enviament; 5) mostrar confirmació amb `role="status"`, netejar el formulari i verificar que no hi ha xarxa, emmagatzematge ni dades a la URL.
- **Acceptació:** un enviament buit o incorrecte mostra errors i focus adient; un enviament vàlid mostra la confirmació i buida els camps; no es fa cap petició ni s'emmagatzema res.

## Fase 9 · Pàgines legals
- **Objectiu:** publicar l'avís legal i la política de privacitat amb el mateix marc visual.
- **Fitxers permesos:** `avis-legal.html`, `privacitat.html`, `src/style.css`.
- **Tasques:** 1) redactar els blocs de l'avís legal indicats a `SPEC.md`; 2) redactar els blocs de privacitat indicats; 3) afegir capçalera simplificada, contenidor legal i peu; 4) enllaçar les legals entre elles i amb la landing; 5) aplicar estils de text llarg i llistes amb amplada de lectura còmoda.
- **Acceptació:** cada pàgina conté tots els blocs requerits, els enllaços creuats i de retorn funcionen i el contingut no desborda a 320 px.

## Fase 10 · Validació final
- **Objectiu:** verificar l'entrega completa i corregir només defectes detectats, sense afegir funcionalitats.
- **Fitxers permesos:** els existents, únicament per correccions mínimes; cap fitxer nou.
- **Tasques:** 1) executar build i preview i comprovar les tres rutes i els assets relatius; 2) provar 320, 375, 768, 1024 i 1440 px sense desbordament; 3) recórrer tota la pàgina amb teclat, incloent salt, menú i formulari; 4) revisar contrast, jerarquia, alternatives i moviment reduït; 5) comprovar enllaços, 404, consola neta i absència de peticions del formulari; 6) provar `npm run stop` i recollir el resultat.
- **Acceptació:** es compleixen tots els criteris d'acceptació de `SPEC.md`; qualsevol canvi és una correcció mínima, el build torna a passar i la consola roman neta.
