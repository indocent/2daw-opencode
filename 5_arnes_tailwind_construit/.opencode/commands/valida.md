---
description: Marca una fase com a validada després de la revisió humana
agent: constructor
---

Aquesta comanda és l'única excepció a la regla de no marcar fases `feta`: la
persona ja ha revisat les captures i confirma la validació.

Fase indicada: $ARGUMENTS

Si no s'ha indicat cap fase, tria la fase `per validar` de número més baix.

## Abans de modificar res
1. Llegeix `AGENTS.md`, `FASES.md` i `PROGRES.md`.
2. Comprova que la fase indicada existeix.
3. Si la fase no està en estat `per validar`, atura't i explica-ho. Si ja és
   `feta`, indica que ja estava validada i no facis res.

## Actualització
- Canvia només l'estat de la fase a `feta` a `PROGRES.md`.
- No modifiquis cap altre fitxer, no facis build/check/screenshot i no facis
  escriptures Git.
- No interpretis imatges ni facis cap canvi de codi.
- Conserva la nota existent o deixa-la buida; no inventis contingut.

Respon amb una línia: `FASE: <N> · <títol> · VALIDADA` i, si cal, una nota curta.
