import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { overallFrequencies, percent, readAction, type Spot } from '@/poker/spots';

type ActionStripProps = {
  spot: Spot;
  filter: number | null;
  onFilter: (action: number | null) => void;
};

/** One button per action with its overall frequency. Tap to highlight it on the grid. */
export function ActionStrip({ spot, filter, onFilter }: ActionStripProps) {
  const totals = overallFrequencies(spot);

  return (
    <View style={styles.row}>
      {spot.actions.map((code, i) => {
        const { kind, label } = readAction(code);
        const isActive = filter === i;
        return (
          <Pressable
            key={code}
            onPress={() => onFilter(isActive ? null : i)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${label}, ${percent(totals[i])} of hands`}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: Colors[kind] },
              isActive && styles.active,
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold">{label}</ThemedText>
            <ThemedText type="small">{percent(totals[i])}</ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.two },
  button: {
    flex: 1,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.control,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  active: { borderColor: Colors.text },
  pressed: { opacity: 0.7 },
});
