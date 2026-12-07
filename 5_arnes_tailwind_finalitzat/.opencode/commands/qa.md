---
description: Revisió final humana de build, captures, consola i accessibilitat
agent: constructor
subagent: false
---

Fes la revisió final de Nimbus per a $ARGUMENTS. No modifiquis fitxers font, documents ni configuració.

Si $ARGUMENTS és buit, revisa l'estat actual i indica que és una revisió final.

## Preparació
1. Executa `npm run build`. Si falla, atura la revisió, no generis captures i indica `/arregla <defecte>`.
2. Executa `npm run validate` i conserva el resultat.
3. Executa `npm run screenshots -- --widths 320,375,768,1024,1440`.
4. Comprova que el script ha acabat sense errors i que ha imprès la ruta del manifest; no obris les captures.

## Checklist per a la persona
Presenta aquests blocs i demana confirmació explícita de cadascun. No afirmis haver vist les captures ni la consola.

### Captures
- [ ] `index.html`, `avis-legal.html` i `privacitat.html` a 320, 375, 768, 1024 i 1440 px.
- [ ] Sense desbordament horitzontal ni contingut tallat.
- [ ] Jerarquia, espaiat, targetes, imatges i CTA correctes.
- [ ] Funcions i preus passen d'1 a 3 columnes a `lg`.
- [ ] El pla recomanat s'identifica sense dependre només del color.

### Consola i xarxa
- [ ] Obrir `npm run preview` i recarregar cada pàgina.
- [ ] Cap error ni avís a la consola.
- [ ] Cap 404 de recursos; sense CDN ni serveis externs no previstos.
- [ ] El formulari no fa cap petició de xarxa, no desa dades ni posa dades a la URL.

### Teclat i accessibilitat
- [ ] Enllaç de salt i ordre de tabulació lògic.
- [ ] Focus visible a tots els controls.
- [ ] Menú mòbil: obertura, tancament amb Escape i retorn de focus.
- [ ] Formulari: etiquetes, errors associats, focus al primer error i confirmació anunciada.
- [ ] Contrast AA, zoom al 200 % i respecte a `prefers-reduced-motion`.

### Enllaços i formulari
- [ ] Àncores de navegació, legals i nota de privacitat correctes.
- [ ] Cap enllaç trencat ni `href="#"`.
- [ ] Formulari de demostració: validació local i confirmació visible.

## Tancament
- Si tot passa: respon amb `Fase` («QA: <abast>»), `Fitxers` («Cap»), `Comprovació` (comandes, resultat i manifest) i `Pendent` («Cap»).
- Si falla un punt: no el corregeixis durant la QA; indica `/arregla <defecte>` i deixa'l a `Pendent`.
- No facis commits.
