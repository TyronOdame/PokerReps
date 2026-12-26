import { chartToJson } from '@/poker/charts';
import type { Spot } from '@/poker/spots';

/** Browsers have no share sheet for files, so the chart is downloaded instead. */
export async function shareChart(chart: Spot) {
  const url = URL.createObjectURL(new Blob([chartToJson(chart)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${chart.id}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
