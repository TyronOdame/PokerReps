import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';

import { chartToJson } from '@/poker/charts';
import type { Spot } from '@/poker/spots';

/** Opens the phone's share sheet with the chart as a file, e.g. to AirDrop it to a Mac. */
export async function shareChart(chart: Spot) {
  const file = new File(Paths.cache, `${chart.id}.json`);
  file.create({ overwrite: true });
  await file.write(chartToJson(chart));
  await shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json' });
}
