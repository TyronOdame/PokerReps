import { HAND_GRID } from './hands';
import { readAction, SEATS, spotName, spotType, type Seat, type Spot } from './spots';

const SOURCE = "GTO Wizard's free preflop library, 6-max cash 100bb, typed in by hand";

/** Names a situation without its bet sizes, so a saved chart can replace the shipped one. */
export function spotKey(spot: Spot): string {
  return [spot.format, spot.stackBB, spotType(spot), spotName(spot)].join('/');
}

/** The spot id, which is also its file name in assets/spots. */
function cashId(hero: Seat, open?: { seat: Seat; size: number }): string {
  return `cash6-100-${hero}-${open ? `vs-${open.seat}-${open.size}` : 'RFI'}`;
}

/** A chart where every hand folds, ready to be painted. */
function blankChart(hero: Seat, raise: number, open?: { seat: Seat; size: number }): Spot {
  const canCall = open !== undefined || hero === 'SB';
  const actions = ['F', ...(canCall ? ['C'] : []), `R${raise}`];
  return {
    id: cashId(hero, open),
    format: 'cash6',
    stackBB: 100,
    history: SEATS.slice(0, SEATS.indexOf(hero)).map((seat) =>
      seat === open?.seat ? `${seat}:R${open.size}` : `${seat}:F`
    ),
    hero,
    actions,
    strategy: Object.fromEntries(
      HAND_GRID.flat().map(({ name }) => [name, actions.map((_, i) => (i === 0 ? 1 : 0))])
    ),
    ev: null,
    source: SOURCE,
  };
}

/** Starting raise sizes. The editor lets you change them to match the chart you're copying. */
const openSize = (seat: Seat) => (seat === 'SB' ? 3 : 2.5);
const threeBetSize = (seat: Seat) => (seat === 'SB' || seat === 'BB' ? 11 : 8);

/** The 20 charts Phase 3 needs: 5 opens, then every seat facing every earlier seat's open. */
export const BLANK_CHARTS: Spot[] = [
  ...SEATS.slice(0, -1).map((hero) => blankChart(hero, openSize(hero))),
  ...SEATS.flatMap((hero, i) =>
    SEATS.slice(0, i).map((seat) =>
      blankChart(hero, threeBetSize(hero), { seat, size: openSize(seat) })
    )
  ),
];

/** The raise hero is facing, if there is one. */
export function facedOpen(chart: Spot): { seat: Seat; size: number } | undefined {
  for (const step of chart.history) {
    const [seat, code] = step.split(':');
    const { size } = readAction(code);
    if (size) return { seat: seat as Seat, size };
  }
}

/** Changes the size hero faces. The id includes that size, so it changes too. */
export function withOpenSize(chart: Spot, size: number): Spot {
  const open = facedOpen(chart);
  if (!open) return chart;
  return {
    ...chart,
    id: cashId(chart.hero, { ...open, size }),
    history: chart.history.map((step) =>
      step.startsWith(`${open.seat}:`) ? `${open.seat}:R${size}` : step
    ),
  };
}

/** Changes the size of hero's own raise. */
export function withRaiseSize(chart: Spot, size: number): Spot {
  return {
    ...chart,
    actions: chart.actions.map((code) => (code.startsWith('R') ? `R${size}` : code)),
  };
}

/** Gives every listed hand the same mix. The rest of the chart stays as it was. */
export function paintHands(chart: Spot, hands: string[], mix: number[]): Spot {
  return {
    ...chart,
    strategy: { ...chart.strategy, ...Object.fromEntries(hands.map((hand) => [hand, mix])) },
  };
}

/** Rounds away tiny decimal errors, e.g. 1 - 0.9 is really 0.09999999999999998. */
const round = (frequency: number) => Math.round(frequency * 10000) / 10000;

/** A mix that always takes one action. */
export function pureMix(chart: Spot, action: number): number[] {
  return chart.actions.map((_, i) => (i === action ? 1 : 0));
}

/** Sets how often a call or raise is taken. Fold (always first) gets the rest, so it adds up to 1. */
export function setShare(mix: number[], action: number, share: number): number[] {
  let left = round(1 - share);
  const next = mix.map((frequency, i) => {
    if (i === action) return share;
    if (i === 0) return 0;
    const kept = Math.min(frequency, left);
    left = round(left - kept);
    return kept;
  });
  next[0] = left;
  return next;
}

/** The hands under a straight line across the grid, so a fast drag doesn't skip any. */
export function handsAlong(from: Point, to: Point, gridSize: number): string[] {
  const cell = gridSize / HAND_GRID.length;
  const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (cell / 4)));
  const hands = new Set<string>();
  for (let i = 0; i <= steps; i++) {
    const col = Math.floor((from.x + ((to.x - from.x) * i) / steps) / cell);
    const row = Math.floor((from.y + ((to.y - from.y) * i) / steps) / cell);
    const hand = HAND_GRID[row]?.[col];
    if (hand) hands.add(hand.name);
  }
  return [...hands];
}

export type Point = { x: number; y: number };

/** Writes a chart the way the files in assets/spots are written, with one hand per line. */
export function chartToJson({ strategy, ...rest }: Spot): string {
  const list = (value: unknown) => JSON.stringify(value).replaceAll(',', ', ');
  const fields = Object.entries(rest).map(
    ([key, value]) => `  "${key}": ${Array.isArray(value) ? list(value) : JSON.stringify(value)},`
  );
  const hands = HAND_GRID.flat().map(({ name }) => `    "${name}": ${list(strategy[name])}`);
  return `{\n${fields.join('\n')}\n  "strategy": {\n${hands.join(',\n')}\n  }\n}\n`;
}
