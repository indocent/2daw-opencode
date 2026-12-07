# SPEC · Landing de Nimbus

## 1. Abast
- Projecte nou amb npm + Vite + Tailwind CSS 4; build multipàgina reproduïble.
- Tot en català, amb textos de farciment; sense CDN ni serveis externs en runtime (només imatges `placehold.co`).
- Mobile-first, sense desbordament horitzontal entre 320 i 1440 px.
- Formulari només de demostració: no envia ni desa dades.

## 2. Pàgines a generar
1. `index.html` — landing principal.
2. `legal/avis-legal.html` — avís legal.
3. `legal/privacitat.html` — política de privacitat.
- Les tres comparteixen capçalera, peu, favicon i paleta; les legals inclouen tornada a l'inici.

## 3. Seccions i ordre
### Landing (`index.html`)
1. Salt al contingut i capçalera sticky: logotip, navegació (Funcions, Preus, Testimoni, Contacte) i CTA «Demana una demo».
2. Hero: etiqueta curta, títol, text de suport, botons «Demana una demo» i «Veure funcions», tres xifres destacades i imatge del producte.
3. Funcions: títol, introducció breu i tres targetes amb icona, títol i descripció.
4. Preus: títol, introducció i tres plans (nom, preu, característiques, CTA); el central destacat com a recomanat.
5. Testimoni: cita curta, nom, càrrec i empresa.
6. Contacte: títol, text, formulari (nom, correu, missatge), nota de privacitat enllaçada i zona d'estat.
7. Peu: logotip, eslògan, enllaços legals i de contacte, i copyright 2026.

### Pàgines legals
- `avis-legal.html`: títol, titular, objecte, propietat intel·lectual, responsabilitat i legislació aplicable.
- `privacitat.html`: títol, responsable, dades tractades, finalitat i base legal, drets, conservació, cookies i contacte.
- Ordre comú: capçalera simple, contingut, enllaç de tornada i peu.

## 4. Ids i data-* per als scripts
- Scripts: `menu.js` (menú i estat de la capçalera) i `form.js` (validació i confirmació).
- Àncores: `#inici`, `#funcions`, `#preus`, `#testimoni`, `#contacte`.
- Menú: `#menu-toggle` (botó), `#menu-mobil` (panell), `data-menu-toggle`, `data-menu-panel`, `data-menu-link`; estat a `aria-expanded` i `aria-controls`.
- Capçalera: `data-header` i atribut d'estat `data-scrolled` en desplaçar-se.
- Formulari: `#form-demo`, `#camp-nom`, `#camp-correu`, `#camp-missatge`, `#form-estat`; `data-camp`, `data-errors`, `data-error-for` i `data-estat` (`idle`, `error`, `exit`).

## 5. Textos i noms ficticis
- Marca: Nimbus; eslògan «La feina en equip, sense soroll.».
- Titular legal: Nimbus Software, S.L., NIF B-12345678, Barcelona.
- Plans: «Bàsic» 0 €, «Equip» 12 €/usuari/mes (recomanat), «Empresa» 29 €/usuari/mes.
- Xifres: 500+ equips, 12.000 tasques, 99,9 % disponibilitat.
- Testimoni: «Marta Solé», cap de projectes, «Estudi Bruma».
- Contacte: `hola@nimbus.example`, telèfon i adreça ficticis.
- Cos de text: *lorem ipsum* o farciment similar, to proper i directe.

## 6. Paleta i tipografia
- Primari indigo `#6366f1`; suaus indigo `#e0e7ff` i blau `#93c5fd`.
- Text `#0f172a` i `#1e293b`; secundari `#64748b`; fons `#f8fafc` i `#ffffff`; vores `#e2e8f0`.
- Focus visible amb anell indigo; contrast mínim AA.
- Tipografia de sistema (system-ui, -apple-system, Segoe UI, sans-serif), jerarquia clara i espaiat generós.

## 7. Comportament
- Menú mòbil (per sota de `lg`): obre i tanca amb el botó, actualitza `aria-expanded`, tanca amb Esc, amb clic en un enllaç o fora; retorna el focus al botó; es tanca en passar a escriptori.
- Capçalera sticky amb ombra discreta en desplaçar-se; les àncores compensen l'alçada del header.
- Formulari: validació en enviar i en sortir del camp; nom ≥ 2 caràcters, correu vàlid, missatge ≥ 10; errors inline amb `aria-invalid` i `aria-describedby`; focus al primer error; confirmació visible amb `role="status"`; cap petició de xarxa ni emmagatzematge.
- Transicions curtes (150–250 ms) i respecte a `prefers-reduced-motion`.

## 8. Criteris d'acceptació
- `npm run build` genera les tres pàgines a `projecte/dist/` sense errors; `npm run dev` funciona.
- Sense desbordament horitzontal entre 320 i 1440 px; layout correcte a mòbil, tauleta i escriptori.
- Navegació completa amb teclat, focus visible i ordre lògic; menú mòbil operable i anunciat correctament.
- El formulari mostra errors i confirmació sense fer cap petició ni desar res.
- Cap enllaç trencat ni error a la consola; imatges amb text alternatiu; un sol `h1` per pàgina.
- Legals accessibles des del peu i des de la nota del formulari; copyright 2026; favicon coherent.
