build
xcrun simctl install $PAD "$AFTER"; t $PAD pad testRestore
ev $PAD pad-after; t $PAD pad-after testHost; evend pad-after > /dev/null
xcrun simctl install $PAD "$BEFORE"; ev $PAD pad-before; t $PAD pad-before testHost; evend pad-before > /dev/null
