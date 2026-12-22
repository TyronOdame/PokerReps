import { HAND_GRID } from './hands';
import { SEATS, type Spot } from './spots';

const ACTION_CODE = /^(F|C|A|R\d+(\.\d+)?)$/;
const HANDS = HAND_GRID.flat().map(({ name }) => name);

/** Lists everything wrong with a spot file, so a typo never turns into a bad habit. */
export function checkSpot(spot: Spot): string[] {
  const problems: string[] = [];
  const isSeat = (seat: string) => (SEATS as readonly string[]).includes(seat);

  if (!spot.source) problems.push('source is missing');
  if (!isSeat(spot.hero)) problems.push(`unknown hero seat "${spot.hero}"`);
  for (const code of spot.actions) {
    if (!ACTION_CODE.test(code)) problems.push(`unknown action "${code}"`);
  }
  for (const step of spot.history) {
    const [seat, code] = step.split(':');
    if (!isSeat(seat) || !ACTION_CODE.test(code)) problems.push(`unknown history step "${step}"`);
  }

  for (const hand of HANDS) {
    const frequencies = spot.strategy[hand];
    if (!frequencies) {
      problems.push(`${hand} is missing`);
    } else if (frequencies.length !== spot.actions.length) {
      problems.push(`${hand} has ${frequencies.length} numbers for ${spot.actions.length} actions`);
    } else if (!frequencies.every((frequency) => frequency >= 0 && frequency <= 1)) {
      problems.push(`${hand} has a number outside 0 to 1`);
    } else {
      const total = frequencies.reduce((sum, frequency) => sum + frequency, 0);
      // Decimals like 0.1 + 0.2 don't add up exactly, so allow a tiny difference.
      if (Math.abs(total - 1) > 0.001) problems.push(`${hand} adds up to ${total}, not 1`);
    }
  }
  for (const hand of Object.keys(spot.strategy)) {
    if (!HANDS.includes(hand)) problems.push(`unknown hand "${hand}"`);
  }
  return problems;
}
