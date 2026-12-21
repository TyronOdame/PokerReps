# PokerReps design

Colors, spacing and corner sizes live in `src/constants/theme.ts`. Use those names, not raw hex values.

## Rules

- **Dark only.** Chart colors are tuned for one background.
- **Red, blue and green mean actions.** Raise is red, call is green, fold is blue-grey, all-in is dark red.
  These follow GTO Wizard's convention. Don't use them for anything else on a chart or table.
- **Gold means "you" or "main button".** Hero's seat, the selected hand, the active tab, Next hand.
  At most one gold button per screen.
- **Raises on the left, folds on the right** in every split bar.
- **Never rely on color alone.** Grades have a word and an icon. Actions always show their name nearby.
- **Four-color deck:** black spades, red hearts, blue diamonds, green clubs.
- **Text contrast is at least 4.5:1.** Buttons are at least 44pt tall. Grid cells are the exception (about 26pt),
  because 13 have to fit across a phone.
- **Label made-up numbers.** Pass `sample` to `Screen` whenever the data isn't a real chart.
- **Motion is a short fade** (180ms) on feedback only.

## Screens

- **Study:** seats in acting order, then the grid, action buttons (tap to highlight), and the selected hand's mix.
  The mix sits below the grid instead of in a pop-up sheet, so it never covers the chart.
- **Trainer:** table with hero at the bottom, and actions within thumb reach. Feedback replaces the buttons.
- **Stats:** summary, then accuracy by position.

## Inspiration

- GTO Wizard: dark surfaces, action colors, split cells.
- GTO Ranges+: action sequence beside the grid, instant feedback after each hand.
- Offsuit: large simple cards, few things on screen, friends leaderboard (for Phase 7).
