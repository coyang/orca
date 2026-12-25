xcrun simctl shutdown $PAD; xcrun simctl boot $PHONE; xcrun simctl bootstatus $PHONE -b >/dev/null
xcrun simctl install $PHONE "$AFTER"; pairup $PHONE phone
ev $PHONE phone-after; t $PHONE phone-after testPhone; evend phone-after
xcrun simctl install $PHONE "$BEFORE"; ev $PHONE phone-before; t $PHONE phone-before testPhone; evend phone-before
