build
xcrun simctl install $PAD /tmp/kbdd/Build/Products/Debug-iphonesimulator/Host.app
ev $PAD probe; t $PAD probe testProbe; evend probe
xcrun simctl install $PAD "$AFTER"; ev $PAD pad-after; t $PAD pad-after testHost; evend pad-after > /dev/null
xcrun simctl install $PAD "$BEFORE"; ev $PAD pad-before; t $PAD pad-before testHost; evend pad-before > /dev/null
