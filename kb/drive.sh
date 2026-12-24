#!/bin/bash
# Boots an iPad, turns on windowed apps, then runs the same steps on main's JS and the PR's JS.
set -uxo pipefail
OUT=/tmp/kb-out; mkdir -p $OUT
tar -xzf "$APPS/apps.tgz" -C "$APPS"
xcrun simctl list runtimes; 
brew list xcodegen >/dev/null 2>&1 || brew install xcodegen
(cd kb && xcodegen)
RT=$(xcrun simctl list runtimes -j | python3 -c 'import json,sys; r=[x for x in json.load(sys.stdin)["runtimes"] if x["platform"]=="iOS" and x["isAvailable"]]; print(sorted(r,key=lambda x:[int(v) for v in x["version"].split(".")])[-1]["identifier"])')
DT=$(xcrun simctl list devicetypes | grep -m1 -E "iPad Pro 11-inch" | sed -E 's/.*\((com.apple[^)]*)\).*/\1/')
UDID=$(xcrun simctl create kb-ipad "$DT" "$RT"); echo "$DT $RT $UDID" | tee $OUT/device.txt
xcrun simctl boot $UDID; xcrun simctl bootstatus $UDID -b
KEY=/tmp/kb-key.json; MOCK_WORKTREE_COUNT=12 PORT=6779 MOCK_SERVER_KEY_FILE=$KEY node kb/mock-server.cjs > $OUT/mock.log 2>&1 &
sleep 3; PUB=$(python3 - <<'P'
import json;d=json.load(open('/tmp/kb-key.json'));print(d.get('publicKeyB64') or d.get('publicKey') or d)
P
); head -c 400 $OUT/mock.log
export PAIR=$(PUB="$PUB" python3 -c 'import json,base64,os;print("orca://pair?code="+base64.urlsafe_b64encode(json.dumps({"v":2,"endpoint":"ws://127.0.0.1:6779","deviceToken":"mock-device-token","publicKeyB64":os.environ["PUB"]}).encode()).decode().rstrip("="))')
xcodebuild build-for-testing -project kb/KB.xcodeproj -scheme KB -destination "id=$UDID" -derivedDataPath /tmp/kbdd > $OUT/build-tests.log 2>&1 || { tail -40 $OUT/build-tests.log; exit 1; }
t() { # t VARIANT TEST
  TEST_RUNNER_PAIR="$PAIR" TEST_RUNNER_VARIANT=$1 xcodebuild test-without-building -project kb/KB.xcodeproj -scheme KB -destination "id=$UDID" -derivedDataPath /tmp/kbdd \
    -only-testing:KBUITests/KB/$2 > $OUT/$1-$2.log 2>&1; echo "$1 $2 exit $?"; grep -E "KB:|error:|passed|failed" $OUT/$1-$2.log | tail -40; }
t setup testSettings
xcrun simctl spawn $UDID log stream --level debug --predicate 'eventMessage CONTAINS "KB78142"' --style compact > $OUT/kb-events.log 2>&1 &
APP="$APPS/after/Orca.app"
xcrun simctl install $UDID "$APP"
t after testPair
t after testKeyboard
cp "$APPS/before/main.jsbundle" "$APP/main.jsbundle"; codesign --force --sign - "$APP" || true
echo "==== BEFORE" >> $OUT/kb-events.log
xcrun simctl install $UDID "$APP"
t before testKeyboard
cat $OUT/kb-events.log | sed -E 's/^.*KB78142/KB/' | tail -150
exit 0
