#!/bin/zsh
# Screenshot a design in headless Chrome.
#   shots.sh <project-folder> <id> [port] [quick|card|cover|full]
#   default: zoomed front, the same 1.7 s later (to see animation), and the open card  (~1-2 min, run with a long timeout)
#   quick:   zoomed front only, for drafts
#   card:    zoomed front and open card, for drafts with a themed inside
#   cover:   two zoomed front frames, for cover polish
# Needs `python3 -m http.server <port>` running in the folder. Writes /tmp/<id>-*.png and small *-s.png copies to Read.
# Zoom shot mapping: the card's 300x400 units span x 243..1280, y 263..1651 px of the 1520x2000 image (~3.46 px/unit),
#   so to crop card box (x,y,w,h):  sips -c $((h*3.46)) $((w*3.46)) --cropOffset $((263+y*3.46)) $((243+x*3.46)) in.png --out crop.png
P="${1:?project folder}"; ID="${2:?design id}"; PORT="${3:-8765}"; MODE="${4:-full}"
F="$P/designs/$ID.js"
[ -f "$F" ] || { echo "ERROR: $F not found"; exit 1; }
# a syntax error makes dev.html silently fall back to the first card (globe) - catch it before shooting
node --check "$F" || { echo "ERROR: syntax error in $F (fix before shooting)"; exit 1; }
grep -q "'$ID'" "$P/card-engine.js" && grep -q "designs/$ID.js" "$P/dev.html" || { echo "ERROR: $ID not registered (run register.sh)"; exit 1; }
curl -s -o /dev/null "http://localhost:$PORT/dev.html" || { echo "ERROR: no server on port $PORT"; exit 1; }
CH="${PAPER_CARD_CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
shot() { rm -f "$2"; "$CH" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
  --force-device-scale-factor=2 --window-size="$3" --virtual-time-budget="$4" --user-data-dir="$(mktemp -d)" \
  --screenshot="$2" "http://localhost:$PORT/$1" >/dev/null 2>&1; }
shot "dev.html?d=$ID&state=out&zoom=1" /tmp/$ID-front.png 760,1000 3500 &
if [ "$MODE" = cover ] || [ "$MODE" = full ]; then
  shot "dev.html?d=$ID&state=out&zoom=1" /tmp/$ID-front2.png 760,1000 5200 &
fi
if [ "$MODE" = card ] || [ "$MODE" = full ]; then
  shot "dev.html?d=$ID&state=open" /tmp/$ID-open.png 1200,900 3500 &
fi
wait
if [ "$MODE" = quick ] || [ "$MODE" = card ]; then
  rm -f /tmp/$ID-front2.png /tmp/$ID-front2-s.png
fi
if [ "$MODE" = quick ] || [ "$MODE" = cover ]; then
  rm -f /tmp/$ID-open.png /tmp/$ID-open-s.png
fi
for f in front front2 open; do [ -f /tmp/$ID-$f.png ] && sips -Z 700 /tmp/$ID-$f.png --out /tmp/$ID-$f-s.png >/dev/null && echo /tmp/$ID-$f-s.png; done
exit 0
