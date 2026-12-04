#!/bin/zsh
# Load a design in headless Chrome and print any JS errors (or "OK").
#   errcheck.sh <project-folder> <id> [port]
# Writes a temporary _errcheck.html into the project folder (deleted after) - use on a scratch copy.
P="${1:?project folder}"; ID="${2:?design id}"; PORT="${3:-8765}"
T="$P/_errcheck.html"
perl -pe 's#<head>#<head><script>window.__errs=[];addEventListener("error",e=>{__errs.push(e.message+" @"+(e.filename||"").split("/").pop()+":"+e.lineno)});addEventListener("unhandledrejection",e=>__errs.push("promise: "+e.reason));setTimeout(()=>{document.body.setAttribute("data-errs",JSON.stringify(__errs));document.body.setAttribute("data-design",typeof DESIGNS!=="undefined"&&DESIGNS.some(d=>d.id==="'$ID'")?"found":"MISSING")},2500)</script>#' "$P/dev.html" > "$T"
CH="${PAPER_CARD_CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT=$(mktemp)
run() { "$CH" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --virtual-time-budget=6000 --user-data-dir="$(mktemp -d)" \
  --dump-dom "http://localhost:$PORT/_errcheck.html?d=$ID&state=out" > "$OUT" 2>/dev/null &
  PID=$!; ( sleep 60; kill $PID 2>/dev/null ) & W=$!; wait $PID; kill $W 2>/dev/null; }
run
# a busy machine can report a false MISSING; try once more before believing it
grep -q 'data-design="found"' "$OUT" || run
rm -f "$T"
ERRS=$(grep -o 'data-errs="[^"]*"' "$OUT" | head -1); DES=$(grep -o 'data-design="[^"]*"' "$OUT" | head -1)
echo "design: ${DES:-unknown (page did not finish)}"; echo "errors: ${ERRS:-unknown}" | sed 's/&quot;/"/g'
