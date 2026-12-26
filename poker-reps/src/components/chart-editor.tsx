import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionStrip } from '@/components/action-strip';
import { NumberField } from '@/components/number-field';
import { PaintGrid } from '@/components/paint-grid';
import { PrimaryButton } from '@/components/primary-button';
import { SecondaryButton } from '@/components/secondary-button';
import { StrategyMix } from '@/components/strategy-mix';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { shareChart } from '@/files/share-chart';
import {
  facedOpen,
  paintHands,
  pureMix,
  setShare,
  withOpenSize,
  withRaiseSize,
} from '@/poker/charts';
import { percent, readAction, type Spot } from '@/poker/spots';
import { useCharts } from '@/state/charts';

/** Paints one chart. Every change is saved right away. */
export function ChartEditor({ chart, isFinished }: { chart: Spot; isFinished: boolean }) {
  const save = useCharts((store) => store.save);
  const setFinished = useCharts((store) => store.setFinished);
  // The brush starts as a pure raise, which is always the last action.
  const [mix, setMix] = useState(() => pureMix(chart, chart.actions.length - 1));
  const [undoSteps, setUndoSteps] = useState<Spot['strategy'][]>([]);
  const [selected, setSelected] = useState('AA');
  const [shareError, setShareError] = useState(false);

  const pureAction = mix.indexOf(1);
  const open = facedOpen(chart);
  const raise = readAction(chart.actions.at(-1)!).size!;

  function paint(hands: string[]) {
    setUndoSteps([...undoSteps, chart.strategy]);
    setSelected(hands.at(-1)!);
    save(paintHands(chart, hands, mix));
  }

  function undo() {
    save({ ...chart, strategy: undoSteps.at(-1)! });
    setUndoSteps(undoSteps.slice(0, -1));
  }

  function share() {
    setShareError(false);
    shareChart(chart).catch(() => setShareError(true));
  }

  return (
    <>
      <ThemedText type="small" themeColor="textSecondary">
        Pick an action, then drag across hands to paint them.
      </ThemedText>
      <ActionStrip
        spot={chart}
        filter={pureAction === -1 ? null : pureAction}
        onFilter={(action) => {
          if (action !== null) setMix(pureMix(chart, action));
        }}
      />
      <View style={styles.fields}>
        {chart.actions.map((code, i) => {
          if (i === 0) return null;
          return (
            <NumberField
              key={i}
              label={readAction(code).kind === 'call' ? 'Call' : 'Raise'}
              unit="%"
              value={Math.round(mix[i] * 10000) / 100}
              min={0}
              max={100}
              onChange={(value) => setMix(setShare(mix, i, Math.round(value * 100) / 10000))}
            />
          );
        })}
        <ThemedText type="small" themeColor="textSecondary">
          Fold {percent(mix[0])}
        </ThemedText>
      </View>

      <PaintGrid spot={chart} mix={mix} selected={selected} onPaint={paint} />

      <View style={styles.panel}>
        <ThemedText type="heading">{selected}</ThemedText>
        <StrategyMix spot={chart} hand={selected} />
      </View>

      <View style={styles.panel}>
        <ThemedText type="smallBold">Bet sizes on the chart you’re copying</ThemedText>
        <View style={styles.fields}>
          {open && (
            <NumberField
              label={`${open.seat} opens`}
              unit="bb"
              value={open.size}
              min={2}
              max={99}
              onChange={(size) => save(withOpenSize(chart, size))}
            />
          )}
          <NumberField
            label="You raise"
            unit="bb"
            value={raise}
            min={2}
            max={99}
            onChange={(size) => save(withRaiseSize(chart, size))}
          />
        </View>
      </View>

      <View style={styles.fields}>
        <SecondaryButton label="Undo" onPress={undo} disabled={undoSteps.length === 0} />
        <SecondaryButton label="Share file" onPress={share} />
      </View>
      {shareError && (
        <ThemedText type="small" themeColor="bad" accessibilityLiveRegion="polite">
          The file couldn’t be shared. Your chart is still saved on this phone.
        </ThemedText>
      )}
      {isFinished ? (
        <SecondaryButton label="Back to draft" onPress={() => setFinished(chart, false)} />
      ) : (
        <PrimaryButton
          label="Use in Study and Trainer"
          onPress={() => setFinished(chart, true)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  fields: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  panel: {
    gap: Spacing.two,
    padding: 12,
    borderRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
});
