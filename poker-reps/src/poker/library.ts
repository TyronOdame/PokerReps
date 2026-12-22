import { checkSpot } from './check-spot';
import { SEATS, SPOT_TYPES, spotType, type Spot } from './spots';

/** Every JSON file in assets/spots. New files are picked up without changing any code. */
const files = require.context('../../assets/spots', false, /\.json$/);

function loadSpot(path: string): Spot {
  const spot: Spot = files(path);
  const problems = checkSpot(spot);
  if (path !== `./${spot.id}.json`) problems.unshift(`id "${spot.id}" doesn't match the file name`);
  if (problems.length > 0) {
    throw new Error(`Bad spot file ${path}:\n${problems.join('\n')}`);
  }
  return spot;
}

/** All spots, grouped by type and then in the order seats act. */
export const SPOTS: Spot[] = files
  .keys()
  .map(loadSpot)
  .sort(
    (a, b) =>
      SPOT_TYPES.indexOf(spotType(a)) - SPOT_TYPES.indexOf(spotType(b)) ||
      SEATS.indexOf(a.hero) - SEATS.indexOf(b.hero) ||
      a.id.localeCompare(b.id)
  );
