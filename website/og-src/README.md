Sources of the social cards in `public/og/` (1200×630). Regenerate after editing:

    for p in kit 10xworkflow; do "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
      --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=2000 \
      --screenshot=../public/og/$p.png "file://$PWD/$p.html"; done
