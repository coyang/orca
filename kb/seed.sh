#!/bin/bash
# seed.sh DIR ORCA...  : two demo projects, a dozen workspaces, one chat
D=$1; shift; mkdir -p $D
for r in harbor-api tide-web; do
  git init -q -b main $D/$r; (cd $D/$r; git config user.email demo@example.com; git config user.name Demo; echo "# $r" > README.md; git add .; git commit -qm init)
  "$@" repo add --path $D/$r --json | head -c 200; echo
  for w in login-form rate-limits dark-mode search-index retry-queue upload-limit; do "$@" worktree create --repo path:$D/$r --name $w --json 2>&1 | head -c 160; echo; done
done
"$@" worktree list --json | head -c 1500
