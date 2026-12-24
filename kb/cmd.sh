#!/bin/bash
# Waits for step N on the command branch, then runs it with fresh test sources.
N=$1; rm -rf /tmp/kb-out; mkdir -p /tmp/kb-out
[ -f /tmp/kb-stop ] && exit 0
for i in $(seq 240); do
  git fetch -q --depth 1 origin scratch/ipad-keyboard-cmd 2>/dev/null && git cat-file -e FETCH_HEAD:kb/cmd/$N.sh 2>/dev/null && break; sleep 10
done
git checkout -q -f FETCH_HEAD -- kb || { touch /tmp/kb-stop; exit 0; }
. kb/lib.sh; bash -c ". kb/lib.sh; . kb/cmd/$N.sh" 2>&1 | tee /tmp/kb-out/cmd.log
exit 0
