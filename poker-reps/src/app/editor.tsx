import { useState } from 'react';

import { ChartEditor } from '@/components/chart-editor';
import { Screen } from '@/components/screen';
import { SpotPicker } from '@/components/spot-picker';
import { BLANK_CHARTS, spotKey } from '@/poker/charts';
import { SHIPPED_SPOTS } from '@/poker/library';
import type { Spot } from '@/poker/spots';
import { useCharts } from '@/state/charts';

/** Real charts that already ship with the app, by situation. Made-up ones don't count. */
const SHIPPED = new Map(
  SHIPPED_SPOTS.filter((spot) => !spot.sample).map((spot) => [spotKey(spot), spot])
);

export default function EditorScreen() {
  const saved = useCharts((store) => store.saved);
  const [key, setKey] = useState(() => spotKey(BLANK_CHARTS[0]));

  // Your own version first, then a shipped chart, then a blank one.
  const charts = BLANK_CHARTS.map((blank) => {
    const chartKey = spotKey(blank);
    return saved[chartKey]?.spot ?? SHIPPED.get(chartKey) ?? blank;
  });
  const chart = charts.find((option) => spotKey(option) === key)!;

  const isFinished = (spot: Spot) =>
    saved[spotKey(spot)]?.isFinished ?? SHIPPED.has(spotKey(spot));
  const status = (spot: Spot) =>
    isFinished(spot) ? 'In use' : saved[spotKey(spot)] ? 'Draft' : 'Empty';
  const finishedCount = charts.filter(isFinished).length;

  return (
    <Screen title="Editor" subtitle={`${finishedCount} of ${charts.length} charts in use`}>
      <SpotPicker
        spots={charts}
        spot={chart}
        onPick={(next) => setKey(spotKey(next))}
        note={status}
      />
      {/* A new key starts the editor fresh, so undo never crosses from one chart to another. */}
      <ChartEditor key={key} chart={chart} isFinished={isFinished(chart)} />
    </Screen>
  );
}
