# AGENTS.md

Landing estàtica d'ArnesTech. Una sola pàgina, sense build.

## Stack

- HTML5 + **Bootstrap 5.3.3** via CDN (CSS i `bootstrap.bundle`), versió fixada, sense SRI.
- **Bootstrap Icons 1.11.3** via CDN.
- CSS propi a `styles.css`; JS vanilla dins `index.html`. Sense npm ni frameworks.

## Estructura

```
index.html                 # pàgina
styles.css                 # paleta de marca i ajustos
scripts/screenshots.sh     # genera captures (embolcall)
scripts/capture.mjs        # Chrome headless via CDP
.opencode/commands/canvi.md  # /canvi <descripció>
```

## Convencions

- No afegir estils en línia; fer servir utilitats i components de Bootstrap.
- Colors de marca amb variables CSS: `--bs-primary: #2563eb`, fons `#f8fafc`,
  fosc `#0f172a`. No duplicar regles de components que Bootstrap ja dona.
- Textos i comentaris en **català**.
- Responsive: `navbar-expand-lg`; serveis amb
  `row-cols-1 row-cols-md-2 row-cols-lg-3`. Comprovar 320–1400 px sense scroll horitzontal.
- Accessibilitat: skip link, `aria-label`/`aria-*` correctes, àrees tàctils ≥ 44 px.
- Canvis mínims: no refactoritzar ni reformatar sense demanar-ho. No fer commit.

## Captures (obligatori després de cada canvi)

```bash
./scripts/screenshots.sh
```

- Desa a `screenshots/<timestamp>/`; `screenshots/latest` apunta a l'última execució.
- Genera `default` (7 amplades), `menu` (< 992 px) i `form-invalid`/`form-success`
  (375 i 1200). Consulta `manifest.txt`.
- Requereix Node ≥ 22, Google Chrome i connexió al CDN.
- `screenshots/` està ignorat per Git: no hi facis `git add`.
- En acabar, indica la ruta de la carpeta de captures.
