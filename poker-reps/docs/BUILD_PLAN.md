# Poker GTO study app – build plan

Dec 19, 2026 · @Ty

## Summary

Version 1 is a preflop-only study chart plus trainer for 6-max cash (100bb) and MTTs. Studying and training work offline, and a free Supabase project syncs progress between friends, and the total cost is $0–$25. The app needs two things: a strategy library of solved preflop spots, and a mobile UI that browses that library and quizzes you from it. The UI is the easy part. The library is the real work, so the plan builds a small one first and grows it.

| Decision | Choice for v1 |
| --- | --- |
| Streets covered | Preflop only. Postflop comes in a later phase. |
| Formats | 6-max cash at 100bb, charts taken from GTO Wizard's free preflop library; MTT at several stack depths, chip EV only (ICM in a later phase) |
| Audience | You and friends. Not published to the app stores. |
| Tech stack | Recommended: Expo (React Native) + TypeScript. You learn one language and ship to iPhone and Android. |
| Backend | Supabase free tier, used only to sync trainer results between friends. Strategy data still ships inside the app. |
| Budget | $0 for Android. iPhone needs either Expo Go (free) or an Apple Developer account ($99/yr) to share with friends. |

## How GTO Wizard’s two features work

Both features sit on top of one library of pre-solved spots. Nothing is calculated while you use the app, which is why every screen loads instantly.

**Study mode.** You choose a format, number of players, stack depth, bet sizing and the action so far. The app then shows a 13×13 grid of all 169 starting hands, with each cell colored by action. A hand that mixes actions shows split colors with exact frequencies, for example raise 17.5% and fold 82.5%. Tapping an action above the grid moves you down the game tree and shows the opponent’s response range. A side panel breaks the strategy down by hand and by combo. ([VIP-Grinders review](https://www.vip-grinders.com/poker-tools/gto-wizard-review/), [PokerListings review](https://www.pokerlistings.com/poker-tools/trackers/gto-wizard))

**Practice mode (the Trainer).** You set up a drill by format, positions, pot type, street and board texture, then play against GTO bots, one in every other seat at the table. After every decision you see your action, the GTO action and the EV you lost, along with a grade from Best down to Blunder. Settings include Learning Mode (pauses after a mistake), RNG mode (for practicing mixed strategies), a timebank, up to 4 tables at once, speed control, and saved drills. Each session ends with a stats dashboard and a hand-by-hand review. The Trainer can only deal spots that exist in the library. ([PokerNews trainer guide](https://www.pokernews.com/poker-tools/gto-wizard/trainer.htm))

**Pricing.** The free plan gives 10 trainer hands a day. Paid plans cost $39–$229 a month.

## Feature 1: Study chart

The Study chart is a phone-sized version of GTO Wizard’s preflop grid. You pick a spot, see the strategy for all 169 hands, and tap through the action sequence.

**Screen layout (portrait phone)**

1. **Spot bar** across the top: format (Cash 6-max / MTT), stack depth (100bb for cash; 10–60bb for MTT), and the action so far shown as tappable chips, e.g. `UTG fold → HJ raise 2.5 → CO ?`. Tapping a chip jumps back to that point.
2. **Seat ring**: a small six-seat table. It highlights the hero seat and shows each seat’s action, so position is always visible.
3. **13×13 grid** filling the width of the screen: pairs on the diagonal, suited hands above it, offsuit hands below. Each cell is a horizontal bar split by action frequency. Colors: fold blue-grey, call green, raises red in shades by size, all-in dark red.
4. **Action strip** under the grid: one button per action, each showing its overall frequency (e.g. Raise 2.5bb 18.4%). Tap to filter the grid to that action. Long-press to take that action and move down the tree to the next player’s decision.
5. **Hand detail sheet**: tap a cell to open a bottom sheet with that hand’s frequencies, its combo count (6, 4 or 12), and EV when the spot has it.

**Extras that cost little**

- Range summary: % of hands and number of combos in each action.
- Compare toggle: show two positions side by side, e.g. UTG open vs BTN open.
- Favorites list for spots you study often.
- Built-in range editor: paint cells with a finger to enter or fix strategy data. The same screen doubles as your data-entry tool (see the data plan).

## Feature 2: Practice trainer

The trainer deals you a seat and two cards, you act, and it grades you against the library right away. It reuses the same spot data as the Study chart.

**Drill setup**

- Format and stack depth.
- Hero positions (multi-select) and spot types: RFI (raise first in), vs open, vs 3-bet, vs 4-bet, and push/fold for short-stack MTT spots.
- Hand filter: all hands, or skip the obvious ones (e.g. leave out any hand that is 100% fold in every selected spot). This matches GTO Wizard’s Simple and Grouped levels.
- Session length (10 / 25 / 50 / unlimited hands) and an optional timebank (e.g. 8 seconds per decision).

**Bots at the table.** The drill setup includes a table size, and the trainer seats one bot in every other chair: 5 bots at a 6-max table, 7 at an 8-max MTT table. Each bot plays its own seat’s strategy from the library. Bots that act before you sample an action from their mix (e.g. UTG opens 18% of the time), so every hand is a different lineup. Bots that act after you respond the same way, which can lead to a 3-bet or 4-bet decision for you. A table size is offered only when its charts exist: v1 ships 6-max cash and 8-max MTT, and heads-up or 3-handed need their own chart sets. Later, bots can take a style (GTO, tight, loose) for exploit practice.

**One hand, step by step**

1. Pick a spot from the drill and a hand weighted by combo count. Offsuit hands come up 3× as often as suited, as at a real table.
2. Show the table: a GTO bot in every other seat, stacks, the bots’ earlier actions animated in, and hero’s two cards.
3. Show the legal action buttons (Fold / Call / Raise X / All-in), with an RNG number from 1 to 100 when RNG mode is on.
4. Grade the decision and show a feedback card with your action, the GTO mix for the hand, the grade, and a mini-grid of the full range with this hand highlighted.
5. In Learning Mode, wait for a tap; otherwise deal the next hand automatically.

**Grading.** GTO Wizard grades by EV lost. Most free preflop charts give frequencies but no EV, so v1 grades by frequency and uses EV loss only where we have it (push/fold spots).

| Grade | Rule when only frequencies are known | Rule when EV is known |
| --- | --- | --- |
| Best | Your action is the hand’s most frequent action | EV loss = 0 |
| Correct | Your action is played 25% of the time or more | EV loss under 0.05bb |
| Inaccuracy | Played 5–25% of the time | 0.05–0.3bb |
| Wrong | Played under 5% of the time | 0.3–1bb |
| Blunder | Played 0% while another action is 100% | Over 1bb |

The thresholds are starting values to tune once you’ve used the trainer.

**RNG mode.** Each hand shows a number from 1 to 100. If the mix is raise 30% / fold 70%, then 1–30 means raise. You’re graded on following the number, which builds the habit of playing mixed strategies.

**Stats and review (stored on the phone)**

- Each session: hands played, accuracy %, grade counts, accuracy by position and by spot type.
- Over time: accuracy trend across 7/30/90 days, and your weakest spots ranked.
- Mistake replay: missed hands go into a review queue that deals them again on a spaced-repetition schedule (1 day, 3 days, 7 days). This beats GTO Wizard on a free budget.
- Tap any reviewed hand to open that spot in the Study chart.

## Feature 3: Friends progress and leaderboards

You and your friends each get a profile, and your trainer results sync so everyone can watch each other improve. The only server is Supabase’s free tier: 500 MB database, 50,000 monthly users, no credit card ([limits](https://automationatlas.io/answers/supabase-free-tier-limits-2026/)). The catch is that a free project pauses after 7 days with no activity, so a week where nobody trains means one tap to wake it.

**Inspiration from Offsuit.** Offsuit’s store listing advertises in-game analytics to track your progress, adding friends, and global leaderboards ([App Store](https://apps.apple.com/nl/app/id6446099491?l=nl)). Its actual stats screens aren’t shown publicly. Screenshots of the screens you like would let this spec match them closely.

**What each player sees**

- **Profile card:** hands trained, overall accuracy, average EV loss, current daily streak, and a level based on hands trained.
- **Progress chart:** accuracy and EV loss per week, so improvement is visible over months.
- **Position breakdown:** accuracy for UTG, HJ, CO, BTN, SB and BB as bars, with the weakest position flagged.
- **Spot breakdown:** RFI, vs open, vs 3-bet, vs 4-bet and push/fold accuracy, with a one-tap “drill this” button on the worst one.
- **Recent mistakes:** your last blunders, each opening that spot in the Study chart.

**Friends features**

- Friends list by invite code (no public accounts; only people you add see your stats).
- Weekly leaderboard: accuracy (minimum 100 hands, so a lucky 10-hand session can’t win), hands trained, and longest streak.
- Head-to-head compare: your stats next to a friend’s, position by position.
- Shared challenge: everyone plays the same 25 hands, dealt from the same seed, and scores are ranked.

**What syncs.** Each graded decision (spot id, hand, action, grade, EV loss, time) is saved on the phone first and uploaded when there’s a connection. The trainer still works offline. A friend’s stats are computed from their synced decisions, so nobody can edit a score by hand.

## Strategy data plan at $0

About 50 cash spots and 40 MTT spots cover most of preflop. Each spot is a small JSON file: 169 hands × 2–4 action frequencies, roughly 5 KB. The whole library is under 1 MB and ships inside the app.

**What one spot looks like**

```json
{
  "id": "cash6-100-CO-vs-HJ-2.5",
  "format": "cash6", "stackBB": 100,
  "history": ["UTG:F", "HJ:R2.5"],
  "hero": "CO",
  "actions": ["F", "C", "R8"],
  "strategy": { "AA": [0, 0, 1], "AKs": [0, 0.35, 0.65], "72o": [1, 0, 0] },
  "ev": null,
  "source": "where this chart came from"
}
```

**Where the data comes from**

| Spots | Count | Source | Cost |
| --- | --- | --- | --- |
| Cash 6-max 100bb: RFI, vs open, vs 3-bet, vs 4-bet | \~50 | Enter by hand in the app’s range editor, copying GTO Wizard's free preflop charts as the one source for every cash spot. Personal use only: the app is not distributed. | $0, about 6–10 hours of tapping |
| MTT push/fold, 5–20bb | \~30 | Compute ourselves with a small Nash push/fold solver script. This is also how you get real EV for EV-loss grading. | $0 |
| MTT 25–60bb: RFI and BB defense | \~10–20 | Enter by hand from free MTT charts | $0 |
| Postflop (later phase) | Hundreds of flops | Batch-solve on your own PC with the open-source [TexasSolver](https://github.com/bupticybee/TexasSolver). It’s AGPL-3.0 licensed, which is fine for a personal app. | $0, but many hours of PC time |

**Why not run a solver on the phone?** Phones can’t solve postflop trees fast enough, and preflop solvers aren’t freely available. Pre-solving offline and shipping the results is exactly GTO Wizard’s model.

**Licensing note.** Chart data copied from other sites stays private. If the app ever goes public or paid, that data has to be replaced with spots you computed yourself. TexasSolver’s author sells a commercial license for that case ([license FAQ](https://gitee.com/icybee/TexasSolver)).

## Tech stack and architecture

The recommended stack is Expo (React Native) with TypeScript. You learn one language, build one codebase for both iPhone and Android, and can test on your own phone from day one with no Mac and no paid account.

| Layer | Choice | Why |
| --- | --- | --- |
| App framework | Expo (React Native) | One codebase for iPhone and Android; lots of beginner tutorials |
| Language | TypeScript | Catches mistakes as you type; the solver script uses the same language |
| Hand grid | Plain React Native views | 169 cells draw fast on any phone |
| Navigation | Expo Router | One file per screen: Study, Trainer, Stats, Editor |
| App state | Zustand | Small and easy to learn |
| Local database | expo-sqlite | Decision log, stats and review queue |
| Strategy data | JSON files bundled with the app | No server; works offline |

Alternatives: Flutter is just as free, but Dart is used less outside Flutter. Native Swift or Kotlin means building the app twice.

*Diagram: All strategy data is solved ahead of time and ships inside the app (app architecture · data built offline, app reads it locally)*

```
DATA SOURCES (build time)        SPOT LIBRARY               APP ON YOUR PHONE (Expo + TypeScript)
Free preflop charts ──┐                                  ┌─> Study chart (13x13 grid by action)
  (typed in via editor)├──> JSON spot packs ────────────┼─> Trainer (deal, grade, feedback) ──> Stats (SQLite)
Push/fold solver ─────┤    ~90 files, < 1 MB, bundled   │                                       └─> Supabase sync (friends)
  (MTT 5-20bb, with EV)│    one file per spot  <─────────┴── Range editor (paint cells, save JSON)
TexasSolver (later) ··┘
```

The app never computes strategy. It only reads spot files built ahead of time, and the range editor is how most of those files get made.

## Build roadmap

Seven phases take you from an empty project to a working trainer on your phone. Each phase ends with something you can tap, plus one new skill learned. At a few evenings a week, plan on 8–12 weeks.

1. **Setup and “hello poker” (week 1).** Install Node, VS Code and Expo, and run the starter app on your phone with Expo Go. Draw a static 13×13 grid. *You learn:* TypeScript basics, React components, running on a device.
2. **Study chart v0 (weeks 2–3).** Load one spot JSON and color the grid by frequency. Add the action strip, hand detail sheet and spot picker. *You learn:* state, props, layout with flexbox, reading JSON.
3. **Range editor and first data (weeks 3–4).** Paint cells to set frequencies, save to a spot file, export JSON. Enter the 5 cash RFI spots and the 15 vs-open spots. *You learn:* touch handling, local storage, file export.
4. **Trainer v0 (weeks 4–6).** Spot and hand dealing, table view, action buttons, frequency grading, feedback card, session summary. *You learn:* randomness and weighting, game logic kept separate from the UI, navigation between screens.
5. **Stats, review and RNG (weeks 6–7).** SQLite decision log, accuracy by position, mistake replay queue, RNG mode, Learning Mode, timebank. *You learn:* databases, simple queries, timers.
6. **MTT pack (weeks 7–10).** Write the push/fold solver script (TypeScript or Python), generate 5–20bb spots with EV, enter the deeper MTT charts, and turn on EV-loss grading. *You learn:* equity math, iterative equilibrium solving.

7\. **Friends and leaderboards (weeks 10–12).** Supabase project, sign-in, invite codes, decision sync, profile and progress screens, weekly leaderboard. *You learn:* a hosted database, authentication, syncing offline data.

After phase 7: build an Android APK to share with friends, or set up iPhone sharing (see costs). Then decide whether postflop is worth the next phase.

## Cost breakdown

The app itself costs nothing to build or run. The only real expense is Apple’s fee, and only if friends on iPhone need the app installed outside of development.

| Item | Cost | Notes |
| --- | --- | --- |
| Expo, React Native, TypeScript, VS Code | $0 | All open source |
| Testing on your own phone | $0 | Expo Go app on iPhone or Android |
| Android build to share (APK) | $0 | EAS Build free tier or a local build; friends sideload it |
| Google Play account | $25 one-time | Only if you want a Play Store listing; optional |
| iPhone sharing via TestFlight | $99/year | Apple Developer Program; needed for friends on iPhone |
| Server and hosting | $0 | Supabase free tier for friends’ stats; strategy data ships in the app |
| Strategy data | $0 | Hand-entered charts plus your own push/fold solver |
| Postflop solving (later) | $0 | TexasSolver on your own PC |

## Risks, later phases and open questions

**Risks**

- **Chart quality.** Hand-entered charts are only as good as their source, and a typo trains a bad habit. Mitigation: record a source on every spot, and run a check that every hand’s frequencies sum to 100%.
- **Frequency grading is coarser than EV grading.** A 5% action may cost almost nothing. Mitigation: treat close calls gently, and add EV once the spots are self-solved.
- **Scope creep.** Postflop is 10–100× the data work. Keep it out until the preflop trainer feels finished.

**Later phases**

- Limited postflop: BTN vs BB and CO vs BB single-raised pots on about 100 representative flops, batch-solved with TexasSolver and compressed into the same JSON format.
- Your own preflop solver for cash, to replace the copied charts if the app ever goes public.
- ICM push/fold spots for the bubble and final tables, each with its own payout structure. Hand-history import.

**Open-source postflop solvers on GitHub.** TexasSolver is the pick for batch-solving flops on your PC. The others are a backup engine and learning material.

| Repo | Language | License | Status | Best use for us |
| --- | --- | --- | --- | --- |
| [TexasSolver](https://github.com/bupticybee/TexasSolver) | C++ | AGPL-3.0, free for personal use | Works; a faster free GPU version also exists | Batch-solve flops from its console version and dump strategies to JSON |
| [postflop-solver](https://github.com/b-inary/postflop-solver) | Rust | AGPL-3.0 | Development suspended in 2023 | Backup engine; also powers the in-browser WASM Postflop app |
| [poker\_solver (Noam Brown)](https://github.com/noambrown/poker_solver) | Python + C++ | See repo | River subgame solver only | Learning how CFR works before writing your own push/fold solver |
| [opensolver](https://github.com/JoakimMich/opensolver) | Rust | See repo | Hobby project | A small, readable DCFR solver |

**Open questions**

- Which phones do you and your friends use: iPhone, Android or both? This decides whether the $99 Apple fee matters.
- Do you have a Mac? Some iPhone build options need one; Expo’s cloud builds don’t.
