# Encàrrec · Landing page de Nimbus

- **Client:** Nimbus
- **Projecte:** Pàgina de presentació del producte (*landing page*)
- **Destinatari:** Desenvolupador web
- **Versió:** 1.0 · Desembre de 2026
- **Textos:** [`COPY.md`](./COPY.md)

---

## 1. Qui som

Nimbus és una petita empresa de vuit persones que ha creat una eina de gestió d'equips. Ajudem equips petits i mitjans a organitzar projectes, repartir tasques i veure en tot moment quin és l'estat de la feina, sense complicar-se amb eines massa grans.

El producte ja està en funcionament i té els primers clients. Ara necessitem una pàgina de presentació que expliqui bé què fem, a qui ajudem i com poden provar Nimbus els equips que encara no ens coneixen.

---

## 2. Motiu de l'encàrrec

Volem crear **des de zero** la nostra *landing page*. No partim d'una pàgina anterior ni d'una plantilla de landing prefabricada: us demanem que construïu l'aparença i el comportament de la pàgina a partir del contingut i de la maqueta que us facilitem. Podeu fer servir les eines de desenvolupament que s'indiquen als requisits tècnics; el que no volem és una plantilla tancada que substitueixi el disseny.

L'objectiu no és només que quedi bé. Volem una pàgina clara, creïble i fàcil de fer servir, que ens ajudi a explicar el producte i a rebre sol·licituds de demo.

---

## 3. Objectius del projecte

- Explicar què és Nimbus i per a qui és en els primers segons.
- Transmetre confiança: som un equip petit, proper i seriós.
- Presentar les funcions principals i els plans de preus.
- Donar a conèixer l'opinió d'un client.
- Facilitar que les persones interessades ens escriguin.
- Deixar una base que puguem actualitzar fàcilment en el futur.

---

## 4. Públic objectiu

Ens adrecem principalment a:

- Responsables d'equips de 5 a 50 persones.
- Persones que coordinen projectes i necessiten veure l'estat de la feina.
- Empreses que han provat eines massa complexes i busquen una alternativa senzilla.
- Equips que treballen en remot o de manera híbrida.

El to ha de ser proper, directe i professional. Volem parlar clar, sense paraules buides ni promeses exagerades.

---

## 5. Abast del projecte

Heu de construir una **pàgina principal**, formada per les seccions següents, i les **pàgines secundàries legals** que calguin per enllaçar la política de privacitat i els enllaços legals del peu:

1. **Capçalera**: logotip, navegació i un botó.
2. **Secció principal (hero)**: etiqueta, títol, text, dos botons, tres xifres i una imatge.
3. **Funcions**: títol i una graella de tres targetes.
4. **Preus**: tres plans, amb el del mig destacat.
5. **Testimoni**: una cita d'un client.
6. **Contacte**: formulari amb nom, correu i missatge.
7. **Peu**: logotip, eslògan, enllaços i copyright.

La pàgina principal és la peça central de l'encàrrec. Les pàgines legals són secundàries: han de ser clares i accessibles, però no han de distreure del contingut comercial.

La maqueta adjunta, [`mockup.svg`](./mockup.svg), mostra la disposició objectiu en mòbil i en escriptori. És una referència de composició, no un disseny immodificable: si detecteu una millora de llegibilitat o d'usabilitat, proposeu-la abans de fer-la.

---

## 6. Contingut de les seccions

### 6.1 Capçalera

- Logotip de Nimbus, enllaçat a l'inici de la pàgina.
- Navegació amb els enllaços: **Funcions**, **Preus**, **Testimoni** i **Contacte**. Cada enllaç ha d'apuntar a la secció corresponent.
- Un botó principal per demanar una demo, que ha d'enllaçar amb la secció de contacte.
- La capçalera s'ha de mantenir visible quan la persona es desplaça per la pàgina.
- En mòbil, la navegació s'amaga i apareix un botó de menú amb una etiqueta accessible. El menú s'ha de poder obrir i tancar amb teclat, ha d'actualitzar el seu estat accessible i s'ha de tancar en triar un enllaç o amb Escape. En tauleta i escriptori, es mostra la navegació completa.

### 6.2 Hero

- Una etiqueta curta que contextualitzi el producte.
- Un títol principal clar i directe.
- Un paràgraf de suport que expliqui el benefici principal.
- Dos botons: un d'acció principal i un de secundari. El principal ha d'enllaçar amb la secció de contacte; el secundari, amb la secció de funcions.
- Tres xifres destacades amb el seu significat (per exemple, equips que ja utilitzen Nimbus, valoració mitjana o estalvi de temps).
- Una imatge o il·lustració del producte. Podeu fer servir una imatge placeholder de `placehold.co`.
- En mòbil i tauleta, el contingut i la imatge s'apilen en una columna. En escriptori, es distribueixen en dues columnes.

### 6.3 Funcions

- Un títol de secció i un text breu d'introducció.
- Tres targetes amb una icona, un títol i una descripció curta.
- Les targetes han de tenir el mateix pes visual i un espaiat coherent.
- En mòbil es veuran en una columna, en tauleta en dues i en escriptori en tres.

### 6.4 Preus

- Un títol de secció i un text introductori.
- Tres plans amb nom, preu, llista de característiques i botó d'acció.
- El pla del mig ha de quedar **destacat** visualment, amb una etiqueta que indiqui que és el recomanat.
- Els tres plans han de ser fàcils de comparar.
- En mòbil i tauleta es mostraran en una columna; en escriptori, en tres columnes. Els botons dels plans han d'enllaçar amb la secció de contacte.

### 6.5 Testimoni

- Una cita curta i creïble d'un client.
- Nom, càrrec i empresa de la persona que la diu.
- Si cal, una fotografia, un avatar amb inicials o el logotip de l'empresa. Si feu servir una fotografia, pot ser un placeholder de `placehold.co`.
- Ha de quedar clar que és una opinió versemblant, no un text genèric.

### 6.6 Contacte

- Un títol i un text breu que convidi a escriure.
- Formulari amb els camps: **nom**, **correu electrònic** i **missatge**.
- Un botó per enviar el formulari.
- Una nota de privacitat amb enllaç a la pàgina de privacitat.
- Missatges clars si falta informació o si hi ha un error.
- Confirmació visible quan el formulari es validi correctament. Com que aquesta fase és una maqueta, la confirmació ha d'indicar que es tracta d'una demostració i que no s'ha enviat cap dada.
- El formulari no ha d'enviar dades reals ni connectar-se a cap servei extern.

### 6.7 Peu

- Logotip de Nimbus.
- Eslògan breu de l'empresa.
- Enllaços legals i de contacte. Els enllaços legals han d'apuntar a les pàgines secundàries corresponents.
- Avís de copyright amb l'any 2026.

Els textos definitius són a [`COPY.md`](./COPY.md). Si veieu que algun text es pot millorar per a la web, proposeu-ho; la decisió final serà nostra.

---

## 7. Direcció de disseny

Volem una imatge **neta, professional i propera**. La maqueta combina blaus i tons indigo amb grisos suaus i fons clars. Eviteu efectes cridaners, degradats excessius o animacions que distreguin del contingut.

Paleta i tipografia orientatives:

- Primari: `#6366f1`
- Blau clar: `#93c5fd`
- Fons: `#f8fafc`
- Text fosc: `#0f172a`
- Grisos: `#e2e8f0` i `#64748b`
- Tipografia: pila de sistema, sense fonts externes.
- Contenidor: 1200–1280 px d'amplada màxima.
- Radis: 12–16 px; ombra molt subtil; focus ring de 2 px.

Requisits visuals:

- Una jerarquia tipogràfica clara: títols contundents i text còmode de llegir.
- Espaiat generós entre seccions i un ritme vertical coherent.
- Contingut centrat amb una amplada màxima, sense línies de text massa llargues.
- Targetes amb cantonades arrodonides, vores fines i ombres molt subtils.
- Colors amb contrast suficient, especialment en textos i botons.
- Un sol estil de botons principal i secundari, coherent a tota la pàgina.
- Estats visibles en passar el ratolí i en rebre el focus de teclat.
- Transicions curtes i discretes.

---

## 8. Adaptació a pantalles

La pàgina s'ha de dissenyar **pensant primer en el mòbil** i després ampliar-la per a tauleta i escriptori.

| Dispositiu | Amplada de referència | Comportament esperat |
| --- | --- | --- |
| Mòbil | 375 px | Una columna. Capçalera amb logotip i botó de menú. Navegació amagada. Hero apilat. Funcions en 1 columna. Preus en 1 columna. Formulari a tota l'amplada. Peu apilat. |
| Tauleta | 768 px | Navegació visible. Funcions en 2 columnes. Preus en 1 columna. La resta s'adapta sense perdre llegibilitat. |
| Escriptori | 1280 px | Contingut centrat amb amplada màxima. Hero en dues columnes. Funcions en 3 columnes. Preus en 3 columnes. |

Els punts de tall de referència són 768 px (tauleta) i 1024 px (escriptori); 1280 px és l'amplada d'escriptori que cal validar.

A més:

- No hi ha d'haver desbordament horitzontal entre 320 px i 1440 px.
- Les imatges s'han d'adaptar al contenidor sense deformar-se.
- Els botons i els camps del formulari han de tenir una àrea tàctil mínima de 44 × 44 px en mòbil.
- Els textos no s'han de tallar ni quedar enganxats als marges.

---

## 9. Accessibilitat i usabilitat

Volem que la pàgina la pugui fer servir el màxim de gent possible. Com a mínim:

- L'estructura de la pàgina ha de ser clara i ordenada, amb títols jeràrquics.
- Tots els enllaços i botons han de tenir un propòsit comprensible.
- Els botons que només mostren una icona han de tenir una etiqueta accessible.
- El botó del menú mòbil ha de tenir una etiqueta accessible, actualitzar el seu estat amb `aria-expanded` i `aria-controls`, i tancar-se amb Escape.
- Quan el menú mòbil és obert, el focus ha de quedar dins del menú, s'ha de bloquejar el desplaçament del fons i s'ha de poder tancar clicant fora o amb Escape.
- Les imatges han de tenir text alternatiu quan aportin informació.
- Cada camp del formulari ha de tenir una etiqueta visible i associada.
- Els errors s'han d'associar al camp corresponent amb `aria-describedby` i `aria-invalid`, i la confirmació s'ha d'anunciar amb una regió `aria-live`.
- El focus de teclat ha de ser sempre visible.
- L'enllaç **“Salta al contingut”** només s'ha de veure quan rep el focus i ha d'apuntar al contingut principal.
- Els missatges d'error no poden dependre només del color.
- El contrast mínim ha de ser de 4.5:1 per a text normal i de 3:1 per a text gran i components d'interfície.
- S'ha de poder navegar per tota la pàgina amb teclat.
- Si hi ha animacions, s'ha de respectar la preferència de reduir el moviment.

---

## 10. Formulari de contacte

A més de l'aparença, el formulari ha de funcionar:

- Els camps de nom, correu i missatge seran obligatoris.
- Els camps de nom i correu han de tenir l'atribut `autocomplete` adequat (`name` i `email`).
- Cal validar el format del correu abans d'enviar.
- Els errors s'han de mostrar de manera clara i accessible, associats al camp corresponent.
- Quan les dades siguin correctes, s'ha de mostrar una confirmació visible.
- **Aquesta fase és una maqueta:** el formulari no ha d'enviar dades reals ni connectar-se a cap servei extern. La confirmació ha d'indicar que es tracta d'una demostració.
- No cal implementar anti-brossa ni cap backend.
- La informació que l'usuari escriu no s'ha d'emmagatzemar ni utilitzar per a res.

---

## 11. Requisits tècnics

- La pàgina s'ha de construir amb **Tailwind CSS 4** com a sistema d'estils.
- El projecte s'ha de gestionar amb **npm** i construir-se amb **Vite**.
- Les versions de les eines han d'estar fixades al projecte i el build ha de ser reproduïble.
- No es pot partir d'una plantilla de landing prefabricada. Tailwind i Vite són eines de desenvolupament; l'estructura, el disseny i el contingut són part de l'encàrrec.
- La pàgina final no ha de dependre de CDN ni de serveis externs en temps d'execució, amb l'única excepció de les imatges placeholder de **`placehold.co`**.
- Aquesta excepció només s'aplica al hero, l'avatar del testimoni i la imatge Open Graph. La resta d'actius (logotip, favicon i icones) han d'anar dins del projecte.
- Cal poder executar el projecte en local amb les comandes habituals d'instal·lació, desenvolupament, build i previsualització.
- El build ha de generar la pàgina principal i les pàgines legals.

---

## 12. Qualitat i compatibilitat

- La pàgina ha de funcionar en les dues últimes versions dels navegadors habituals i en mòbils iOS i Android.
- Ha de carregar ràpid, també amb connexió mòbil. L'objectiu de rendiment és un Lighthouse mòbil ≥90.
- En aquesta fase, feu servir placeholders de `placehold.co` per a les imatges de contingut, amb les dimensions declarades. Si més endavant hi ha imatges definitives, s'han d'optimitzar i anar dins del projecte.
- No hi pot haver enllaços trencats ni botons que no facin res, incloent-hi les pàgines legals.
- El títol i la descripció de la pàgina han de ser els que defineix [`COPY.md`](./COPY.md).
- En compartir l'enllaç per xarxes o missatgeria, s'ha de mostrar la previsualització definida a [`COPY.md`](./COPY.md).
- La pàgina ha de declarar l'idioma català.
- No hi pot haver errors a la consola.
- El resultat final no ha de dependre de serveis externs que puguin deixar la pàgina sense contingut, excepte les imatges placeholder de `placehold.co`.

---

## 13. Criteris d'acceptació

El projecte es considerarà acabat quan compleixi aquests punts:

### Estructura i contingut

- [ ] Hi són totes les seccions descrites i el contingut coincideix amb [`COPY.md`](./COPY.md).
- [ ] La capçalera es manté visible en desplaçar-se.
- [ ] La navegació funciona en mòbil, tauleta i escriptori.
- [ ] El pla de preus destacat és clarament identificable.
- [ ] El peu conté el logotip, l'eslògan, els enllaços i el copyright.
- [ ] Les pàgines legals existeixen i són accessibles des del peu i des de la nota de privacitat.

### Disseny i adaptació

- [ ] La pàgina s'adapta correctament a 375 px, 768 px i 1280 px.
- [ ] No hi ha desbordament horitzontal entre 320 px i 1440 px.
- [ ] Les funcions passen d'1 a 2 i a 3 columnes.
- [ ] Els preus passen d'1 a 3 columnes.
- [ ] El contingut està centrat amb una amplada màxima.
- [ ] L'espaiat, la tipografia i els colors són coherents a tota la pàgina.
- [ ] Tots els elements interactius tenen estats de ratolí i de focus.

### Formulari i accessibilitat

- [ ] Tots els camps tenen etiqueta visible.
- [ ] El formulari valida les dades i mostra errors comprensibles.
- [ ] El formulari és una maqueta: l'enviament correcte mostra una confirmació de demostració i no envia dades.
- [ ] El menú mòbil s'obre i es tanca amb teclat i actualitza el seu estat accessible.
- [ ] L'enllaç “Salta al contingut” només apareix amb el focus de teclat.
- [ ] Es pot navegar per tota la pàgina amb teclat.
- [ ] Les imatges tenen text alternatiu i les icones tenen etiqueta accessible.
- [ ] El contrast compleix WCAG 2.2 AA (4.5:1 per a text normal i 3:1 per a text gran i components).

### Qualitat tècnica

- [ ] La pàgina carrega ràpid en connexió mòbil i assoleix un Lighthouse mòbil ≥90.
- [ ] No hi ha enllaços trencats ni errors visibles.
- [ ] El resultat és estable en els navegadors acordats.
- [ ] El projecte s'instal·la amb npm i es desenvolupa amb Vite.
- [ ] Els estils es fan amb Tailwind CSS 4.
- [ ] El build de Vite genera la pàgina principal i les pàgines legals.
- [ ] No hi ha cap dependència de CDN ni de serveis externs, excepte `placehold.co` per a les imatges placeholder.
- [ ] Les imatges de contingut són placeholders de `placehold.co` o actius locals.
- [ ] No s'ha partit d'una plantilla de landing prefabricada.
- [ ] Els textos coincideixen amb [`COPY.md`](./COPY.md).

---

## Annex · Maqueta

La maqueta [`mockup.svg`](./mockup.svg) mostra la disposició objectiu en mòbil i en escriptori. Feu-la servir com a referència de composició, jerarquia i proporcions. És esquemàtica: mana el text de l'encàrrec. Els textos, les rutes de les imatges i les dades definitives són a [`COPY.md`](./COPY.md).
