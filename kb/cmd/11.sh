xcrun simctl shutdown $PHONE; xcrun simctl boot $PAD; xcrun simctl bootstatus $PAD -b >/dev/null
build
xcrun simctl install $PAD "$AFTER"; t $PAD pad testRestore
