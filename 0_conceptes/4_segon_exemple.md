# Prompts per construir l'arnès de Nimbus

## Objectiu final

Aquesta lliçó no consisteix a demanar a un model que faci una landing d'una tirada. L'objectiu és que l'alumnat aprengui a **configurar un arnès d'OpenCode** i a **treballar-hi per fases**, amb models gratuïts o petits i sense carregar-los amb context innecessari.

En acabar, `5_arnes_tailwind` ha de ser un **kit de treball** que contingui:

- l'encàrrec (`ENCARREC.md`) i els materials (`mockup.svg`, `public/`);
- l'arnès configurat (`opencode.json`, `AGENTS.md`, `SPEC.md`, `FASES.md`, `BASE.md`);
- l'agent constructor, les ordres i la skill;
- els scripts de validació;
- la guia de l'alumnat (`README.md`).

No hi ha d'haver `package.json`, `vite.config.js`, `index.html`, `src/`, `node_modules/` ni `dist/`: la base la crearà l'alumnat amb `/base` a la fase 0.

La carpeta de treball no ve feta: es crea copiant `4_arnes_segon_exemple` i anomenant la còpia `5_arnes_tailwind`.

L'objectiu d'aprenentatge és entendre:

- què és el model, l'agent i l'arnès;
- com els permisos limiten el que pot fer l'agent;
- com una ordre converteix una tasca en un prompt estable;
- com una skill carrega instruccions només quan cal;
- com la validació determinista (build, enllaços, captures, consola) és més fiable que preguntar al model «ho has fet bé?»;
- com es treballa en fases curtes, amb revisió humana i commits petits.

La landing de Nimbus és el vehicle; l'arnès és el que s'emporten.

## Com volem que quedi configurat l'arnès

| Capa | Decisió |
|---|---|
| Model | Es manté `deepseek/deepseek-flash`. No es canvia el model, els proveïdors ni les claus. |
| Agent principal | `constructor`, `steps: 24`, permisos mitjans: pot editar `package.json`, `vite.config.js`, les 3 HTML, `src/*` i `public/*`. No pot tocar l'arnès, els scripts ni els documents. |
| Agent de revisió | El `plan` integrat, via `/qa`. No edita fitxers. |
| Ordres | `/base` (fase 0), `/fase <n>` (1-6), `/arregla <problema>`, `/qa`. |
| Instruccions | `AGENTS.md` curt; `SPEC.md` amb ids, hooks, paleta i criteris; `FASES.md` amb 8 fases; `BASE.md` amb la recepta exacta de Vite/Tailwind. |
| Skill | `disseny-nimbus`, només per a les fases de disseny; es carrega sota demanda. |
| Validació | `check.mjs` (bàsic i `--final`), `capture.mjs`, `screenshots.sh`. El model llegeix text; la persona mira les imatges. |
| Permisos | Shell només per a `npm install`, `npm ci`, `npm run build/check/shots/qa`, `node scripts/*` i Git de lectura. Sense web, sense subagents, sense commit. |
| Context | Sense MCP, sense plugins, sense CDN, sense imatges remotes. Una fase per sessió. |
| Lliurament | Arnès + guia; cap scaffold ni solució completa dins del repositori. |

L'arnès ha de ser **prou estret perquè un model petit no es perdi** i **prou complet perquè l'alumnat pugui acabar l'encàrrec**. La complexitat viu als fitxers de configuració i als scripts; l'alumnat només ha de recordar quatre ordres.

## Com el farem servir per dur a terme l'encàrrec

El flux és sempre el mateix:

1. **Llegir i planificar.** L'alumnat llegeix `ENCARREC.md`, `SPEC.md` i `FASES.md`. Si vol, obre una sessió en Plan i demana un pla, però no deixa que el model construeixi tota la web.
2. **Fase 0 — `/base`.** L'agent crea la base Vite + Tailwind seguint `BASE.md`, executa `npm install` i `npm run check`. La persona revisa el diff i comprova que el build surt.
3. **Fases 1-6 — `/fase n`.** Una sessió nova per fase. L'agent implementa només aquella fase, executa `npm run check` i retorna el resum. La persona revisa el diff, executa `npm run shots`, mira les captures i fa commit.
4. **Correccions — `/arregla`.** Si una fase no compleix el criteri, es corregeix només aquell defecte, sense refactoritzar.
5. **QA final — `/qa`.** L'agent Plan executa `npm run qa`, llegeix `manifest.txt` i retorna problemes per gravetat. La persona revisa les captures, prova el teclat i el formulari, i fa el commit final.

Repartiment de responsabilitats:

| L'agent fa | La persona fa |
|---|---|
| Llegeix els documents i implementa la fase. | Revisa el diff i decideix si és acceptable. |
| Executa `npm run check` i corregeix errors. | Executa les comprovacions que calgui repetir. |
| Genera les captures i el manifest. | Mira les imatges i valora el resultat visual. |
| Retorna un resum curt. | Fa els commits i decideix si continua o atura. |

Criteri d'acabat de l'encàrrec:

- 3 pàgines construïdes: `index.html`, `avis-legal.html`, `privacitat.html`.
- Capçalera sticky, menú mòbil que obre i tanca, skip link.
- Hero amb etiqueta, títol, text, 2 CTAs, 3 xifres i preview.
- 3 funcions i 3 plans, amb el del mig destacat.
- Testimoni amb cita, nom, càrrec i empresa.
- Formulari amb labels, validació, errors i confirmació; cap enviament.
- Peu amb logo, eslògan, legals, contacte i copyright 2026.
- 320-1440 sense desbordament; teclat i focus correctes.
- Build reproduïble, sense URLs externes en execució i sense errors de consola.
- `npm run qa` verd i captures revisades per una persona.

I una regla que ho resumeix: **el model proposa i executa; la persona valida i decideix.**

## Com fer servir aquest document

- **Preparació:** copia la carpeta `4_arnes_segon_exemple` i anomena la còpia `5_arnes_tailwind`. Treballa dins d'aquesta còpia; no construeixis l'arnès sobre `4_arnes_segon_exemple`.
- Directori de treball: la còpia `5_arnes_tailwind`.
- Agent: **Build** per a cada prompt. Model: l'actual (`deepseek/deepseek-flash`); no el canviïs.
- Un prompt = una sessió = un commit. No encadenis diversos prompts en una sola sessió.
- Abans de començar: `git status` net. Després de cada prompt: revisa `git diff`, executa la comprovació i fes commit.
- No avancis si la comprovació falla. Corregeix amb el prompt de reparació del final.
- Els prompts són ordres concretes: noms de fitxers i rutes exactes, sense invents.
- No facis servir `--force`, no esborris fitxers existents i no posis secrets en fitxers versionats.

## Ordre recomanat

| # | Resultat | Depèn de | Comprovació |
|---|---|---|---|
| A1 | `AGENTS.md` | — | `wc -l`, revisió |
| A2 | `SPEC.md` | A1 | revisió |
| A3 | `FASES.md` | A2 | revisió |
| A4a-c | `BASE.md` | A2 | revisió |
| A5 | `.opencode/agents/constructor.md` | — | `/agents` |
| A6 | `opencode.json` | A5 | `node -e` |
| A7 | `.gitignore` | — | `git status` |
| B1 | `.opencode/commands/base.md` | A3, A4, A5 | `/base` visible |
| B2 | `.opencode/commands/fase.md` | A3, A5 | `/fase` visible |
| B3 | `.opencode/commands/arregla.md` | A5 | `/arregla` visible |
| B4 | `.opencode/commands/qa.md` | A3 | `/qa` visible |
| B5 | `.opencode/skills/disseny-nimbus/SKILL.md` | A2 | revisió |
| C1 | `scripts/check.mjs` bàsic | — | `node scripts/check.mjs` |
| C2 | `scripts/check.mjs --final` | C1 | proves |
| C3 | `scripts/capture.mjs` base | A4 | proves |
| C4 | `capture.mjs` estats i checks | C3 | proves |
| C5 | `scripts/screenshots.sh` | C4 | `npm run shots` |
| C6 | Prova en `/tmp` | tot | `check`, `shots` |
| C7 | Auditoria final | tot | `git status` |
| D1-D3 | `README.md` | C6 | revisió |

---

# Fase A — Contracte i documentació

## A0 · Context (opcional, en Plan)

**Objectiu:** alinear el model abans de tocar res.

```text
Llegeix ENCARREC.md, mockup.svg, public/logo-nimbus.svg i opencode.json.
No modifiquis res.

Resumeix en 10 línies:
- stack i restriccions de l'encàrrec;
- pàgines i seccions;
- decisions ja preses: sense scaffold, model actual, constructor amb permisos mitjans, captures headless;
- riscos principals per a un model petit.
```

**Comprovació:** el resum ha d'esmentar Vite, Tailwind 4, 3 pàgines, fases i permisos.

---

## A1 · `AGENTS.md`

**Objectiu:** crear el contracte persistent del projecte, curt.

```text
Crea `AGENTS.md` a l'arrel. Màxim 40 línies. No toquis cap altre fitxer.

Ha de contenir:
- Projecte: landing de Nimbus. Referències: ENCARREC.md, SPEC.md, FASES.md i BASE.md.
- Stack: Vite 8.4.1, Tailwind 4.3.5, JavaScript vanilla, 3 pàgines HTML. Sense CDN ni serveis externs en execució.
- Comandes: `npm install`, `npm run dev`, `npm run check`, `npm run check:final`, `npm run shots`, `npm run shots:final`, `npm run qa`.
- Estructura prevista: `index.html`, `avis-legal.html`, `privacitat.html`, `src/style.css`, `src/main.js`, `public/`.
- Regles:
  - treballa només la fase demanada; no avancis feina ni refactoritzis;
  - mobile-first, sense desbordament entre 320 i 1440 px;
  - fes servir els tokens i patrons de SPEC.md;
  - textos en català o lorem ipsum; noms ficticis; sense promeses;
  - accessibilitat: skip link, focus visible, labels, errors amb text;
  - formulari només de demostració: `preventDefault`, cap fetch ni localStorage;
  - no afegeixis dependències, CDN, fonts externes ni imatges remotes;
  - no toquis `opencode.json`, `.opencode/` ni `scripts/`;
  - no facis commit;
  - no llegeixis les captures del directori `screenshots/`.
- Format de resposta en acabar una fase: `Fase`, `Fitxers`, `Comprovació`, `Pendent`.

No incloguis codi ni explicacions llargues.
```

**Comprovació:** `wc -l AGENTS.md` ≤ 40; no hi ha stack incorrecte ni noms d'altres projectes.

---

## A2 · `SPEC.md`

**Objectiu:** destil·lar l'encàrrec i la maqueta en una especificació que el model pugui llegir sencera.

```text
Crea `SPEC.md` a l'arrel. Màxim 90 línies. Llegeix ENCARREC.md i mockup.svg abans. No toquis res més.

Ha de contenir:
1. Resum del producte: Nimbus, gestió d'equips per a 5-50 persones, remot o híbrid.
2. Pàgines: `index.html`, `avis-legal.html`, `privacitat.html`.
3. Seccions de `index.html` amb ids i hooks estables:
   - header: `data-site-header`, `#menu-toggle`, `#menu`; nav Funcions, Preus, Testimoni, Contacte; CTA de demo.
   - hero: `#inici`, `data-hero`, 3 elements `data-stat`, 1 `data-producte`.
   - funcions: `#funcions`, 3 elements `data-funcio`.
   - preus: `#preus`, 3 elements `data-pla` i exactament 1 `data-destacat`.
   - testimoni: `#testimoni`, `data-testimoni`.
   - contacte: `#contacte`, `#contact-form`, `#nom`, `#email`, `#missatge`, `#form-feedback`.
   - peu: `data-peu`, enllaços a les legals i copyright 2026.
   - legals: `data-legal` i un `h1` a cada pàgina.
4. Paleta: nimbus 50/100/500/600/700, accent, slate; tipografia de sistema.
5. Textos: català o lorem ipsum, noms ficticis, sense dades reals ni promeses exagerades.
6. Criteris: mobile-first 320-1440, teclat, focus, contrast, labels i errors clars, cap URL externa, cap error de consola, build de 3 pàgines.

No escriguis HTML ni CSS; només especificació.
```

**Comprovació:** tots els ids i hooks apareixen exactament; la paleta inclou el `#6366f1` del logotip.

---

## A3 · `FASES.md`

**Objectiu:** convertir el treball en fases tancades, una per sessió.

```text
Crea `FASES.md` a l'arrel. Màxim 100 línies. Basa't en SPEC.md i BASE.md. No toquis res més.

Per a cada fase indica: objectiu, fitxers permesos, 4-6 tasques i un criteri d'acceptació verificable.

Fases:
0. Base: crear package.json, vite.config.js, src/style.css, src/main.js i 3 HTML mínims seguint BASE.md; `npm install`; `npm run check` verd.
1. Capçalera sticky, nav, menú mòbil, skip link i peu.
2. Hero: etiqueta, títol, text, 2 CTAs, 3 xifres i preview del producte.
3. Funcions: títol, intro i 3 targetes amb icona.
4. Preus: 3 plans, el del mig amb `data-destacat`.
5. Testimoni i formulari: validació, errors i confirmació visible; cap enviament.
6. Legals: contingut de les 3 pàgines, enllaços i copyright 2026.
7. QA: cap funcionalitat nova; `npm run check:final`, `npm run shots:final`, consola, xarxa, teclat i desbordament.

La fase 0 és l'única que instal·la dependències. La fase 7 no edita seccions si no és per corregir un defecte.
No incloguis codi; referencia BASE.md i SPEC.md.
```

**Comprovació:** 8 fases, cada una amb criteri executable; la fase 7 no afegeix funcionalitats.

---

## A4a · `BASE.md`: package.json i Vite

**Objectiu:** fixar la base tècnica perquè un model petit no hagi d'inventar versions.

```text
Afegeix a `BASE.md` la secció "1. package.json i vite.config.js". No crees els fitxers reals. No toquis res més.

Ha de contenir dos blocs de codi exactes:
1. `package.json`:
   - name `nimbus-landing`, private true, version 0.1.0, type module;
   - engines node >=22.12;
   - scripts: dev, build, preview, check, check:final, shots, shots:final, qa;
   - devDependencies exactes: vite 8.4.1, tailwindcss 4.3.5, @tailwindcss/vite 4.3.5.
2. `vite.config.js`:
   - ESM, `defineConfig`, plugin `tailwindcss`, `fileURLToPath`;
   - `base: './'`;
   - `build.rollupOptions.input` amb index.html, avis-legal.html i privacitat.html.

Explica en 2-3 línies per què `base: './'` i per què és multi-pàgina.
```

**Comprovació:** les versions són exactes; els scripts inclouen `check:final`, `shots:final` i `qa`.

---

## A4b · `BASE.md`: CSS i JS

**Objectiu:** fixar els tokens i el punt d'entrada.

```text
Afegeix a `BASE.md` la secció "2. src/style.css i src/main.js". No crees els fitxers reals. No toquis res més.

`src/style.css` ha de tenir:
- `@import "tailwindcss";`
- `@theme` amb `--font-sans` de sistema i els colors `--color-nimbus-50`, `100`, `500`, `600`, `700` i `--color-nimbus-accent`;
- `@layer base` amb `body`, `:focus-visible`, `scroll-behavior: smooth` i `prefers-reduced-motion: reduce`.

`src/main.js` només ha de tenir comentaris que indiquin que el menú s'implementa a la fase 1 i el formulari a la fase 5.

No afegeixis llibreries, fonts remotes ni CSS de components.
```

**Comprovació:** `#6366f1` és `nimbus-500`; no hi ha `@import url(...)`.

---

## A4c · `BASE.md`: tres HTML mínims

**Objectiu:** tenir una base vàlida que passi el check bàsic sense ensenyar la solució.

```text
Afegeix a `BASE.md` la secció "3. Tres HTML mínims". No crees els fitxers reals. No toquis res més.

Per a `index.html`, `avis-legal.html` i `privacitat.html`:
- `<!doctype html>`, `lang="ca"`, charset, viewport, title i meta description;
- favicon `/favicon.svg`, `/src/style.css` i `/src/main.js`;
- body amb skip link a `#contingut`, `<header></header>`, `<main id="contingut">` i `<footer></footer>`;
- a les legals, un `h1` i un enllaç de tornada a `index.html`.

No posis seccions, navegació, formularis ni estils. Els fitxers mínims han de passar `npm run check` en mode bàsic.
```

**Comprovació:** els tres HTML són vàlids, tenen skip link i `main#contingut`.

---

## A5 · Agent constructor

**Objectiu:** crear l'agent que treballarà per fases, amb permisos mitjans.

```text
Crea `.opencode/agents/constructor.md`. Màxim 60 línies. No toquis res més.

Frontmatter exacte:
- description: "Construeix la landing de Nimbus, una fase a la vegada"
- mode: primary
- steps: 24
- color: "#6366f1"
- permissions, en aquest ordre:
  - edit * → deny
  - edit package.json → allow
  - edit vite.config.js → allow
  - edit index.html → allow
  - edit avis-legal.html → allow
  - edit privacitat.html → allow
  - edit src/* → allow
  - edit public/* → allow

Cos del system prompt:
- Ets el constructor de la landing de Nimbus.
- Llegeix AGENTS.md, SPEC.md i la fase indicada de FASES.md abans de tocar res.
- Treballa només la fase demanada. No avancis ni refactoritzis.
- Toca només els fitxers permesos.
- Fes servir Tailwind i els tokens de SPEC.md; res d'estils en línia, CDN ni dependències noves.
- Mantén textos en català o lorem ipsum i accessibilitat.
- En acabar, executa `npm run check` i corregeix només els errors de la teva fase.
- No llegeixis imatges ni captures. No facis commit.
- Respon amb: Fase, Fitxers, Comprovació, Pendent.
```

**Comprovació:** `/agents` mostra `constructor`; les regles d'edició són les indicades.

---

## A6 · `opencode.json`

**Objectiu:** afegir permisos i límits sense tocar el model ni els proveïdors.

```text
Actualitza només `opencode.json`. No canviïs `model`, `providers`, `policies` ni les claus. Mantén la regla existent de lectura de `.opencode/keys/*`.

Afegeix:
- `default_agent`: "constructor"
- `tool_output`: max_lines 800, max_bytes 40000
- `watcher.ignore`: `dist/**`, `screenshots/**`, `node_modules/**`
- a `permissions`, després de la regla de claus:
  - read screenshots/* → deny
  - read screenshots/*/manifest.txt → allow
  - shell * → ask
  - shell "npm install" → allow
  - shell "npm ci" → allow
  - shell "npm run build *" → allow
  - shell "npm run check *" → allow
  - shell "npm run check:final *" → allow
  - shell "npm run shots *" → allow
  - shell "npm run shots:final *" → allow
  - shell "npm run qa *" → allow
  - shell "node scripts/*" → allow
  - shell "git status *" → allow
  - shell "git diff *" → allow
  - shell "git log *" → allow
  - shell "git commit *" → deny
  - shell "git push *" → deny
  - shell "rm *" → deny
  - shell "sudo *" → deny
  - webfetch * → deny
  - websearch * → deny
  - subagent * → deny

Valida el fitxer amb:
`node -e "JSON.parse(require('fs').readFileSync('opencode.json','utf8'))"`.

Retorna un resum de 5 línies.
```

**Comprovació:** el model continua sent `deepseek/deepseek-flash`; el JSON valida; les claus no s'han tocat.

---

## A7 · `.gitignore`

```text
Afegeix a `.gitignore`, si no hi són, aquestes línies:
`node_modules/`, `dist/`, `screenshots/` i `.opencode/keys/`.

Mantén les línies existents, no dupliquis res i no toquis cap altre fitxer.
```

**Comprovació:** `git status --short` no mostra claus, `node_modules`, `dist` ni captures.

---

# Fase B — Agents, ordres i skill

## B1 · `/base`

```text
Crea `.opencode/commands/base.md`. No toquis res més.

Frontmatter:
- description: "Crea la base Vite + Tailwind i verifica el build"
- agent: constructor

Cos:
Implementa només la fase 0 de FASES.md seguint BASE.md al peu de la lletra.
Crea els fitxers, executa `npm install` i després `npm run check`.
No facis cap secció de la landing.
En acabar, retorna: Fitxers, Instal·lació, Comprovació, Pendent.
```

**Comprovació:** `/base` apareix a la llista d'ordres.

---

## B2 · `/fase`

```text
Crea `.opencode/commands/fase.md`. No toquis res més.

Frontmatter:
- description: "Implementa una fase de la landing de Nimbus"
- agent: constructor

Cos:
Implementa només la fase $1 de FASES.md.
Si falta $1, atura't i demana el número de fase.
Llegeix abans AGENTS.md, SPEC.md i la fase indicada.
No facis cap altra fase ni refactoritzis.
En acabar, executa `npm run check` i corregeix els errors.
Retorna: Fase, Fitxers, Comprovació, Pendent.
```

**Comprovació:** `/fase 1` genera un prompt que esmenta FASES.md i el constructor.

---

## B3 · `/arregla`

```text
Crea `.opencode/commands/arregla.md`. No toquis res més.

Frontmatter:
- description: "Corregeix un defecte concret sense refactoritzar"
- agent: constructor

Cos:
Corregeix només aquest problema: $ARGUMENTS
No refactoritzis ni canviïs l'abast.
Toca només els fitxers necessaris.
En acabar, executa `npm run check` i retorna: Problema, Fitxers, Comprovació, Pendent.
```

**Comprovació:** `/arregla el menú no es tanca` genera un prompt concret.

---

## B4 · `/qa`

```text
Crea `.opencode/commands/qa.md`. No toquis res més.

Frontmatter:
- description: "Revisió final: build, captures, consola i accessibilitat"
- agent: plan

Cos:
Fes la revisió final de la landing. No editessis cap fitxer.
1. Executa `npm run qa`.
2. Llegeix `screenshots/latest/manifest.txt`.
3. Revisa el codi i comprova els criteris de la fase 7 de FASES.md i l'ENCARREC.
4. Retorna:
   - Comprovació: què ha passat i què ha fallat;
   - Problemes per gravetat, amb fitxer i línia;
   - Què ha de mirar la persona a les captures (375, 768, 1200).
No inventis problemes. Si tot passa, digues-ho.
```

**Comprovació:** `/qa` selecciona l'agent Plan i no permet editar.

---

## B5 · Skill de disseny

```text
Crea `.opencode/skills/disseny-nimbus/SKILL.md`. Màxim 70 línies. No toquis res més.

Frontmatter:
- name: "Disseny Nimbus"
- description: "Patrons de disseny, responsive i accessibilitat de la landing de Nimbus"

Contingut:
- Quan usar-la: abans de tocar HTML o CSS de la landing.
- Tokens de SPEC.md: nimbus 50/100/500/600/700, accent i slate; `font-sans` de sistema.
- Contenidor: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
- Seccions: `py-16 sm:py-20`, `scroll-mt-24`.
- Botó primari i secundari: classes, `focus-visible`, àrea tàctil >=44 px.
- Targetes: `bg-white border border-slate-200 rounded-2xl shadow-sm`; badge i títol de secció.
- Header sticky i menú mòbil: `#menu-toggle`, `#menu`, `aria-expanded`.
- Formulari: label, input, error i feedback.
- Responsive: 1 columna al mòbil, 3 a `lg`; sense overflow 320-1440.
- Prohibit: estils en línia, colors fora de tokens, fonts o CDN externs, animacions llargues.

No incloguis HTML complet; només patrons i classes.
```

**Comprovació:** la skill té descripció i no duplica tota la guia.

---

# Fase C — Validació determinista

## C1 · `check.mjs` bàsic

```text
Crea `scripts/check.mjs` sense dependències npm. Node >=22. Màxim 180 línies. No toquis res més.

S'executa després de `vite build`; assumeix que `dist/` existeix.
Comprova i imprimeix OK/FALLA per bloc:
1. Fitxers: package.json, index.html, avis-legal.html, privacitat.html, src/style.css, src/main.js, dist/index.html, dist/avis-legal.html, dist/privacitat.html.
2. Cada HTML: lang="ca", meta viewport, title no buit, exactament un h1.
3. Enllaços .html i àncores: existeixen a source i dist; ignora mailto:, tel: i # buits.
4. Recursos externs: cap src/href amb http(s)://; cap url(http...) a src/style.css.
5. Imatges: alt no buit; formularis: cada input té label; skip link a #contingut i #contingut existeix.
6. Cap style="" en línia.

Mode bàsic: no exigeixis seccions ni formularis.
Sortida curta en català. Exit 1 si hi ha FALLA.
```

**Comprovació:** amb una base mínima, `node scripts/check.mjs` retorna 0.

---

## C2 · `check.mjs --final`

```text
Afegeix a `scripts/check.mjs` el mode `--final`. No canviïs el mode bàsic. No toquis res més.

Amb `--final`, a més, comprova:
- existeixen els ids `inici`, `funcions`, `preus`, `testimoni` i `contacte`;
- `data-site-header`, `#menu-toggle` amb `aria-controls="menu"` i `#menu`;
- 3 `data-stat`, 1 `data-producte`, 3 `data-funcio`;
- 3 `data-pla` i exactament 1 `data-destacat`;
- 1 `data-testimoni` amb text;
- `#contact-form`, `#nom`, `#email`, `#missatge` i `#form-feedback`;
- `data-peu`, enllaços a les legals i text 2026;
- `data-legal` i h1 a les dues pàgines legals;
- nav amb Funcions, Preus, Testimoni i Contacte.

Si falta qualsevol, imprimeix FALLA i surt amb codi 1.
```

**Comprovació:** amb la base mínima, `node scripts/check.mjs --final` falla amb un missatge clar, no amb una excepció.

---

## C3 · `capture.mjs` base

```text
Crea `scripts/capture.mjs` sense dependències npm. Node >=22. Parteix de `3_arnes_bootstrap/scripts/capture.mjs`, que ja existeix, i adapta'l. No toquis res més.

Requisits:
- Serveix `dist/` amb un servidor HTTP local efímer (`node:http`), MIME bàsic i 404. No facis servir `file://`: els mòduls ES de Vite no es carreguen.
- Llança Chrome headless via CDP com l'original, amb `WebSocket` global i `fetch`.
- Captura la pàgina per defecte de les 3 pàgines a 320, 375, 768, 1200 i 1440 px, amb captura de pàgina sencera.
- Desa a `screenshots/<timestamp>/` i genera `manifest.txt` amb data, pàgines, amplades i fitxers.
- Tanca Chrome i el servidor sempre, també si hi ha error.
- Sortida curta en català. Exit 1 si falla.

Encara no implementis menú, formulari ni comprovacions de consola; això és C4.
```

**Comprovació:** en una base mínima, `node scripts/capture.mjs` genera les captures de les 3 pàgines.

---

## C4 · `capture.mjs`: estats i comprovacions

```text
Amplia `scripts/capture.mjs`. No toquis res més.

Afegeix:
- Menú a 375 px: clica `#menu-toggle`, comprova `aria-expanded="true"` i `#menu` visible; torna a clicar o prem Escape i comprova que es tanca.
- Formulari a 375 i 1200 px: `requestSubmit()` buit ha de mostrar errors (`aria-invalid` o text); després omple `#nom`, `#email`, `#missatge`, envia i comprova que `#form-feedback` és visible.
- Desbordament: a cada pàgina i amplada, `scrollWidth <= clientWidth + 1`.
- Consola: cap error ni excepció.
- Xarxa: només `127.0.0.1`/`localhost`; cap resposta >=400.
- Mode `--final`: si falten selectors, estats o comprovacions, falla. Sense `--final`, salta-ho amb un avís.
- Afegeix els resultats al `manifest.txt`.

Sortida curta: pàgines, amplades, desbordament, consola, xarxa, menú, formulari i ruta de les captures.
```

**Comprovació:** en una base mínima, `node scripts/capture.mjs` avisa que falten menú i formulari; amb `--final`, falla.

---

## C5 · `screenshots.sh`

```text
Crea `scripts/screenshots.sh` executable. No toquis res més.

Ha de:
- usar `set -euo pipefail`;
- calcular l'arrel del projecte i un timestamp;
- cridar `node scripts/capture.mjs --root ... --out ...`;
- crear o actualitzar el symlink `screenshots/latest`;
- acceptar `--final` i passar-lo a capture.mjs;
- imprimir només la ruta final.
```

**Comprovació:** `bash scripts/screenshots.sh` i `bash scripts/screenshots.sh --final` funcionen (amb la base adequada).

---

## C6 · Prova en un directori temporal

**Objectiu:** validar tota la cadena sense embrutar el repositori.

```text
Verifica l'arnès en un directori temporal. No deixis cap fitxer de prova dins del repositori.

1. Crea `/tmp/opencode/nimbus-test`.
2. Copia-hi `scripts/` del projecte.
3. Crea-hi els fitxers de BASE.md: package.json, vite.config.js, src/style.css, src/main.js i els 3 HTML mínims.
4. Executa `npm install`.
5. Executa `npm run check` i comprova que surt 0.
6. Executa `npm run shots` i comprova que genera `screenshots/latest/manifest.txt`.
7. Executa `npm run check:final` i comprova que falla amb un missatge clar (no ha de petar).
8. Executa `npm run shots:final` i comprova que falla amb un missatge clar.
9. Esborra `/tmp/opencode/nimbus-test`.

Retorna: instal·lació, check, shots, check final, shots final i qualsevol problema.
No modifiquis cap fitxer del repositori.
```

**Comprovació:** el repositori no té `package.json`, `src/`, `dist/` ni `screenshots/`; la prova temporal ha passat.

---

## C7 · Auditoria final

```text
Audita el repositori. No modifiquis res.

Comprova i retorna OK/FALLA:
- no hi ha package.json, vite.config.js, index.html, avis-legal.html, privacitat.html, src/, node_modules/, dist/ ni screenshots/ al repositori;
- `opencode.json` és JSON vàlid, manté `model: deepseek/deepseek-flash`, `default_agent: constructor` i els permisos;
- existeixen tots els fitxers de l'arnès i les rutes que s'hi esmenten;
- els commands tenen frontmatter amb `description` i `agent`;
- l'agent constructor té `steps: 24` i les regles d'edició;
- no hi ha claus ni secrets en fitxers versionats;
- `git status --short` només mostra fitxers de l'arnès.

No facis commit.
```

**Comprovació:** tot OK; el repo queda a punt per a l'alumnat.

---

# Fase D — Guia de l'alumnat

## D1 · `README.md`: context i funcionament

```text
Crea `README.md`. Màxim 180 línies. Orientat a alumnat de 2n DAW. No toquis res més.

Inclou:
1. Què és Nimbus i què trobarà a la carpeta.
2. Requisits: Node >=22.12, npm, Google Chrome i OpenCode.
3. Com funciona l'arnès: taula fitxer → funció.
4. Per què no hi ha scaffold: la base la crea l'agent a la fase 0 seguint BASE.md.
5. Què fa l'agent i què ha de fer la persona: revisar diffs, executar comprovacions, mirar captures i fer commits.
6. Posada en marxa: obrir OpenCode, executar `/base`, revisar el diff i executar `npm run dev` manualment.

No expliquis encara el flux complet de fases; això és D2.
```

**Comprovació:** el README no promet que l'agent ho farà tot sol.

---

## D2 · `README.md`: flux de treball

```text
Afegeix a `README.md` la secció "Flux de treball". Màxim 80 línies afegides. No toquis res més.

Explica:
- `/base` per a la fase 0.
- `/fase 1` fins a `/fase 6`, una sessió per fase; `/new` entre fases.
- `/arregla <problema>` per a correccions puntuals.
- `/qa` per a la revisió final.
- Després de cada fase: `git diff`, `npm run check`, obrir `screenshots/latest`, revisar 375/768/1200 i fer commit.
- Què mirar a les captures: menú, targetes, pla destacat, formulari, legals, overflow.
- Què fer si el model s'encalla: aturar, dividir la tasca, adjuntar el fitxer exacte.
```

**Comprovació:** el flux és lineal i no barreja fases.

---

## D3 · `README.md`: reptes i problemes

```text
Afegeix a `README.md` les seccions "Reptes de configuració", "Problemes freqüents" i "Què no has de fer". Màxim 90 línies afegides. No toquis res més.

Reptes:
1. Canviar el model per un de gratuït i comparar.
2. Afegir una regla de permís (per exemple, permetre `npm run dev` o denegar `git push`).
3. Crear una ordre `/seccio` que treballi només una secció.
4. Crear una skill de to de veu i carregar-la amb `@nom`.
5. Reduir `steps` i observar l'efecte.

Problemes freqüents:
- `npm install` falla;
- Chrome no es troba;
- `npm run check` falla;
- el menú no s'obre o no es tanca;
- el formulari no valida;
- l'agent toca fitxers prohibits;
- l'agent no acaba o es repeteix.

Què no has de fer:
- CDN, fonts remotes o imatges remotes;
- dependències noves;
- commit automàtic;
- llegir les captures amb el model;
- tocar `opencode.json`, `.opencode/` o `scripts/` des de l'agent.
```

**Comprovació:** els reptes es poden fer sense trencar l'arnès.

---

# Prompts d'ús per a l'alumnat

Aquests no construeixen l'arnès; són les ordres que farà servir l'alumnat un cop tot estigui llest.

| Ordre | Quan | Prompt equivalent si falla la comanda |
|---|---|---|
| `/base` | Primera sessió | «Implementa només la fase 0 de FASES.md seguint BASE.md. Crea els fitxers, executa npm install i npm run check.» |
| `/fase 1` | Capçalera i peu | «Implementa només la fase 1 de FASES.md. No facis cap altra fase. En acabar, executa npm run check.» |
| `/fase 2` | Hero | «Implementa només la fase 2 de FASES.md...» |
| `/fase 3` | Funcions | «Implementa només la fase 3 de FASES.md...» |
| `/fase 4` | Preus | «Implementa només la fase 4 de FASES.md...» |
| `/fase 5` | Testimoni i formulari | «Implementa només la fase 5 de FASES.md...» |
| `/fase 6` | Legals | «Implementa només la fase 6 de FASES.md...» |
| `/arregla ...` | Correcció puntual | «Corregeix només aquest problema: ... No refactoritzis. Executa npm run check.» |
| `/qa` | Final | «Fes la revisió final amb npm run qa. No editessis cap fitxer. Llegeix el manifest i retorna problemes per gravetat.» |

---

# Si un prompt falla

## Reparació puntual

```text
No ha funcionat: <error exacte>.
Corregeix només <fitxer> perquè compleixi <criteri>.
No refactoritzis ni toquis cap altre fitxer.
Torna a executar <comprovació> i retorna el resultat.
```

## Si l'agent toca fitxers de més

1. `git diff --stat` per identificar-ho.
2. Reverteix els fitxers no desitjats.
3. Torna a executar el prompt afegint: «Toca només `<fitxer>` i cap altre».

## Si s'atura per `steps`

1. No augmentis `steps` per defecte.
2. Divideix el prompt en dos: un per crear l'estructura i un per completar el contingut.
3. Torna a provar amb el mateix criteri d'acceptació.

## Si inventa contingut

Afegeix al prompt: «No inventis seccions ni textos. Fes servir només SPEC.md i lorem ipsum».

---

# Commits suggerits

1. `A1-A3`: contracte, especificació i fases.
2. `A4`: recepta de la base.
3. `A5-A7`: agent, permisos i gitignore.
4. `B1-B5`: ordres i skill.
5. `C1-C5`: check i captures.
6. `C6-C7`: prova i auditoria.
7. `D1-D3`: guia de l'alumnat.

No deixis que l'agent faci els commits: revisa el diff i fes-los tu.
