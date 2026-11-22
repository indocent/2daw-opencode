#!/usr/bin/env bash
set -euo pipefail

# Genera captures responsive (per defecte amb estats: menú i formulari).
# Requereix Node >= 22 i Google Chrome. Sobreescriu el navegador amb CHROME_BIN.
#
#   ./scripts/screenshots.sh
#   STATES=default,menu ./scripts/screenshots.sh
#   FULL=0 ./scripts/screenshots.sh          # només viewport (900 px)
#   HEIGHT=1200 FORM_WIDTHS=768 ./scripts/screenshots.sh

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STAMP="$(date +%Y%m%d-%H%M%S)"
OUT="$ROOT/screenshots/$STAMP"

echo "Generant captures a $OUT"
node "$ROOT/scripts/capture.mjs" --root "$ROOT" --out "$OUT"

ln -sfn "$STAMP" "$ROOT/screenshots/latest"
echo "Darrera execució: $ROOT/screenshots/latest"
