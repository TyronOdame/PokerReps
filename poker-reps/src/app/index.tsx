import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionStrip } from '@/components/action-strip';
import { HandGrid } from '@/components/hand-grid';
import { Screen } from '@/components/screen';
import { SeatRow } from '@/components/seat-row';
import { StrategyMix } from '@/components/strategy-mix';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius } from '@/constants/theme';
import { COMBOS, HAND_GRID } from '@/poker/hands';
import { SAMPLE_SPOT as spot } from '@/poker/sample-spot';

export default function StudyScreen() {
  const [selected, setSelected] = useState('AQs');
  const [filter, setFilter] = useState<number | null>(null);
  const { kind } = HAND_GRID.flat().find(({ name }) => name === selected)!;

  return (
    <Screen title="Study" subtitle={`Cash, 6-max, ${spot.stackBB}bb`} sample>
      <SeatRow spot={spot} />
      <HandGrid spot={spot} selected={selected} onSelect={setSelected} filter={filter} />
      <ActionStrip spot={spot} filter={filter} onFilter={setFilter} />
      <View style={styles.detail}>
        <View style={styles.detailHeader}>
          <ThemedText type="heading">{selected}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {COMBOS[kind]} combos
          </ThemedText>
        </View>
        <StrategyMix spot={spot} hand={selected} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  detail: {
    gap: 8,
    padding: 12,
    borderRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
});
