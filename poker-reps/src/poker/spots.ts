import { COMBOS, HAND_GRID } from './hands';

/** Seats at a 6-max table, in the order they act before the flop. */
export const SEATS = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'] as const;
export type Seat = (typeof SEATS)[number];

/** One decision point. This matches the spot file format in docs/BUILD_PLAN.md. */
export type Spot = {
  id: string;
  format: 'cash6';
  stackBB: number;
  /** What happened before hero acts, e.g. "HJ:R2.5". */
  history: string[];
  hero: Seat;
  /** Hero's options: "F" fold, "C" call, "R8" raise to 8bb, "A" all-in. */
  actions: string[];
  /** For each hand, how often to take each action. The order matches `actions`. */
  strategy: Record<string, number[]>;
  source: string;
};

export type ActionKind = 'fold' | 'call' | 'raise' | 'allIn';

/** Turns an action code such as "R2.5" into something the screens can show. */
export function readAction(code: string): { kind: ActionKind; label: string; size?: number } {
  if (code === 'F') return { kind: 'fold', label: 'Fold' };
  if (code === 'C') return { kind: 'call', label: 'Call' };
  if (code === 'A') return { kind: 'allIn', label: 'All-in' };
  const size = Number(code.slice(1));
  return { kind: 'raise', label: `Raise ${size}`, size };
}

/** What a seat has already done in this spot, or undefined if it hasn't acted. */
export function seatAction(spot: Spot, seat: Seat): string | undefined {
  return spot.history.find((step) => step.startsWith(`${seat}:`))?.split(':')[1];
}

/** How often each action is taken across all 1,326 combos. */
export function overallFrequencies(spot: Spot): number[] {
  const totals = spot.actions.map(() => 0);
  let combos = 0;
  for (const hand of HAND_GRID.flat()) {
    combos += COMBOS[hand.kind];
    spot.strategy[hand.name].forEach((frequency, i) => {
      totals[i] += frequency * COMBOS[hand.kind];
    });
  }
  return totals.map((total) => total / combos);
}

export const percent = (frequency: number) => `${Math.round(frequency * 1000) / 10}%`;
