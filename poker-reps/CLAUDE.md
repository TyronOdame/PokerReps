@AGENTS.md

# PokerReps

PokerReps is a mobile app for studying preflop poker theory, modeled on GTO Wizard's two core features:
an interactive **Study chart** (13x13 strategy grid) and a **Practice trainer** with instant grading.
It also syncs trainer results between friends with profiles and leaderboards.

The approved plan is in `docs/BUILD_PLAN.md`. Read it before starting any phase. It holds the feature
specs, the spot JSON format, the grading rules, the roadmap and the cost limits.

Design rules are in `docs/DESIGN.md`. Read it before changing any screen.

## Who you're working with

The owner (Ty) is learning React Native and TypeScript as the app gets built.

- Work one roadmap phase at a time, in small steps. Each step should end with something visible on the phone.
- When you introduce a new concept (hooks, props, state, SQLite, etc.), explain it in 2–3 plain sentences
  before or after the code. Don't lecture.
- Tell Ty which commands to run and what he should see (e.g. "scan the QR code in Expo Go; you should see the grid").
- At the end of each phase, list what was built and what was learned, then suggest the next step.

## Approved decisions (don't revisit unless Ty asks)

- v1 is **preflop only**. Formats: **6-max cash at 100bb** and **MTT** (push/fold 5–20bb, plus deeper 25–60bb charts).
- Cash chart source: **GTO Wizard's free preflop library**, one consistent set for every cash spot. Record `"source"` in each spot file.
- MTT spots use **chip EV only** in Phase 6. ICM (bubble and final-table push/fold with payout structures) is a later phase.
- The app is for Ty and friends, not the app stores. Budget is $0, plus $99/yr Apple only if friends on iPhone need TestFlight.
- Stack: Expo (SDK in package.json) + TypeScript + Expo Router, Zustand for state, expo-sqlite for the local decision log.
- Strategy data is pre-solved JSON shipped inside the app. There's no solver on the phone.
- **Supabase free tier** is the only backend, used just to sync graded decisions for friends' stats and leaderboards.
  The trainer must keep working offline: write locally first, then sync.
- Grading is by frequency (Best / Correct / Inaccuracy / Wrong / Blunder; thresholds are in the plan). It uses EV loss
  only where a spot has EV (push/fold).
- The trainer seats one GTO bot in every other seat for the chosen table size (5 at 6-max, 7 at 8-max MTT). Each bot
  samples its action from its own seat's strategy. Only table sizes with chart data can be selected.
- Postflop is a later phase, batch-solved on a PC with TexasSolver (AGPL, personal use only).

## Code layout

- `src/app/`: Expo Router screens only (Study, Trainer, Stats/Friends, Range editor).
- `src/poker/`: pure TypeScript game logic with no React imports: hand grid, combo counts, spot loading,
  dealing, bot actions, grading. Keep it pure so it's easy to test.
- `src/components/`: UI pieces (HandGrid, ActionStrip, SeatRing, FeedbackCard, ...).
- `assets/spots/`: spot JSON files, one per spot, in the format from the plan. Every hand's frequencies must sum to 1.

## Current status

- Phase 1 is built, and all three tabs have their visual design. Still to confirm: running on Ty's phone.
- Study and Trainer run on made-up numbers in `src/poker/sample-spot.ts`. Trainer cycles through 5 fixed hands.
  Stats is an empty state. Nothing is saved.
- Next: Phase 2, load real spots from `assets/spots/`, add the spot picker, and delete the sample data.

## Done means

Run `npx expo lint` and `npx tsc --noEmit` and fix anything they report before calling a step done.
