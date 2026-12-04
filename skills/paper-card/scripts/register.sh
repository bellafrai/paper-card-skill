#!/bin/zsh
# Register a new design: add <id> to DESIGN_ORDER and a <script> tag after the last design script in each page.
#   register.sh <project-folder> <id>
# Idempotent. Only run on a folder nobody else is editing (otherwise work in a /tmp copy).
set -e
P="${1:?project folder}"; ID="${2:?design id}"
[ -f "$P/designs/$ID.js" ] || { echo "missing $P/designs/$ID.js"; exit 1; }
if ! grep -q "'$ID'" "$P/card-engine.js"; then
  perl -0pi -e "s/(const DESIGN_ORDER = \[[^\]]*)\]/\$1, '$ID']/" "$P/card-engine.js"
fi
grep -n "DESIGN_ORDER =" "$P/card-engine.js"
for page in dev.html app.html card.html; do
  f="$P/$page"; [ -f "$f" ] || continue
  grep -q "designs/$ID.js" "$f" && { echo "$page: already has it"; continue; }
  last=$(grep -n '<script src="designs/' "$f" | tail -1 | cut -d: -f1)
  [ -n "$last" ] || { echo "$page: no design scripts found, add it by hand"; continue; }
  perl -pi -e "\$_ .= qq{<script src=\"designs/$ID.js\"></script>\n} if \$. == $last" "$f"
  echo "$page: added after line $last"
done
