# 3. Ampliar

### Ordres personalitzades

Una ordre és un fitxer Markdown a `.opencode/commands/`. El nom del fitxer és el nom de l'ordre: `revisar.md` crea `/revisar`. El contingut és la plantilla del prompt. Pots rebre arguments amb `$ARGUMENTS` (tots) o `$1`, `$2` (un per un), i indicar a la capçalera `description`, `agent` i `model`.

Les carpetes creen noms anidats: `.opencode/commands/team/review.md` crea `/team/review`. També pots posar ordres globals a `~/.config/opencode/commands/`; les del projecte tenen preferència.

```markdown
---
description: Revisa l'ortografia d'un fitxer
agent: build
---
Busca faltes d'ortografia a $ARGUMENTS i proposa les correccions.
```

Per inserir la sortida d'una ordre abans del prompt, escriu `!` davant de l'ordre entre accents greus (`` !`git diff` ``):

```markdown
---
description: Revisa els canvis pendents
---
Revisa aquest diff:

!`git diff`
```

Aquests blocs s'executen fora del flux de permisos de l'agent, així que no hi posis arguments que no controlis.

### Agents personalitzats

Un agent personalitzat és un fitxer Markdown a `.opencode/agents/` (o `~/.config/opencode/agents/` per a tots els projectes). El contingut és el seu system prompt i la capçalera en defineix el comportament. Amb `mode: primary` (el valor per defecte) es pot triar com a agent principal; amb `mode: all`, també pot actuar com a subagent.

```markdown
---
description: Revisa canvis sense tocar fitxers
mode: primary
model: anthropic/claude-sonnet-5-5
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
---
Revisa els canvis i indica els problemes per ordre de gravetat.
```

Tria'l amb `/agents`. Els permisos de l'agent s'apliquen després dels globals, així que poden refinar-los. Per llevar eines, fes servir aquests permisos (`edit`, `shell`, `webfetch`…) i no el camp antic `tools`. Per triar l'agent inicial d'una sessió, defineix `default_agent` a `opencode.json`.

### Subagents

La diferència amb un agent principal és on s'executa: l'agent principal condueix la sessió amb la qual parles, mentre que un subagent només es pot executar en una sessió filla, creada per l'agent principal amb l'eina `subagent`. Treballa amb context nou i torna un resultat. Un agent amb `mode: all` pot fer les dues funcions.

Un subagent és un fitxer Markdown a `.opencode/agents/` amb `mode: subagent`. El contingut és el seu system prompt, i té els seus propis permisos i model. S'executa en una sessió filla amb context nou. Escriu una `description` clara perquè el model principal sàpiga quan l'ha de fer servir.

Com que treballa en una sessió separada, les seves lectures i crides d'eines no ocupen el context de la sessió principal: només hi torna el resultat final. Així s'estalvia context (i tokens) a la conversa principal, sobretot en tasques d'exploració. El consum total pot ser semblant o fins i tot més alt, però la sessió principal es manté curta i no es degrada.

### Skills

Una skill és un fitxer `SKILL.md` dins de `.opencode/skills/<nom>/` (o `~/.config/opencode/skills/<nom>/`). OpenCode només n'anuncia el nom i la `description`; el model carrega la resta si la necessita. Per això, la descripció ha de ser curta i específica.

Per exemple, una skill per preparar commits:

```markdown
---
name: Commit
description: Prepara un missatge de commit clar a partir dels canvis
---

1. Executa `git diff --staged`.
2. Resumeix els canvis en una línia.
3. Proposa un missatge de commit i espera aprovació.
```

Es desa a `.opencode/skills/commit/SKILL.md`. El model la carrega quan la tasca ho requereix, o bé la pots forçar esmentant `@commit`.

Al costat de `SKILL.md` hi pots posar scripts, plantilles i documents de suport; les rutes que escriguis a la skill són relatives a aquest directori.

Com que només s'anuncia la descripció, pots tenir moltes skills sense ocupar context: les instruccions completes només es carreguen quan el model les necessita. Així s'estalvien tokens en cada sessió i es deixa més espai per a la feina.

### Servidors MCP

Els servidors MCP donen eines externes a l'agent. Configura'ls a `mcp.servers` de `opencode.json` amb `type` `local` (una ordre) o `remote` (una URL), o fes servir `opencode mcp add`. Afegeix només els necessaris: cada eina ocupa context. Els secrets es posen amb `{env:NAME}` i els servidors remots s'autentiquen amb `/mcps`.

Per exemple, el servidor MCP de Playwright dona a l'agent un navegador real: pot obrir la web, clicar, omplir formularis i fer captures per comprovar que una pàgina funciona. Altres servidors habituals són el de GitHub, per consultar issues i pull requests, o el de Sentry, per revisar els errors del projecte. Si el servei demana autenticació, es fa des de `/mcps`.

### Plugins

Els plugins afegeixen eines, ordres i comportaments automàtics. Es declaren a `plugins` de `opencode.json` o es deixen a `.opencode/plugins/`. S'executen amb el teu accés i sense aïllament, així que fes servir només plugins revisats i fixa'n la versió.

Per exemple, un plugin pot enviar una notificació a l'escriptori quan l'agent acaba una tasca llarga, afegir una eina que consulti el teu gestor d'incidències o amagar dades sensibles dels prompts abans d'enviar-los al model.

### Formatters

Els formatters donen format als fitxers després que l'agent els escrigui o els editi. Estan desactivats per defecte; activa'ls a `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "formatter": true
}
```

Amb `true` s'activen tots els formatters integrats que estiguin disponibles al projecte (Prettier, Biome, `gofmt`, `rustfmt`…). També pots definir-ne un de propi o desactivar-ne un de concret.

### Referències

Les referències (`references`) donen accés amb un àlies a directoris o repositoris Git fora del projecte, útils per a documentació o una llibreria compartida:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "references": {
    "docs": {
      "path": "../docs",
      "description": "Documentació del producte"
    }
  }
}
```

La `description` indica a l'agent quan ha de fer servir la referència. Per a un repositori remot, canvia `path` per `repository` i, si cal, afegeix `branch`. Les referències no donen permisos addicionals: l'accés fora del projecte continua subjecte als permisos habituals.

### Execucions no interactives

`opencode run "..."` executa una tasca sense obrir la interfície interactiva; és l'opció habitual per a scripts i per a CI (integració contínua: l'automatització que executa proves i altres tasques a cada canvi del repositori). Pots triar el model i l'agent amb `--model` i `--agent`, adjuntar fitxers amb `--file` i obtenir JSON per línies amb `--format json`:

```bash
opencode run --model opencode/big-pickle \
  --file exemple_2.md \
  "Busca faltes d'ortografia en aquest fitxer i proposa les correccions"
```

En aquest mode no hi ha ningú per aprovar accions, així que cal gestionar els permisos abans; a la CI, passa la clau com a secret.
