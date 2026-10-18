# 3. Configurar

### `opencode.json`

La configuració del projecte es defineix en JSON o JSONC a `opencode.json(c)` o `.opencode/opencode.json(c)`. Inclou `"$schema": "https://opencode.ai/config.json"` perquè els editors validin els camps i l'autocompletat. Mantén les credencials fora: `{env:VAR}` i `{file:path}` se substitueixen per cadenes buides si falten, així que verifica-les; posa al gitignore els fitxers de claus guardats al repositori.

### Instructions (`AGENTS.md`)

`AGENTS.md` conté guia persistent del projecte: ordres de compilació i test, notes d'arquitectura, convencions i requisits de verificació. OpenCode carrega cada `AGENTS.md` des del directori de treball; els fitxers niuats es carreguen a mesura que l'agent llegeix aquells directoris. Els fitxers es combinen, no se substitueixen, i els conflictes no es resolen, així que mantén una regla autoritària per tema. Afegeix fitxers, patrons glob o URL HTTP(S) addicionals amb la llista `instructions`.

### Permisos

Els permisos són regles ordenades `action`/`resource`/`effect` (`allow`, `ask` o `deny`); guanya l'última coincidència, així que posa les regles àmplies primer i les excepcions després. Per al shell, comença amb `ask` i permet només ordres concretes. L'accés fora del projecte es controla amb `external_directory`, que per defecte està permès. Les aprovacions «Permet sempre» persisteixen al projecte i no sobreescriuen mai un `deny`.

### Models i proveïdors

Un proveïdor subministra models i credencials; una referència és `provider/model`, opcionalment amb `#variant` per a l'esforç de raonament. Connecta'l amb `/connect`, tria el model amb `/models` i fixa'n el predeterminat amb `model` a `opencode.json(c)`; les variants es trien per execució, sessió, agent o ordre i no es conserven al `model` arrel. Agents i ordres poden fixar el seu propi model; si el model configurat no està disponible, OpenCode recau en el més nou compatible.

### Configuració global

A més de la configuració del projecte, OpenCode llegeix la configuració global de `~/.config/opencode/opencode.json(c)`, que s'aplica a tots els projectes. La configuració de projecte té més precedència, així que pot sobreescriure els valors globals.
