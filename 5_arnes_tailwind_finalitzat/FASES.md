# FASES · Construcció de la landing de Nimbus

Onze fases d'una sessió cadascuna, de la base comuna al contingut, les pàgines legals, el tancament i l'auditoria. No s'inicia una fase fins que l'anterior compleix la seva acceptació; els detalls de contingut, estil i accessibilitat són a `SPEC.md`. Cada fase es tanca amb `npm run build`, `npm run validate` i `npm run screenshots`; la revisió visual és humana.

## Fase 1 · Base, capçalera i menú
- **Objectiu:** deixar una base funcional amb estructura comuna, capçalera sticky, navegació d'escriptori i menú mòbil operatiu.
- **Fitxers permesos:** `index.html`, `src/style.css`, `src/main.js`.
- **Tasques:** 1) definir contenidor i ritme vertical comuns; 2) afegir enllaç de salt i capçalera amb logotip, navegació i CTA; 3) muntar botó i panell mòbil amb ARIA; 4) implementar obertura, tancament, Escape, retorn de focus i reset en escriptori; 5) revisar ordre de focus i amplada a 320 i 1440 px; 6) crear els destins buits de les àncores de navegació.
- **Acceptació:** `npm run build` i `npm run validate` passen i, a 320 px, el menú s'obre i es tanca amb teclat sense desbordament.

## Fase 2 · Hero
- **Objectiu:** completar la primera pantalla amb el missatge, els CTAs, les xifres i la imatge del producte.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear la secció amb etiqueta, títol i text de suport; 2) afegir els dos botons; 3) maquetar les tres xifres; 4) incorporar una imatge local amb text alternatiu i comportament responsive; 5) ajustar la composició d'una a dues columnes.
- **Acceptació:** a 320 i 1440 px es veuen tots els elements del hero, la imatge té `alt` i no hi ha desbordament.

## Fase 3 · Funcions
- **Objectiu:** presentar les tres capacitats principals en targetes clares.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir títol i introducció; 2) crear tres targetes amb icona local, títol i descripció; 3) muntar la graella d'una a tres columnes; 4) unificar vores, espaiat i ombres de les targetes; 5) revisar la semàntica de la llista.
- **Acceptació:** a `lg` hi ha exactament tres targetes en tres columnes; per sota, una columna i cap desbordament.

## Fase 4 · Preus
- **Objectiu:** comparar tres plans i fer evident el recomanat.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir títol i text introductori; 2) crear els tres plans amb nom, preu i característiques; 3) afegir un botó per pla; 4) destacar el central amb badge i vora, no només amb color; 5) muntar la graella d'una a tres columnes.
- **Acceptació:** el pla recomanat s'identifica sense percebre el color i la graella passa d'una a tres columnes a `lg`.

## Fase 5 · Testimoni
- **Objectiu:** aportar credibilitat amb una cita breu i ben atribuïda.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) crear la secció i la cita; 2) afegir nom, càrrec i empresa; 3) incorporar un signe de cita decoratiu ocult a lectors; 4) centrar i limitar l'amplada del text; 5) comprovar contrast i lectura a 320 px.
- **Acceptació:** la cita és semàntica, l'atribució és visible i el conjunt compleix contrast AA a 320 px.

## Fase 6 · Contacte: estructura
- **Objectiu:** deixar preparada la secció de contacte i el formulari accessible, encara sense comportament.
- **Fitxers permesos:** `index.html`, `src/style.css`.
- **Tasques:** 1) afegir títol i text de suport; 2) crear els camps de nom, correu i missatge amb etiquetes, `autocomplete` i obligatorietat; 3) reservar els missatges d'error i la zona d'estat; 4) afegir la nota de privacitat i el botó d'enviament; 5) revisar etiquetes i ordre de tabulació.
- **Acceptació:** tots els camps tenen etiqueta associada i existeixen les zones d'error i estat, buides abans d'enviar.

## Fase 7 · Formulari: validació
- **Objectiu:** validar el formulari i mostrar una confirmació sense enviar ni desar dades.
- **Fitxers permesos:** `index.html`, `src/main.js`, `src/style.css`.
- **Tasques:** 1) interceptar l'enviament; 2) validar els camps sense espais sobrants; 3) mostrar errors en línia i connectar-los amb ARIA; 4) enfocar el primer camp incorrecte; 5) mostrar i netejar la confirmació, sense xarxa ni emmagatzematge.
- **Acceptació:** un enviament invàlid bloqueja i enfoca el primer error; un de vàlid mostra confirmació i no genera cap petició.

## Fase 8 · Avís legal
- **Objectiu:** publicar l'avís legal amb una capçalera simplificada i contingut llegible.
- **Fitxers permesos:** `avis-legal.html`, `src/style.css`.
- **Tasques:** 1) completar capçalera, títol i descripció de la pàgina; 2) afegir una capçalera simplificada amb retorn; 3) redactar els cinc blocs legals; 4) afegir data de revisió; 5) aplicar estils de text llarg i revisar 320 px.
- **Acceptació:** la pàgina compila, mostra els cinc blocs i no té desbordament a 320 px.

## Fase 9 · Política de privacitat
- **Objectiu:** publicar la política de privacitat i connectar-la amb l'avís legal.
- **Fitxers permesos:** `privacitat.html`, `src/style.css`.
- **Tasques:** 1) completar capçalera, títol i descripció; 2) reutilitzar la capçalera simplificada; 3) redactar els blocs de responsable, dades, finalitat, base, conservació, drets i cookies; 4) afegir data de revisió; 5) enllaçar amb l'avís legal.
- **Acceptació:** la pàgina compila, mostra tots els blocs i l'enllaç a l'avís legal resol sense error.

## Fase 10 · Peu i enllaços
- **Objectiu:** tancar les tres pàgines amb el peu complet i tots els enllaços connectats.
- **Fitxers permesos:** `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`.
- **Tasques:** 1) crear el peu amb logotip, eslògan, contacte, legals i copyright; 2) afegir-lo a les tres pàgines; 3) enllaçar la nota de privacitat del formulari; 4) afegir retorns a la landing des de les legals; 5) verificar totes les àncores i enllaços.
- **Acceptació:** el peu apareix a les tres pàgines i cap enllaç intern ni àncora queda sense destí.

## Fase 11 · Validació final
- **Objectiu:** auditar el conjunt acabat sense afegir funcionalitats ni contingut nou.
- **Fitxers permesos:** cap fitxer font; només lectura, execució i artefactes de validació.
- **Tasques:** 1) executar `npm run build` i `npm run validate` i obrir preview; 2) comprovar les cinc amplades i l'absència d'overflow; 3) provar menú i formulari amb teclat; 4) revisar accessibilitat, contrast i focus; 5) verificar enllaços, 404 i consola; 6) executar `npm run screenshots -- --widths 320,375,768,1024,1440`.
- **Acceptació:** la checklist completa (build, amplades, teclat, accessibilitat, enllaços i consola) passa sense cap fallada; qualsevol fallada es corregeix a la fase d'origen.
