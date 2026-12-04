#!/bin/zsh
# Start a new card design. Creates the card project from assets/starter when the folder has none yet.
#   new.sh <project-folder> <id>
set -eu

project="${1:?Card project folder required}"
id="${2:?Design ID required}"
if [[ ! "$id" =~ '^[a-z][a-z0-9]*$' ]]; then
  echo 'Use a lowercase design ID with letters and numbers.' >&2
  exit 1
fi
here="${0:A:h}"
if [[ ! -f "$project/card-engine.js" ]]; then
  if [[ -d "$project" && -n "$(ls -A "$project" 2>/dev/null)" && ! -d "$project/designs" ]]; then
    echo "$project is not empty and has no card-engine.js. Pick an empty folder or an existing card project." >&2
    exit 1
  fi
  mkdir -p "$project"
  cp -R "$here/../assets/starter/." "$project/"
  echo "Created a card project in $project" >&2
fi
destination="$project/designs/$id.js"
if ! (setopt noclobber; sed -e "s/XID/${(U)id}/g" -e "s/xid/$id/g" "$here/../references/design-template.js" > "$destination"); then
  echo "Could not create $destination. Existing designs are protected." >&2
  exit 1
fi
"$here/register.sh" "$project" "$id" >&2
echo "$destination"
