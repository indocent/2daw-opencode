---
description: Implementa una fase de FASES.md amb l'agent constructor
agent: constructor
---

Implementa exactament una fase de `FASES.md` amb l'agent constructor.

Fase indicada: $ARGUMENTS

Si no s'ha indicat cap fase, selecciona automàticament la propera segons
`PROGRES.md` i `AGENTS.md`.

Abans de modificar res:
1. Llegeix `AGENTS.md`.
2. Llegeix `SPEC.md`.
3. Llegeix la fase indicada de `FASES.md`.
4. Llegeix `PROGRES.md` i els fitxers permesos de la fase.
5. Resumeix en 5 línies l'objectiu, els fitxers permesos, les tasques i el
   criteri d'acceptació.

Després implementa només aquesta fase, respectant els permisos restrictius de
l'agent. No avancis a la fase següent.

En acabar, executa `npm run verify` (build → check → screenshot), actualitza
`PROGRES.md` i deixa la fase en `per validar` o `bloquejada`. No interpretis les
captures ni facis cap escriptura Git. Respon amb el format de vuit línies
d'AGENTS.md.
