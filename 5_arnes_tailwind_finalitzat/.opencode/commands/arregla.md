---
description: Corregeix un defecte concret sense refactoritzar
agent: constructor
subagent: false
---

Corregeix un únic defecte concret del projecte Nimbus.

Defecte indicat: $ARGUMENTS

Si la descripció és buida, ambigua o no indica el símptoma o el lloc esperat, no modifiquis res: demana els detalls i atura't. No endevinis.

Abans de tocar res:
1. Llegeix `AGENTS.md`, `ENCARREC.md`, `SPEC.md`, `FASES.md` i la fase relacionada.
2. Localitza la causa i el fitxer mínim implicat; revisa el codi existent.
3. Reprodueix el defecte amb build, validació o una comprovació local; no obris imatges.

Regles:
- Corregeix només aquest defecte. Una invocació, un defecte.
- Canvia només les línies estrictament necessàries i els fitxers indispensables, encara que siguin d'una fase anterior.
- Prohibit refactoritzar, renombrar, reorganitzar, reformatar, canviar abstraccions, afegir dependències, scripts o configuració, o aprofitar per millorar altres coses.
- Mantén els ids, `data-*`, textos ficticis, accessibilitat, responsive i formulari de demostració.
- Si la solució exigeix un refactor, un fitxer prohibit o un canvi d'abast, atura't i explica-ho a `Pendent`.
- No facis commits ni obris imatges.

En acabar:
1. Executa `npm run build`, `npm run validate` i `npm run screenshots`.
2. Comprova que el defecte ja no es reprodueix i que no has introduït errors nous.
3. Respon amb `Fase`, `Fitxers`, `Comprovació` i `Pendent`; a `Fase` indica «Arregla: <defecte>».
