#!/bin/bash
set -uxo pipefail
OUT=/tmp/kb-out; mkdir -p $OUT
tar -xzf "$APPS/apps.tgz" -C "$APPS"
(brew list xcodegen >/dev/null 2>&1 || brew install xcodegen) >/dev/null 2>&1
bash kb/host.sh 2>&1 | tee $OUT/host.log | tail -40
(cd kb && xcodegen)
RT=$(xcrun simctl list runtimes -j | python3 -c 'import json,sys; r=[x for x in json.load(sys.stdin)["runtimes"] if x["platform"]=="iOS" and x["isAvailable"]]; print(sorted(r,key=lambda x:[int(v) for v in x["version"].split(".")])[-1]["identifier"])')
dt() { xcrun simctl list devicetypes | grep -m1 -E "$1" | sed -E 's/.*\((com.apple[^)]*)\).*/\1/'; }
PAD=$(xcrun simctl create kb-ipad "$(dt 'iPad Pro 11-inch')" "$RT"); PHONE=$(xcrun simctl create kb-phone "$(dt 'iPhone 17 \(')" "$RT")
xcrun simctl boot $PAD; xcrun simctl bootstatus $PAD -b >/dev/null
xcodebuild build-for-testing -project kb/KB.xcodeproj -scheme KB -destination "id=$PAD" -derivedDataPath /tmp/kbdd > $OUT/build-tests.log 2>&1 || { tail -40 $OUT/build-tests.log; exit 1; }
AFTER="$APPS/after/Orca.app"; BEFORE="$APPS/b/Orca.app"; mkdir -p "$APPS/b"; ditto "$AFTER" "$BEFORE"; cp "$APPS/before/main.jsbundle" "$BEFORE/main.jsbundle"; codesign --force --sign - --preserve-metadata=entitlements "$BEFORE"
t() { # t UDID VARIANT TEST
  TEST_RUNNER_PAIR="$(cat /tmp/kb-pair)" TEST_RUNNER_VARIANT=$2 xcodebuild test-without-building -project kb/KB.xcodeproj -scheme KB -destination "id=$1" -derivedDataPath /tmp/kbdd \
    -only-testing:KBUITests/KB/$3 > $OUT/$2-$3.log 2>&1; echo "== $2 $3 exit $?"; grep -E "KB:|error:" $OUT/$2-$3.log | cut -c1-300; }
events() { xcrun simctl spawn $1 log stream --level debug --predicate 'eventMessage CONTAINS "KB78142"' --style compact > $OUT/$2-events.log 2>&1 & echo $! > /tmp/ev.pid; }
set +x
run() { # run UDID KIND TESTS...
  local u=$1 k=$2; shift 2
  xcrun simctl install $u "$AFTER"; t $u $k-after testPair
  for v in after before; do
    [ $v = after ] && A="$AFTER" || A="$BEFORE"
    xcrun simctl install $u "$A"; events $u $k-$v
    for x in "$@"; do t $u $k-$v $x; done
    kill "$(cat /tmp/ev.pid)"
    echo "== events $k-$v"; sed -E 's/^([^ ]+ [^ ]+).*KB78142/\1/' $OUT/$k-$v-events.log | cut -c12- | tail -120
  done
}
t $PAD pad testSettings
run $PAD pad testHome testHost
xcrun simctl shutdown $PAD
xcrun simctl boot $PHONE; xcrun simctl bootstatus $PHONE -b >/dev/null
run $PHONE phone testPhone
exit 0
