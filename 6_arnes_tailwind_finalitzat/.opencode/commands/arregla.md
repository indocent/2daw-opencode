---
description: Corregeix un defecte concret sense refactoritzar
agent: constructor
---

Corregeix un sol defecte concret de la landing de Nimbus:

$ARGUMENTS

Aquesta no és una fase nova i no has d'avançar cap fase. Si no s'ha indicat cap
defecte, pregunta'l i atura't sense editar res.

## Abans de modificar res
1. Llegeix `AGENTS.md`, `SPEC.md` i la fase afectada de `FASES.md`.
2. Llegeix `PROGRES.md` i els fitxers permesos d'aquesta fase.
3. Localitza la causa exacta del defecte i explica-la en 2-3 línies.
4. Si el defecte és ambigu, no és reproduïble o necessita tocar un fitxer no
   permès, atura't i pregunta.

## Correcció mínima
- Fes només el canvi imprescindible per eliminar el defecte.
- Si la descripció conté més d'un defecte, corregeix només el primer o pregunta;
  no barregis correccions.
- No refactoritzis, no reanomenis, no reorganitzis ni netegis codi aliè.
- No afegeixis funcionalitats, dependències, CDN ni canvis d'estil globals.
- Conserva ids, atributs `data-*`, textos, accessibilitat i comportament existents.
- Toca només els fitxers imprescindibles i permesos per la fase.
- Si cal un canvi més ampli, atura't i proposa'l sense fer-lo.

## Fase afectada
- Si la fase està `per validar`, aquesta comanda sí que autoritza a corregir
  només el defecte indicat; després torna-la a `per validar`.
- Si la fase ja era `feta`, aplica la correcció mínima, torna-la a `per validar`
  i atura't.
- Si la fase està `bloquejada`, corregeix només el defecte indicat i torna-la a
  `per validar` si build i check passen.
- No marquis mai la fase com a `feta`.

## Tancament
- Executa `npm run verify` (build → check → screenshot).
- No interpretis les captures ni facis cap escriptura Git.
- Respon amb el format de vuit línies d'AGENTS.md i indica quin defecte has
  corregit.
