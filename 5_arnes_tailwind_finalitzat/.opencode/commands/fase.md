---
description: Implementa una fase concreta de FASES.md amb l'agent constructor
agent: constructor
subagent: false
---

Implementa una sola fase del projecte Nimbus.

Fase indicada: $ARGUMENTS

Si no hi ha cap número de fase, no modifiquis res: respon només demanant el número de fase i atura't.

Abans de tocar res:
1. Llegeix `AGENTS.md`, `ENCARREC.md`, `SPEC.md`, `FASES.md` i la fase indicada.
2. Identifica els «Fitxers permesos» d'aquesta fase i no editïs cap altre fitxer.
3. Revisa l'estat actual de l'scaffold i de les fases anteriors.

Durant la feina:
- Implementa només aquesta fase; no avancis ni refactoritzis fases futures.
- Respecta els ids, `data-*`, textos ficticis, accessibilitat, responsive i formulari de demostració de `SPEC.md`.
- No afegeixis dependències, scripts, config, CDN ni estils en línia.
- No modifiquis els documents del projecte ni la configuració del build.
- No facis commits ni obris imatges.
- Treballa de manera autònoma dins de la fase; només atura't si falta informació indispensable.

En acabar:
1. Executa `npm run build`, `npm run validate` i `npm run screenshots`.
2. Corregeix només els errors d'aquesta fase dins dels fitxers permesos.
3. Si la validació detecta errors d'una fase anterior, no els corregeixis: indica'ls a `Pendent`.
4. Comprova que no has tocat cap fitxer prohibit.
5. Respon exactament amb aquest format:
   - `Fase`: número i títol de la fase.
   - `Fitxers`: només les rutes creades o modificades.
   - `Comprovació`: comandes executades, resultat i ruta de captures i manifest.
   - `Pendent`: incidències o «Cap».

Si la fase és ambigua, incompleta o depèn d'una fase anterior no feta, atura't i explica-ho a `Pendent` sense inventar contingut.
