# SPEC · Landing de Nimbus

## Pàgines
- `index.html`: pàgina de presentació principal.
- `avis-legal.html`: avís legal, enllaçat des del peu.
- `privacitat.html`: política de privacitat, enllaçada des del peu i des de la nota del formulari.
- Totes en català, amb favicon i logotip existents; build multipàgina amb `base: './'`.

## Ordre de seccions
- **index.html:** capçalera → hero → funcions → preus → testimoni → contacte → peu.
- Capçalera: logotip, enllaços a Funcions, Preus, Testimoni i Contacte, CTA «Demana una demo»; fixa en desplaçar-se.
- Hero: etiqueta curta, títol, text de suport, botons «Demana una demo» i «Veure funcions», tres xifres i imatge del producte.
- Funcions: títol, introducció i tres targetes amb icona, títol i descripció.
- Preus: títol, tres plans (nom, preu, característiques, botó); el central marcat com a recomanat.
- Testimoni: cita, nom, càrrec i empresa.
- Contacte: títol, formulari (nom, correu, missatge), nota d'enllaç a privacitat i confirmació.
- Peu: logotip, eslògan, enllaços legals i de contacte, copyright 2026.
- **Pàgines legals:** capçalera simplificada → contingut legal → peu.
- Avís legal: titular, condicions d'ús, propietat intel·lectual, responsabilitat i legislació.
- Privacitat: responsable, dades, finalitat, base legal, conservació, drets i cookies.

## Ganxos per als scripts
- Ids: `#capcalera`, `#navegacio-principal`, `#menu-toggle`, `#menu-mobil`, `#contingut`, `#hero`, `#funcions`, `#preus`, `#testimoni`, `#contacte`, `#peu`, `#contingut-legal`.
- Menú: `data-menu-toggle` al botó, `data-menu-panel` al panell, `data-menu-link` als enllaços; `aria-controls="menu-mobil"` i `aria-expanded` sincronitzat.
- Formulari: `#formulari-contacte` amb `data-formulari-contacte`; camps `#nom`, `#correu`, `#missatge` amb `data-camp="nom|correu|missatge"`; errors `#error-nom`, `#error-correu`, `#error-missatge` amb `data-error`; estat `#estat-formulari` amb `data-estat`.
- Els scripts no han de dependre de cap altre selector ni de classes de presentació.

## Textos i noms ficticis permesos
- Paràgrafs i descripcions: *lorem ipsum* o text de farciment equivalent en català.
- Hero: etiqueta «Fet per a equips petits»; xifres «12.000 projectes», «98% d'equips satisfets», «3 h estalviades».
- Funcions: «Projectes», «Tasques» i «Vista d'equip».
- Preus: «Bàsic» 0 €, «Equip» 12 €/usuari/mes (recomanat), «Empresa» 24 €/usuari/mes.
- Testimoni: «Marta Puig», «Responsable de projectes», «Vela Studio».
- Contacte: placeholders «El teu nom», «nom@exemple.cat», «Explica'ns què necessites».
- Legal: «Nimbus Demo, S.L.», NIF «B-00000000», «Carrer de la Llum, 12, 08001 Barcelona», «hola@nimbus.example», data «Desembre de 2026».

## Paleta i tipografia
- Indigo del logotip: `nimbus-500 #6366f1`, amb escala `50 #eef2ff`, `100 #e0e7ff`, `200 #c7d2fe`, `300 #a5b4fc`, `400 #818cf8`, `600 #4f46e5`, `700 #4338ca`, `800 #3730a3`, `900 #312e81`, `950 #1e1b4b`.
- Neutres slate: fons `#f8fafc`, targetes blanques, text `#0f172a`, secundari `#475569`, vores `#e2e8f0`.
- Estats: èxit en verd, error en vermell, sempre amb text a més de color.
- Tipografia de sistema: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; jerarquia clara i espaiat generós.
- Targetes blanques, cantonades arrodonides, ombres molt subtils i transicions curtes.

## Menú
- Escriptori (`lg`): navegació visible; botó i panell mòbil ocults.
- Mòbil: el botó obre i tanca el panell, actualitza `aria-expanded` i l'etiqueta accessible («Obre el menú»/«Tanca el menú»).
- Tanca en triar un enllaç, en prémer Escape (retornant el focus al botó) i en passar a escriptori.
- Sense bloqueig de scroll; el panell no ha de quedar obert ni inaccessible amb teclat.

## Formulari
- No envia ni desa res: intercepta l'enviament i no fa cap petició de xarxa.
- Valida nom (mínim 2 caràcters), correu (format vàlid) i missatge (mínim 10), sense espais sobrants.
- Errors en català, en línia, amb `aria-invalid` i `aria-describedby`; focus al primer camp incorrecte.
- Confirmació visible amb `role="status"` i `aria-live="polite"`; no revela ni envia dades.
- En corregir un camp s'amaga el seu error; un nou enviament amaga la confirmació anterior.

## Criteris d'acceptació
- Amplades 320, 375, 768, 1024 i 1440 px sense desbordament horitzontal; funcions i preus passen d'1 a 3 columnes a `lg`.
- Navegació completa amb teclat, ordre lògic, focus visible, enllaç de salt i objectius tàctils de 44 px com a mínim.
- Contrast AA (4,5:1), `lang="ca"`, jerarquia de títols correcta, etiquetes de formulari, alt significatiu i respecte a `prefers-reduced-motion`.
- Enllaços interns correctes: àncores de la landing, legals des del peu i la nota del formulari, i retorn a la landing des de les legals; cap 404.
- Consola neta: sense errors ni avisos, ni recursos 404; sense CDN ni serveis externs (només placeholders de `placehold.co` si calen).
- `npm run build` genera les tres pàgines amb assets relatius i funciona amb `npm run preview`.
