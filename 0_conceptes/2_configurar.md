# 2. Configurar

### `opencode.json`

La configuració del projecte es defineix a `opencode.json` o `opencode.jsonc` (JSON amb comentaris). D'ara endavant en direm `opencode.json`. El pots posar a l'arrel del projecte o a `.opencode/opencode.json`; si n'hi ha més d'un, es fusionen. Inclou `"$schema": "https://opencode.ai/config.json"` perquè l'editor validi els camps i l'autocompletat.

No hi escriguis credencials: fes servir `{env:VAR}` o `{file:path}` i comprova que la variable o el fitxer existeix, perquè si no, se substitueixen per una cadena buida. Afegeix al `.gitignore` els fitxers de claus.

### Instructions (`AGENTS.md`)

`AGENTS.md` conté la guia persistent del projecte: ordres de compilació i test, arquitectura, convencions i criteris de verificació. OpenCode carrega el `AGENTS.md` global (`~/.config/opencode/AGENTS.md`) i els del directori de treball cap amunt, i els combina. Per afegir més fitxers, patrons o URLs, fes servir la llista `instructions`.

### Permisos

Els permisos són regles `allow`, `ask` o `deny` sobre una acció i un recurs; guanya l'última regla que coincideix, així que posa les regles generals primer i les excepcions després. Per defecte es permet gairebé tot, així que per al shell comença amb `ask` i permet només les ordres que necessitis. L'accés fora del projecte es controla amb `external_directory`.

### No llegir fora del directori assignat

Per defecte, OpenCode pot llegir i editar qualsevol camí del sistema. Els camins que queden fora del directori actiu de la sessió (la Location i el seu worktree) passen primer pel permís `external_directory` i després pel de `read` o `edit`. Per tancar-los, afegeix una regla `deny`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "external_directory", "resource": "*", "effect": "deny" },
    { "action": "read", "resource": "*.env", "effect": "deny" },
    { "action": "read", "resource": "*.env.*", "effect": "deny" }
  ]
}
```

Amb `ask` en lloc de `deny` et demanarà confirmació a cada accés. Com que guanya l'última regla que coincideix, les excepcions van després de la regla general. Per exemple, per permetre un directori de referència i bloquejar la resta:

```jsonc
{
  "permissions": [
    { "action": "external_directory", "resource": "*", "effect": "deny" },
    { "action": "external_directory", "resource": "~/projectes/referencia/*", "effect": "allow" },
    { "action": "read", "resource": "~/projectes/referencia/*", "effect": "allow" }
  ]
}
```

Atenció: `external_directory` cobreix les eines de fitxers (`read`, `edit`, `write` i `patch`), però no és un sandbox. El shell s'executa amb els permisos del teu usuari i només comprova el directori de treball i els camins que el seu analitzador dedueix del text de l'ordre; una ordre com `cat ../secret` o `curl` pot arribar igualment fora. Per això, acompanya-ho d'una llista blanca de shell estreta (`shell: "*"` → `ask`) i, si necessites aïllament real, executa OpenCode en un contenidor o amb un usuari del sistema que només tingui accés al directori assignat.

### Models i proveïdors

Un proveïdor aporta models i credencials, i un model es referencia com a `provider/model`. Connecta el proveïdor amb `/connect`, tria el model amb `/models` i fixa el predeterminat amb `model`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "anthropic/claude-sonnet-4-5"
}
```

Els agents i les ordres també poden fixar el seu propi model.

### Configuració global

La configuració global viu a `~/.config/opencode/opencode.json` i s'aplica a tots els projectes. La del projecte té més precedència i pot sobreescriure'n els valors.
