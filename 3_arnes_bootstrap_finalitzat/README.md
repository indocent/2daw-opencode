# Com modificar la web

Aquesta carpeta conté la landing d'ArnesTech i un petit arnès per fer-hi canvis
amb captures de validació. **No cal tocar cap script ni configuració.**

Treballaràs amb **Visual Studio Code**: les captures es veuen al mateix editor i
la web es previsualitza amb l'extensió **Live Server**.

## Abans de començar

1. Obre la carpeta `3_arnes_bootstrap` a VS Code (`File → Open Folder`).
2. Instal·la l'extensió **Live Server** (Extensions → cerca «Live Server» →
   Install). És l'única extensió que necessites.
3. Cal connexió a internet (Bootstrap es carrega per CDN).
4. Les captures necessiten Google Chrome i Node. Ja estan instal·lats en aquest entorn.

## Fer un canvi, pas per pas

### 1. Demana el canvi

Obre OpenCode (per exemple, al terminal integrat de VS Code) i escriu la comanda
`/canvi` seguida del que vols modificar, en una sola frase:

```
/canvi posa el títol del hero més gran
/canvi afegeix un quart servei de "Suport 24/7"
/canvi canvia el text del botó "Comença ara" per "Parlem"
```

Consells:

- Un canvi per comanda.
- Sigues concret: quina secció, quin text, quin color.
- Si el resultat no és el que volies, demana una correcció amb un altre `/canvi`.

### 2. Espera que acabi

L'agent fa tres coses:

1. Modifica només `index.html` i `styles.css`.
2. Executa les captures automàticament.
3. Et respon amb un resum i la ruta on són les imatges.

Si no veus la comanda `/canvi`, demana-ho igualment amb un missatge normal:
«aplica aquest canvi i genera les captures».

### 3. Obre les captures a VS Code

1. Al panell **Explorer** (icona de fitxers, `Ctrl+Shift+E`), desplega la carpeta
   `screenshots`.
2. Obre `latest`: sempre apunta a l'última execució.
3. Fes clic a qualsevol `.png`; la imatge s'obre en una pestanya del editor.

Si `latest` no es desplega (és un enllaç simbòlic), obre la carpeta amb la data i
hora que t'ha indicat l'agent, per exemple `screenshots/20261122-114601/`.

Per comparar dues imatges: clic dret a la pestanya → **Open to the Side**, o
arrossega-la a un costat de l'editor.

### 4. Valida el resultat

Revisa aquestes imatges:

| Fitxer | Què mirar |
|---|---|
| `375-default.png` | Mòbil: res tallat i botons ben col·locats |
| `375-menu.png` | El menú hamburguesa s'obre i es llegeixen els enllaços |
| `768-default.png` | Tauleta: targetes en 2 columnes |
| `1200-default.png` | Escriptori: navbar normal i targetes en 3 columnes |
| `375-form-invalid.png` | Els camps buits mostren error |
| `375-form-success.png` | L'alert verd de confirmació apareix |

Comprovació ràpida: a totes les imatges, el contingut ha de quedar dins l'amplada
(sense barra horitzontal) i els textos han de ser llegibles.

### 5. Continua o corregeix

- **Si tot és correcte**: ja pots demanar el següent `/canvi`.
- **Si alguna cosa no encaixa**: explica-ho amb precisió, per exemple
  `/canvi el text del botó encara és massa gran al mòbil`.

## Veure la web en directe amb Live Server

1. A l'Explorer, fes clic dret sobre `index.html`.
2. Tria **Open with Live Server**.
3. El navegador s'obre a `http://127.0.0.1:5500` i es recarrega sol cada cop que
   es desa un fitxer.
4. Per provar mòbil i tauleta: `F12` → `Ctrl+Shift+M` (mode dispositiu) i canvia
   l'amplada.
5. Per aturar-lo: clic a **Port: 5500** a la barra d'estat → **Stop Live Server**.

Live Server és només per mirar la pàgina. La validació oficial continua sent les
captures: són les que mostren tots els estats i amplades alhora.

## Comandes útils (terminal integrat de VS Code)

Obre'l amb **Terminal → New Terminal**:

```bash
./scripts/screenshots.sh                     # tornar a generar totes les captures
STATES=default,menu ./scripts/screenshots.sh # sense els estats del formulari
cat screenshots/latest/manifest.txt          # veure què s'ha capturat
```

## Coses a tenir en compte

- No editis `scripts/`, `.opencode/` ni `opencode.json`: l'arnès ja està configurat.
- `screenshots/` està ignorat per Git; no cal afegir-lo ni fer-ne còpies.
- Els canvis queden desats als fitxers però **no es fa cap commit** automàtic.

## Si alguna cosa falla

| Símptoma | Solució |
|---|---|
| No apareix cap carpeta nova a `screenshots/` | Comprova la connexió a internet i que Chrome estigui instal·lat |
| `latest` no es desplega a l'Explorer | Obre la carpeta amb data i hora que ha indicat l'agent |
| Les captures no es refresquen | Tanca i torna a obrir la imatge, o recarrega la finestra (`Ctrl+Shift+P` → Reload Window) |
| El canvi no s'ha aplicat | Torna-ho a demanar amb més detall (secció i text exacte) |
| Live Server no arrenca | Comprova que l'extensió estigui instal·lada i que el port 5500 no estigui ocupat |
| El resultat visual no és l'esperat | Demana una correcció amb `/canvi` i torna a validar |
