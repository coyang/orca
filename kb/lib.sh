OUT=/tmp/kb-out; . /tmp/kb-env
build() { (cd kb && xcodegen >/dev/null); xcodebuild build-for-testing -project kb/KB.xcodeproj -scheme KB -destination "id=$PAD" -derivedDataPath /tmp/kbdd > $OUT/build-tests.log 2>&1 || { grep -E "error" $OUT/build-tests.log; tail -20 $OUT/build-tests.log; }; }
t() { # t UDID VARIANT TEST PAIRFILE
  TEST_RUNNER_PAIR="$(cat ${4:-/tmp/kb-pair})" TEST_RUNNER_VARIANT=$2 xcodebuild test-without-building -project kb/KB.xcodeproj -scheme KB -destination "id=$1" -derivedDataPath /tmp/kbdd \
    -only-testing:KBUITests/KB/$3 > $OUT/$2-$3.log 2>&1; echo "== $2 $3 exit $? $(date +%T)"; grep -E "KB:|error:" $OUT/$2-$3.log | cut -c1-300; }
ev() { xcrun simctl spawn $1 log stream --level debug --predicate 'eventMessage CONTAINS "KB78142"' --style compact > $OUT/$2-events.log 2>&1 & echo $! > /tmp/ev.pid; }
evend() { sleep 1; kill "$(cat /tmp/ev.pid)"; echo "== events $1"; sed -E 's/^([^ ]+ [^ ]+).*KB78142/\1/' $OUT/$1-events.log | cut -c12- | tail -200; }
