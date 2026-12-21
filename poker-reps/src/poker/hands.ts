/** Card ranks from strongest to weakest. This is also the row and column order of the grid. */
export const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'] as const;

export type HandKind = 'pair' | 'suited' | 'offsuit';

export type Hand = {
  /** Standard short name, e.g. "AA", "AKs" or "72o". Spot files use the same names. */
  name: string;
  kind: HandKind;
};

/** How many ways each kind of hand can be dealt from a 52-card deck. */
export const COMBOS: Record<HandKind, number> = { pair: 6, suited: 4, offsuit: 12 };

/** The hand at one grid cell: pairs on the diagonal, suited above it, offsuit below it. */
function handAt(row: number, col: number): Hand {
  if (row === col) {
    return { name: RANKS[row] + RANKS[row], kind: 'pair' };
  }
  // The stronger rank always comes first in a hand's name, and it has the lower index.
  const high = RANKS[Math.min(row, col)];
  const low = RANKS[Math.max(row, col)];
  return col > row
    ? { name: `${high}${low}s`, kind: 'suited' }
    : { name: `${high}${low}o`, kind: 'offsuit' };
}

/** All 169 starting hands as 13 rows of 13. */
export const HAND_GRID: Hand[][] = RANKS.map((_, row) => RANKS.map((_, col) => handAt(row, col)));

export type Suit = 'spade' | 'heart' | 'diamond' | 'club';
export type Card = { rank: (typeof RANKS)[number]; suit: Suit };

/** The grid name for two dealt cards, e.g. Q♥ A♠ is "AQo". */
export function handName(a: Card, b: Card): string {
  const [high, low] = RANKS.indexOf(a.rank) <= RANKS.indexOf(b.rank) ? [a, b] : [b, a];
  if (high.rank === low.rank) return high.rank + low.rank;
  return high.rank + low.rank + (high.suit === low.suit ? 's' : 'o');
}
