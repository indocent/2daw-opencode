# Arnès de canvis + captures

Flux de treball per modificar la landing (`index.html`) i generar captures de pantalla automàticament després de cada canvi, per validar-les abans de continuar.

## Requisits

- Bash, `google-chrome`, `python3` i `curl`.
- Node 22 o superior (necessari per al WebSocket que parla amb Chrome).
- Connexió a internet: Bootstrap i les icones es carreguen per CDN.

## Fitxers

```
index.html                     # pàgina que s'edita
index.original.html            # còpia de l'original abans de migrar
scripts/screenshots.sh         # genera les captures
.opencode/agents/web.md        # regles i permisos de l'agent
.opencode/commands/canvi.md    # comanda /canvi
```

## Ús

1. Demana un canvi:

   ```text
   /canvi afegeix una secció de testimonis
   ```

2. L'agent edita `index.html`, executa les captures i s'atura.
3. Obre `screenshots/latest/` i revisa les imatges.
4. Si el resultat és correcte, demana el següent canvi. Si no, corregeix:

   ```text
   /canvi redueix l'espaiat de les targetes
   ```

Després del primer `/canvi`, la sessió queda a l'agent `web`, així que els missatges següents també generen captures automàticament.

## Captures

Cada execució crea una carpeta amb timestamp:

```
screenshots/
├── 2026-10-18_19-44-40/
│   ├── 320px.png
│   ├── 375px.png
│   ├── 375px-menu-obert.png
│   ├── 576px.png
│   ├── 768px.png
│   ├── 992px.png
│   ├── 1200px.png
│   └── 1440px.png
└── latest -> 2026-10-18_19-44-40
```

Són captures de pàgina sencera. L'script també comprova:

- que no hi hagi desbordament horitzontal a cap amplada;
- que el menú hamburger s'obri correctament a 375 px.

Si alguna comprovació falla, l'script surt amb error i l'agent no pot donar el canvi per bo.

Per executar-lo manualment:

```bash
bash scripts/screenshots.sh
```

La darrera línia de sortida és `SHOTS_DIR=screenshots/<timestamp>`.

## Límits de l'agent

L'agent `web` està tancat a propòsit:

- només pot editar `index.html`;
- només pot executar `bash scripts/screenshots.sh`;
- no pot fer preguntes, llançar subagents, cercar a la web ni carregar skills;
- màxim 10 passos per missatge;
- model: `deepseek/deepseek-flash`.

Si un canvi necessita crear fitxers, tocar el CSS fora de `index.html` o consultar documentació, fes-lo amb l'agent Build.

## Personalització

- **Model**: canvia la línia `model:` de `.opencode/agents/web.md` (per exemple `deepseek/deepseek-flash#low`).
- **Amplades**: edita l'array `viewports` dins de `scripts/screenshots.sh`.
- **Altures del viewport**: els valors `height` de cada entrada de `viewports` només afecten la simulació; la captura sempre és de pàgina sencera.

## Problemes habituals

- **`El servidor local no respon`**: comprova que `python3` hi sigui. L'script tria un port lliure, així que no hauria de xocar amb altres servidors.
- **`Chrome no ha arrencat`**: comprova que `google-chrome` funcioni en mode headless. Si executes com a root, l'script afegeix `--no-sandbox`.
- **La pàgina surt sense estils**: revisa la connexió a internet o el CDN de Bootstrap.
- **L'agent no apareix o `/canvi` no existeix**: reinicia OpenCode; els agents i les comandes es recarreguen en desar els fitxers, però un reinici ho forces.
