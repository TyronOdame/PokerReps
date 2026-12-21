import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { percent, readAction, type Spot } from '@/poker/spots';

/** How one hand is played: a split bar, with the exact numbers written underneath. */
export function StrategyMix({ spot, hand }: { spot: Spot; hand: string }) {
  const mix = spot.actions
    .map((code, i) => ({ ...readAction(code), frequency: spot.strategy[hand][i] }))
    .reverse();

  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        {mix.map(({ kind, label, frequency }) => (
          <View key={label} style={{ flex: frequency, backgroundColor: Colors[kind] }} />
        ))}
      </View>
      <View style={styles.legend}>
        {mix.map(({ kind, label, frequency }) => (
          <View key={label} style={styles.item}>
            <View style={[styles.swatch, { backgroundColor: Colors[kind] }]} />
            <ThemedText type="small" themeColor={frequency > 0 ? 'text' : 'textSecondary'}>
              {label} {percent(frequency)}
            </ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.two },
  bar: { flexDirection: 'row', height: 10, borderRadius: 5, overflow: 'hidden' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: Spacing.three },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 10, height: 10, borderRadius: Radius.cell },
});
