import { RANKS, type Card, type Suit } from './hands';

const SUITS: Suit[] = ['spade', 'heart', 'diamond', 'club'];
const DECK: Card[] = RANKS.flatMap((rank) => SUITS.map((suit) => ({ rank, suit })));

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/** Two different cards from a full deck. Offsuit hands come up 3x as often as suited, as in real life. */
export function dealHand(): [Card, Card] {
  const first = pickRandom(DECK);
  const second = pickRandom(DECK.filter((card) => card !== first));
  return [first, second];
}
