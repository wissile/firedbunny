#!/bin/bash
# Render lessons one after another: bash tools/video/queue.sh l-bonds l-etfs ...  (log: out/<id>.log)
# Waits for any queue started earlier, so queues never render at the same time.
cd "$(dirname "$0")/../.."
while pgrep -f "bash .*queue.sh" | awk -v me=$$ '$1 < me' | grep -q .; do sleep 15; done
while pgrep -f "make.py .* --render" >/dev/null; do sleep 15; done
for id in "$@"; do python3 tools/video/make.py "$id" --render > "tools/video/out/$id.log" 2>&1 && echo "done $id" || echo "FAILED $id"; done
