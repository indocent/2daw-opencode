# Encàrrec · Landing page de Nimbus

- **Client:** Nimbus
- **Projecte:** Pàgina de presentació del producte
- **Data:** Desembre de 2026
- **Adjunts:** [`mockup.svg`](./mockup.svg) i [`logo-nimbus.svg`](./projecte/public/logo-nimbus.svg)

---

## Qui som

Nimbus és una petita empresa de vuit persones. Hem creat una eina de gestió d'equips que ajuda equips petits i mitjans a organitzar projectes, repartir tasques i veure en tot moment l'estat de la feina, sense complicar-se amb eines massa grans.

Ens adrecem sobretot a equips de 5 a 50 persones, sovint remots o híbrids, que necessiten una eina senzilla i clara. El producte ja està en funcionament i tenim els primers clients. Ara necessitem una pàgina de presentació que expliqui bé què fem, a qui ajudem i com poden provar Nimbus els equips que encara no ens coneixen.

---

## Què volem

Volem una *landing page* feta des de zero, en català, clara, creïble i fàcil de fer servir. Ha de donar confiança des del primer moment i ajudar-nos a rebre sol·licituds de demo.

No partim d'una pàgina anterior ni volem una plantilla de landing prefabricada. Us facilitem la maqueta i el logotip, i esperem que el disseny es construeixi a partir d'aquesta informació. Per als textos, feu servir *lorem ipsum* o un text de farciment similar; ja els substituirem més endavant.

---

## Què hi ha de sortir

La pàgina ha de tenir aquestes seccions, amb textos de farciment (*lorem ipsum* o similar):

1. **Capçalera:** logotip, navegació cap a Funcions, Preus, Testimoni i Contacte, i un botó per demanar una demo. Ha de quedar visible en desplaçar-se i, en mòbil, ha de tenir un menú que s'obri i es tanqui correctament.
2. **Hero:** una etiqueta curta, un títol clar, un text de suport, dos botons (demo i funcions), tres xifres destacades i una imatge del producte.
3. **Funcions:** títol, introducció breu i tres targetes amb icona, títol i descripció.
4. **Preus:** tres plans amb nom, preu, característiques i botó. El del mig ha de quedar destacat com a recomanat.
5. **Testimoni:** una cita curta i creïble, amb nom, càrrec i empresa.
6. **Contacte:** formulari amb nom, correu i missatge, amb validació i confirmació visible. Com que és una maqueta, no ha d'enviar cap dada.
7. **Peu:** logotip, eslògan, enllaços legals i de contacte, i copyright de 2026.

També calen les pàgines legals corresponents, com l'avís legal i la política de privacitat, enllaçades des del peu i des de la nota de privacitat del formulari.

---

## Com ens agradaria

- To proper, directe i professional, sense paraules buides ni promeses exagerades.
- Imatge neta i actual: blaus i indigo, grisos suaus i fons clars. La maqueta i el logotip són la referència.
- Tipografia de sistema, bona jerarquia, espaiat generós i targetes senzilles amb cantonades arrodonides.
- Disseny *mobile-first*, sense desbordament horitzontal entre 320 i 1440 px.
- Accessible amb teclat, amb focus visible, contrast suficient, etiquetes de formulari i errors clars.
- Transicions curtes i discretes; res que distregui del contingut.

---

## Detalls pràctics

- Projecte gestionat amb npm i construït amb Vite.
- Estils amb Tailwind CSS 4, amb una gamma de colors personalitzada inspirada en el logotip.
- Build reproduïble que generi la pàgina principal i les pàgines legals.
- Sense CDN ni serveis externs en temps d'execució. Per a les imatges de contingut es poden fer servir placeholders de `placehold.co`.
- El formulari no ha d'enviar ni desar dades: és només una demostració.
- Sense enllaços trencats ni errors a la consola.

---

## Materials

- [`mockup.svg`](./mockup.svg): disposició de referència en mòbil i escriptori. És orientativa; si hi veieu una millora de llegibilitat o usabilitat, proposeu-la abans de fer-la.
- [`logo-nimbus.svg`](./projecte/public/logo-nimbus.svg): logotip de Nimbus. Cal un favicon coherent amb el símbol.
