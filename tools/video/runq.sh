#!/bin/bash
# Render a queue of lessons, one after another, skipping any whose out/<id>.done is newer than its spec.
# usage: tools/video/runq.sh [--after <file> <text>] id1 id2 ...
#   --after: first wait until <file> contains <text> (to follow another render job).
# Background jobs have a time limit, so run it again with the same list to continue where it stopped.
cd "$(dirname "$0")/../.." || exit 1
if [ "$1" = "--after" ]; then while ! grep -q "$3" "$2" 2>/dev/null; do sleep 20; done; shift 3; fi
for id in "$@"; do
  d=tools/video/out/$id.done; s=tools/video/specs/$id.js
  if [ -f "$d" ] && [ "$d" -nt "$s" ]; then continue; fi
  if python3 tools/video/make.py "$id" --render > "tools/video/out/$id.log" 2>&1; then touch "$d"; echo "done $id $(date +%H:%M)"; else echo "FAIL $id"; fi
done
echo "queue finished"
