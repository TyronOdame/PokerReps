import type { Card } from './hands';
import { HAND_GRID } from './hands';
import type { Spot } from './spots';

/**
 * MADE-UP NUMBERS for designing the screens. This is not a real strategy, so don't study it.
 * Phase 2 replaces it with spot files from assets/spots.
 */
const PLAYED_HANDS: Record<string, [fold: number, call: number, raise: number]> = {
  AA: [0, 0, 1], KK: [0, 0, 1], QQ: [0, 0, 1], JJ: [0, 0.4, 0.6], TT: [0, 0.65, 0.35],
  '99': [0.1, 0.75, 0.15], '88': [0.3, 0.7, 0], '77': [0.5, 0.5, 0], '66': [0.7, 0.3, 0], '55': [0.8, 0.2, 0],
  AKs: [0, 0.2, 0.8], AQs: [0, 0.5, 0.5], AJs: [0, 0.6, 0.4], ATs: [0.2, 0.5, 0.3], A9s: [0.7, 0, 0.3],
  A5s: [0.3, 0, 0.7], A4s: [0.5, 0, 0.5], A3s: [0.8, 0, 0.2],
  KQs: [0, 0.55, 0.45], KJs: [0.15, 0.5, 0.35], KTs: [0.45, 0.3, 0.25], QJs: [0.25, 0.55, 0.2],
  QTs: [0.6, 0.3, 0.1], JTs: [0.3, 0.6, 0.1], T9s: [0.6, 0.35, 0.05], '98s': [0.8, 0.2, 0],
  '87s': [0.85, 0.15, 0], '76s': [0.85, 0.15, 0],
  AKo: [0, 0.1, 0.9], AQo: [0.2, 0.3, 0.5], AJo: [0.75, 0, 0.25], KQo: [0.55, 0.15, 0.3],
};

export const SAMPLE_SPOT: Spot = {
  id: 'sample-CO-vs-HJ-2.5',
  format: 'cash6',
  stackBB: 100,
  history: ['UTG:F', 'HJ:R2.5'],
  hero: 'CO',
  actions: ['F', 'C', 'R8'],
  strategy: Object.fromEntries(
    HAND_GRID.flat().map(({ name }) => [name, PLAYED_HANDS[name] ?? [1, 0, 0]])
  ),
  source: 'Made-up sample for screen design',
};

export const SAMPLE_HANDS: [Card, Card][] = [
  [{ rank: 'A', suit: 'spade' }, { rank: 'Q', suit: 'heart' }],
  [{ rank: 'J', suit: 'club' }, { rank: 'T', suit: 'club' }],
  [{ rank: 'Q', suit: 'diamond' }, { rank: 'Q', suit: 'spade' }],
  [{ rank: 'K', suit: 'heart' }, { rank: '9', suit: 'club' }],
  [{ rank: 'A', suit: 'diamond' }, { rank: '5', suit: 'diamond' }],
];
