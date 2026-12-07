# 2. Segon exemple

## Objectiu

No aprenem a demanar a la IA «fes-me una landing». Aprenem a muntar un entorn de treball perquè un model petit pugui construir-la per fases, amb permisos clars i validació humana.

Els models, i sobretot els models petits, poden fallar quan li demanes massa coses alhora: perdre el context, inventar seccions, oblidar requisits i donar per fetes feines sense proves.

Per això:
- es treballa en fases curtes;
- cada fase té un abast tancat i un criteri d'acceptació;
- la validació és **determinista**: build, enllaços, captures, consola i xarxa;
- el model no decideix si la feina està bé: això ho fa la persona.

Com quedarà l'arnès:

* SPEC.md: especificacions del projecte. És la versió curta, completa i verificable de les espeficacions. Serveix perquè el model sàpiga exactament què ha de construir, sense rellegir cada cop l'ENCARREC.md sencer.
* FASES.md: la construcció del projecte en fases de treball ordenades, tancades i verificables. No explica el producte ni el disseny. Defineix en quin ordre es construeix, què es pot tocar a cada fase i quan es pot considerar acabada.
* AGENTS.md amb les normes de com funcionarà l'arnès.
* Scripts per revisar els resultats. El model llegeix text; la persona mira les imatges.
* Comandes /fase, /arregla i /qa.

## Prompts

Abans de començar, git add + commit. Git és el teu salvavides!

### Alinear el model abans de tocar res.

Amb **Plan**:

```
Llegeix ENCARREC.md, i els svg. No modifiquis res.
Resumeix en 10 línies:
- stack i restriccions de l'encàrrec;
- pàgines i seccions
- decisions ja preses
- riscos principals per a un model petit
```

Comprovació: El resum ha d'esmentar Vite, Tailwind 4 i 3 pàgines.

### SPEC.md

Amb **Build**:

```
Crea SPEC.md a l'arrel. Llegeix ENCARREC.md i mockup.svg abans de començar. No toquis cap altre fitxer.

Màxim 80 línies. Destil·la l'encàrrec; no el copiïs sencer. Inclou:
- les pàgines que s'han de generar
- les seccions de cada pàgina i l'ordre
- els ids i atributs data-* que faran servir els scripts
- els textos i noms ficticis que es poden fer servir
- la paleta i la tipografia
- el comportament del menú i del formulari
- els criteris d'acceptació

No escriguis HTML ni CSS. Retorna un resum de 5 línies.
```

Comprovació: llegeix SPEC.md, té menys de 80 línies, inclou les tres pàgines, ids amb noms correctes, accessibilitat, sense URLS externes, cap bloc de HTML o CSS.

Dubtes?

```
/btw que vol dir "els ids i atributs data-* que faran servir els scripts"?
```

Recorda, git add & git commit abans d'avançar.

### Scaffold

```
/btw que vol dir scaffold?
```

*Consultar online darreres versions de Vite i Tailwind*

Amb **Build**:

```
Llegeix SPEC.md i crea un scaffold Vite 8.4.1 + Tailwind 4.3.5 multi-pàgina amb src/style.css, src/main.js, base './' i la paleta. Executa npm install i npm run build.
No facis cap secció ni modifiquis cap fitxer existent.
```

Comprovació: 
* npm run build acaba sense errors.
* Existeixen package.json, vite.config.js, src/style.css, src/main.js i els tres html de SPEC.md.
* No hi ha encara hero, funcions, preus ni formulari.
* No s'han tocat ENCARREC.md, SPECS.md, mockup.svg, opencode.json ni public/.
* La paleta inclou els color principal del logotip.

Executar `npm run dev` si vols des de la consola d'opencode escrivit **!** abans. 

Amb **Build**, per simplificar-nos la vida quan treballem des de dins d'opencode:

```
Afegeix la comanda npm run stop per aturar el servidor de desenvolupament
```

Recorda, git add & git commit abans d'avançar.

### FASES.md

Amb **Build**:

```
Crea FASES.md a l'arrel. Llegeix ENCARREC.md i SPEC.md, i mira l'scaffold que ja existeix. No toquis cap altre fitxer.

Divideix la construcció del projecte en un màxim de 12 fases ordenades. Màxim 100 línies.

Cada fase ha de tenir:
- objectiu;
- fitxers permesos;
- 4-6 tasques concretes;
- un criteri d'acceptació comprovable.

Les fases han de ser petites, sense solapament i pensades per fer-se una per sessió. La primera ha de deixar una base funcional i l'última ha de ser de validació final, sense funcionalitats noves.

No repeteixis SPEC.md ni escriguis codi. Retorna un resum de 15 línies amb les fases que has creat i per què les has ordenat així.
```

Comprovació:
- FASES.md existeix i té menys de 100 línies.
- Cada fase té objectiu, fitxers, tasques i criteri d'acceptació.
- Les fases no es solapen.
- L'última fase és de QA i no afegeix seccions.
- No s'ha tocat cap altre fitxer.

### AGENTS.md

Amb **Plan**:

```
Crea un prompt per definir un AGENTS.md. El desenvolupament es farà amb un model petit. S'ha de definir un agent constructor que es cridarà amb l'ordre /fase. L'agent no llegirà imatges ni farà commit.
```

En el meu cas, demano que amb la comanda /fase seleccioni automaticament quina fase és la següent a desenvolupar

Em proposa fer un document PROGRES.md, que em sembla bé.

Segueixo planificant l'AGENTS en mode plan:

```
L'agent constructor farà servir un script anomenat check per fer una comprovació al final de cada fase dels aspectes genèrics, com que no hi ha enllaços trencats, les imatges tenen alt, labels als formularis, etc, no el contingut propi de la fase.
```

Un altre script que vull definir:



### AGENTS.md

Amb **Build**:

```
Crea AGENTS.md. perquè l'agent constructor tingui les normes estables del projecte i no les hagi d'inventar
a cada sessió. Basa'l en ENCARREC.md, SPEC.md, FASES.md i l'scaffold existent. Màxim 40 línies.

Ha de deixar clar:
- es treballa amb l'agent `constructor`, una fase per sessió;
- després de cada fase, la persona fa la revisió visual de les captures;
- l'agent no llegeix imatges ni fa commits: només indica la ruta de les captures i el manifest;
- stack, comandes reals, fitxers permesos i prohibits;
- accessibilitat, responsive i formulari només de demostració;
- format de resposta: Fase, Fitxers, Comprovació, Pendent.

No toquis cap altre fitxer ni escriguis codi.
```

Comprovació. Revisa amb deteniment el document `AGENT.md`.

### agents/constructor.md

Amb **Build**:

```
Llegeix AGENTS.md, SPEC.md i FASES.md. Defineix l'agent constructor. Ha de treballar en una fase per sessió i, abans de tocar res, ha de llegir AGENTS.md, SPEC.md i la fase indicada de FASES.md. Afegeix permisos restrictius.
```

Comprovació:
* El fitxer .opencode/agents/constructor.md existeix.
* Els permisos són coherents.
* El cos no conté codi HTML/CSS.

Important ara fer commit dels canvis.

### Scripts

Amb **Build**:

```
Implementa un script determinista que farà servir l'agent constructor per fer una comprovació al final de cada fase. Ha de comprovar aspectes genèrics, com que no hi ha enllaços trencats, les imatges tenen alt, labels als formularis, etc, no el contingut propi de la fase.
```

Fixa't en tot el que s'ha modificat amb aquesta comanda.

```
Implementa un script que farà servir l'agent constructor per fer els screenshots desprès de cada fase per a que siguin validades per una persona. Ha de ser el mes lleuger possible i pensat per ser executat per un model lleuger.
```

Revisa els dos scripts per sobre. Hauries de comprovar que no fan cap altra cosa que la prevista.

### Ordres

Amb **Build**:

```
Defineix la ordre /fase per a que l'agent constructor implementi una fase
```

Comprova que ha creat dins de `.opencode/commands` el fitxer `fase.md` i com ha modificat l'AGENTS.md.

```
Defineix la ordre /arregla per a que el constructor corregeixi un defecte concret sense refactoritzar
```

Per últim, una ordre de *Quality Assurance*:

```
Defineix la ordre /qa per a guiar la revisió final humana de build, captures, consola i accessibilitat.
```
