#!/bin/bash
set -uxo pipefail
OUT=/tmp/kb-out; mkdir -p $OUT
tar -xzf "$APPS/apps.tgz" -C "$APPS"
(brew list xcodegen >/dev/null 2>&1 || brew install xcodegen) >/dev/null 2>&1
bash kb/host.sh 2>&1 | tee $OUT/host.log | tail -40
RT=$(xcrun simctl list runtimes -j | python3 -c 'import json,sys; r=[x for x in json.load(sys.stdin)["runtimes"] if x["platform"]=="iOS" and x["isAvailable"]]; print(sorted(r,key=lambda x:[int(v) for v in x["version"].split(".")])[-1]["identifier"])')
dt() { xcrun simctl list devicetypes | grep -m1 -E "$1" | sed -E 's/.*\((com.apple[^)]*)\).*/\1/'; }
PAD=$(xcrun simctl create kb-ipad "$(dt 'iPad Pro 11-inch')" "$RT"); PHONE=$(xcrun simctl create kb-phone "$(dt 'iPhone 17 \(')" "$RT")
AFTER="$APPS/after/Orca.app"; BEFORE="$APPS/b/Orca.app"; mkdir -p "$APPS/b"; ditto "$AFTER" "$BEFORE"; cp "$APPS/before/main.jsbundle" "$BEFORE/main.jsbundle"; codesign --force --sign - --preserve-metadata=entitlements "$BEFORE"
cat > /tmp/kb-env <<X
PAD=$PAD
PHONE=$PHONE
AFTER="$AFTER"
BEFORE="$BEFORE"
APPS="$APPS"
X
xcrun simctl boot $PAD; xcrun simctl bootstatus $PAD -b >/dev/null
. kb/lib.sh; build
t $PAD pad testSettings
xcrun simctl install $PAD "$AFTER"; t $PAD pad testPair
exit 0
