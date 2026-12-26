import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius } from '@/constants/theme';
import { HAND_GRID } from '@/poker/hands';
import { percent, readAction, type Spot } from '@/poker/spots';

type HandGridProps = {
  spot: Spot;
  selected: string;
  onSelect: (hand: string) => void;
  /** Index of the one action to highlight, or null to show them all. */
  filter: number | null;
};

export function HandGrid({ spot, selected, onSelect, filter }: HandGridProps) {
  return (
    <View style={styles.grid}>
      {HAND_GRID.map((row) => (
        <View key={row[0].name} style={styles.row}>
          {row.map(({ name }) => (
            <HandCell
              key={name}
              name={name}
              actions={spot.actions}
              frequencies={spot.strategy[name]}
              isSelected={name === selected}
              filter={filter}
              onSelect={onSelect}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

type HandCellProps = {
  name: string;
  actions: string[];
  frequencies: number[];
  isSelected: boolean;
  filter: number | null;
  onSelect: (hand: string) => void;
};

/** `memo` skips cells that didn't change, so painting stays smooth with 169 of them. */
const HandCell = memo(function HandCell({
  name,
  actions,
  frequencies,
  isSelected,
  filter,
  onSelect,
}: HandCellProps) {
  const mix = actions
    .map((code, i) => ({ ...readAction(code), frequency: frequencies[i], index: i }))
    .filter(({ frequency }) => frequency > 0)
    // Raises sit on the left and folds on the right, so every cell reads the same way.
    .reverse();
  const isDimmed = filter !== null && frequencies[filter] === 0;

  return (
    <Pressable
      onPress={() => onSelect(name)}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${name}: ${mix.map((a) => `${a.label} ${percent(a.frequency)}`).join(', ')}`}
      style={({ pressed }) => [styles.cell, pressed && styles.pressed]}>
      <View style={styles.bars}>
        {mix.map(({ kind, frequency, index }) => (
          <View
            key={index}
            style={{
              flex: frequency,
              backgroundColor:
                filter === null || filter === index ? Colors[kind] : Colors.surfaceRaised,
            }}
          />
        ))}
      </View>
      {/* Cells can't grow, so the label ignores the phone's larger-text setting. */}
      <ThemedText
        style={styles.label}
        themeColor={isDimmed ? 'textSecondary' : 'text'}
        numberOfLines={1}
        allowFontScaling={false}>
        {name}
      </ThemedText>
      {isSelected && <View style={styles.selection} />}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  grid: { gap: 1 },
  row: { flexDirection: 'row', gap: 1 },
  cell: {
    flex: 1,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.cell,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.6 },
  bars: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  label: { fontSize: 10, lineHeight: 12, fontWeight: 700 },
  selection: {
    ...StyleSheet.absoluteFill,
    borderWidth: 2,
    borderColor: Colors.accent,
    borderRadius: Radius.cell,
  },
});
