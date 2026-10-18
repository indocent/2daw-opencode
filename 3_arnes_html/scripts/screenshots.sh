#!/usr/bin/env bash
# Captures de pàgina sencera amb Chrome headless per validar la Responsive.
# Ús: bash scripts/screenshots.sh
# Sortida: screenshots/<timestamp>/ i screenshots/latest

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

for cmd in google-chrome node python3 curl; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "ERROR: no trobo '$cmd' al PATH." >&2
    exit 1
  fi
done

if ! node -e 'if (typeof WebSocket === "undefined") process.exit(1)'; then
  echo "ERROR: cal Node 22 o superior (WebSocket global)." >&2
  exit 1
fi

TS="$(date +%Y-%m-%d_%H-%M-%S)"
OUT="screenshots/$TS"
mkdir -p "$OUT"

TMP_DIR="$(mktemp -d)"
PROFILE="$TMP_DIR/chrome-profile"
NODE_SCRIPT="$TMP_DIR/shoot.mjs"
CHROME_LOG="$TMP_DIR/chrome.log"
SERVER_LOG="$TMP_DIR/server.log"

free_port() {
  node -e 'const net=require("node:net");const s=net.createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close();});'
}

HTTP_PORT="$(free_port)"
DEBUG_PORT="$(free_port)"

cleanup() {
  if [ -n "${SERVER_PID:-}" ]; then kill "$SERVER_PID" 2>/dev/null || true; fi
  if [ -n "${CHROME_PID:-}" ]; then kill "$CHROME_PID" 2>/dev/null || true; fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

python3 -m http.server "$HTTP_PORT" --bind 127.0.0.1 --directory "$ROOT" >"$SERVER_LOG" 2>&1 &
SERVER_PID=$!

for _ in $(seq 1 40); do
  curl -sf "http://127.0.0.1:$HTTP_PORT/" >/dev/null && break
  sleep 0.25
done
if ! curl -sf "http://127.0.0.1:$HTTP_PORT/" >/dev/null; then
  echo "ERROR: el servidor local no respon al port $HTTP_PORT." >&2
  cat "$SERVER_LOG" >&2 || true
  exit 1
fi

CHROME_ARGS=(
  --headless=new
  --disable-gpu
  --disable-dev-shm-usage
  --hide-scrollbars
  --no-first-run
  --no-default-browser-check
  --user-data-dir="$PROFILE"
  --remote-debugging-port="$DEBUG_PORT"
)
if [ "$(id -u)" -eq 0 ]; then
  CHROME_ARGS+=(--no-sandbox)
fi

google-chrome "${CHROME_ARGS[@]}" about:blank >"$CHROME_LOG" 2>&1 &
CHROME_PID=$!

for _ in $(seq 1 80); do
  curl -sf "http://127.0.0.1:$DEBUG_PORT/json/version" >/dev/null && break
  sleep 0.25
done
if ! curl -sf "http://127.0.0.1:$DEBUG_PORT/json/version" >/dev/null; then
  echo "ERROR: Chrome no ha arrencat en mode headless." >&2
  tail -n 20 "$CHROME_LOG" >&2 || true
  exit 1
fi

cat > "$NODE_SCRIPT" <<'JS'
import { writeFile } from "node:fs/promises";

const [outDir, debugPort, httpPort] = process.argv.slice(2);
const baseUrl = `http://127.0.0.1:${httpPort}/`;

const viewports = [
  { width: 320, height: 800 },
  { width: 375, height: 812 },
  { width: 576, height: 900 },
  { width: 768, height: 1024 },
  { width: 992, height: 900 },
  { width: 1200, height: 900 },
  { width: 1440, height: 900 },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const health = await fetch(baseUrl);
if (!health.ok) {
  throw new Error(`El servidor local retorna HTTP ${health.status}`);
}

const targetRes = await fetch(
  `http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent("about:blank")}`,
  { method: "PUT" },
);
if (!targetRes.ok) {
  throw new Error(`No puc crear la pestanya de Chrome: HTTP ${targetRes.status}`);
}
const target = await targetRes.json();

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = () => reject(new Error("No puc connectar amb Chrome per CDP"));
});

let nextId = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (!msg.id || !pending.has(msg.id)) return;
  const { resolve, reject } = pending.get(msg.id);
  pending.delete(msg.id);
  if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
  else resolve(msg.result);
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");

const report = [];
for (const { width, height } of viewports) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
  });
  const nav = await send("Page.navigate", { url: `${baseUrl}?w=${width}` });
  if (nav.errorText) throw new Error(`Error navegant a ${width}px: ${nav.errorText}`);
  await sleep(2200);

  const { cssContentSize } = await send("Page.getLayoutMetrics");
  const contentWidth = Math.ceil(cssContentSize.width);
  const contentHeight = Math.ceil(cssContentSize.height);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: contentWidth, height: contentHeight, scale: 1 },
  });
  await writeFile(`${outDir}/${width}px.png`, Buffer.from(shot.data, "base64"));
  report.push(
    `${width}px  ${contentWidth}x${contentHeight}  overflow=${contentWidth > width ? "SI" : "no"}`,
  );
}

await send("Emulation.setDeviceMetricsOverride", {
  width: 375,
  height: 812,
  deviceScaleFactor: 1,
  mobile: true,
});
await send("Page.navigate", { url: `${baseUrl}?menu=1` });
await sleep(2200);
await send("Runtime.evaluate", {
  expression: "document.querySelector('.navbar-toggler').click()",
});
await sleep(600);

const menuState = await send("Runtime.evaluate", {
  expression: `JSON.stringify({
    expanded: document.querySelector('.navbar-toggler')?.getAttribute('aria-expanded'),
    shown: document.querySelector('#mainNav')?.classList.contains('show')
  })`,
  returnByValue: true,
});
if (typeof menuState.result?.value !== "string") {
  throw new Error("No s'ha pogut comprovar el menú hamburger");
}
const menu = JSON.parse(menuState.result.value);
if (menu.expanded !== "true" || !menu.shown) {
  throw new Error("El menú hamburger no s'ha obert correctament");
}

const metrics = await send("Page.getLayoutMetrics");
const menuWidth = Math.ceil(metrics.cssContentSize.width);
const menuHeight = Math.ceil(metrics.cssContentSize.height);
const menuShot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y: 0, width: menuWidth, height: menuHeight, scale: 1 },
});
await writeFile(
  `${outDir}/375px-menu-obert.png`,
  Buffer.from(menuShot.data, "base64"),
);
report.push(`375px-menu-obert  aria-expanded=${menu.expanded}  show=${menu.shown}`);

console.log(report.join("\n"));

await fetch(`http://127.0.0.1:${debugPort}/json/close/${target.id}`).catch(() => {});
ws.close();
JS

node "$NODE_SCRIPT" "$OUT" "$DEBUG_PORT" "$HTTP_PORT"

ln -sfn "$TS" screenshots/latest

echo ""
echo "SHOTS_DIR=$OUT"
echo "SHOTS_LATEST=screenshots/latest"
