# 4. Ampliar

### Ordres personalitzades

Una ordre és un fitxer Markdown a `.opencode/commands/` el cos del qual és la plantilla del prompt; el nom del fitxer esdevé `/name`. Fes servir `$ARGUMENTS` o `$1`, `$2` per als arguments, i defineix `description`, `agent`, `model` i `subagent` al frontmatter. Una ordre s'executa a la sessió actual tret que el seu agent sigui un subagent; `subagent: true` o `false` força l'elecció. Els fitxers més propers substitueixen els del mateix nom.

### Subagents personalitzats

Un subagent personalitzat és un fitxer Markdown a `.opencode/agents/` amb `mode: subagent`; el cos esdevé el seu system prompt. Es llança amb l'eina `subagent` en una sessió filla amb context nou. Té permisos propis, no un subconjunt dels del pare, i pot usar el seu model o heretar-lo. Convé que tingui una `description` específica perquè el model triï l'agent adequat.

### Skills

Una skill és un directori amb `SKILL.md`, o un fitxer Markdown a l'arrel de `.opencode/skills/`. Només s'anuncien l'ID, el nom i la `description`; el model decideix si carrega el cos, així que escriu una descripció específica.

### Servidors MCP

Afegeix només els servidors MCP necessaris: les seves eines consumeixen context. Configura'ls a `mcp.servers` amb un nom únic després de la normalització i `type` `local` (ordre) o `remote` (URL), o fes servir `opencode mcp add`. Els remots usen OAuth per defecte —autentica't amb `/mcps`— i els secrets es posen amb `{env:NAME}` a les capçaleres o l'entorn. Per pausar un servidor, defineix `disabled: true`.

### Plugins

Els plugins amplien OpenCode amb eines, hooks i ordres. Afegeix paquets o camins locals a `plugins` a `opencode.json(c)`; els camins relatius es resolen des d'aquell fitxer. OpenCode carrega automàticament `.ts`, `.js` i directoris de paquets sota `.opencode/plugins/`; posa `-` davant d'una entrada per desactivar-la. Els plugins s'executen sense sandbox amb el teu accés, així que afegeix només codi revisat i fixat a versions exactes.

### Execucions no interactives

Fes servir `opencode run "..."` per a scripts i CI: imprimeix la resposta sense la TUI. Especifica `--model` i `--agent`, adjunta fitxers amb `--file` i emet JSON per línies amb `--format json`. Es pot continuar l'última sessió amb `--continue`. Els clients no interactius han de gestionar les aprovacions; a CI, passa la clau com a secret i afegeix `--standalone`.

```bash
opencode run --model opencode/big-pickle \
  --file exemple_2.md \
  "Busca faltes d'ortografia en aquest fitxer i proposa les correccions"
```
