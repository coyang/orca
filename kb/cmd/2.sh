pairup $PAD pad
xcrun simctl install $PAD "$AFTER"; ev $PAD pad-after; t $PAD pad-after testHome; evend pad-after
xcrun simctl install $PAD "$BEFORE"; ev $PAD pad-before; t $PAD pad-before testHome; evend pad-before
