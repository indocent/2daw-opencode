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

* AGENTS.md amb les normes de com funcionarà l'arnès.
* SPEC.md amb les especificacions de que s'ha de construir.
* FASES.md amb l'ordre en que s'han de fer les diferents peces del projecte.
* Skill disseny-nimbus amb manual de disseny, que només s'obre quan cal.
* Scripts per revisar els resultats. El model llegeix text; la persona mira les imatges.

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

### Crear les especificacions

Amb **Build**:

```
Crea `SPEC.md` a l'arrel. Llegeix ENCARREC.md i mockup.svg abans de començar. No toquis cap altre fitxer.

Màxim 90 línies. Destil·la l'encàrrec; no el copiïs sencer. Inclou:
- pàgines: index.html, avis-legal.html i privacitat.html;
- seccions de index amb ids i hooks
- paleta: nimbus 50/100/500/600/700, accent #3b82f6, slate i font de sistema;
- textos en català o lorem ipsum, noms ficticis, sense dades reals ni promeses;
- criteris: mobile-first 320-1440, teclat, focus, contrast, labels i errors
  clars, cap URL externa, cap error de consola i build de 3 pàgines.

No escriguis HTML ni CSS. Retorna un resum de 5 línies.

Crea SPEC.mdla versió curta, ordenada i comprovable de l'encàrrec
SPEC.md és el plànol de la pàgina: . Serveix perquè el model sàpiga exactament què ha de construir, sense rellegir cada cop l'ENCARREC.md sencer.
```



### Crear l'scaffold

*Consultar online darreres versions de Vite i Tailwind*

Amb **Build**:

```
Crea un scaffold Vite 8.4.1 + Tailwind 4.3.5 multi-pàgina (index.html, avis-legal.html, privacitat.html), amb src/style.css, src/main.js, base './' i la paleta del logotip. Executa npm install i npm run build.
No facis cap secció ni toquis l'arnès.
```

Comprovació: 
* npm run build acaba sense errors.
* Existeixen package.json, vite.config.js, src/style.css, src/main.js, index.html, avis-legal.html i privacitat.html.
* No hi ha encara hero, funcions, preus ni formulari.
* No s'han tocat ENCARREC.md, mockup.svg, opencode.json ni public/.
* La paleta inclou els color principal del logotip.

Amb **Build**, per simplificar-nos la vida quan treballem des de dins d'opencode:

```
Afegeix la comanda npm run stop per aturar el servidor de desenvolupament
```

