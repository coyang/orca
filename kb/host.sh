#!/bin/bash
# A real, isolated Orca 1.4.322 host on this runner, seeded with demo workspaces and one chat. Prints the pairing link to /tmp/kb-pair.
set -uxo pipefail
mkdir -p /tmp/orcahost && cd /tmp/orcahost
curl -sSL -o orca.zip https://github.com/stablyai/orca/releases/download/v1.4.322/Orca-1.4.322-arm64-mac.zip && ditto -xk orca.zip . && ls
npm i -g @anthropic-ai/claude-code >/dev/null 2>&1; which claude
CLI=$(ls -d Orca.app/Contents/Resources/bin/orca* | head -1); echo "cli $CLI"
export ORCA_USER_DATA_PATH=/tmp/orcahost/data ORCA_SERVE_RUNTIME=orcad ORCA_BACKGROUND_LAUNCH=1 DO_NOT_TRACK=1
IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1)
"$PWD/$CLI" serve --port 6899 --bind "$IP" --mobile-pairing > /tmp/kb-out/serve.log 2>&1 &
for i in $(seq 60); do grep -q "Pairing URL" /tmp/kb-out/serve.log && break; sleep 2; done
grep -o 'orca://pair?code=[A-Za-z0-9_-]*' /tmp/kb-out/serve.log | head -1 > /tmp/kb-pair
bash "$GITHUB_WORKSPACE/kb/seed.sh" /private/tmp/orcahost/demo "$PWD/$CLI" > /tmp/kb-out/seed.log 2>&1
W=$("$PWD/$CLI" worktree list --json | python3 -c 'import json,sys; print([w["path"] for w in json.load(sys.stdin)["result"]["worktrees"] if w["displayName"]=="login-form"][0])')
"$PWD/$CLI" agent launch --agent claude --surface chat --worktree "path:$W" --json | head -c 600
"$PWD/$CLI" pair --mobile --address "$IP" --json | grep -o 'orca://pair?code=[A-Za-z0-9_-]*' | head -1 > /tmp/kb-pair-phone
wc -c /tmp/kb-pair /tmp/kb-pair-phone
