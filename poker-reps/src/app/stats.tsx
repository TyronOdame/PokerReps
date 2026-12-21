import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { SEATS } from '@/poker/spots';

// Results aren't saved until Phase 5, so this shows how the screen looks before any training.
const SUMMARY = [
  { label: 'Hands', value: '0' },
  { label: 'Accuracy', value: '–' },
  { label: 'Day streak', value: '0' },
];

export default function StatsScreen() {
  return (
    <Screen title="Stats" subtitle="Saved results arrive in Phase 5">
      <View style={styles.summary}>
        {SUMMARY.map(({ label, value }) => (
          <View key={label} style={styles.summaryItem}>
            <ThemedText type="title" style={styles.value}>
              {value}
            </ThemedText>
            <ThemedText type="caption" themeColor="textSecondary">
              {label}
            </ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.panel}>
        <ThemedText type="heading">Accuracy by position</ThemedText>
        {SEATS.map((seat) => (
          <View key={seat} style={styles.position}>
            <ThemedText type="smallBold" style={styles.seat}>
              {seat}
            </ThemedText>
            <View style={styles.track} />
            <ThemedText type="small" themeColor="textSecondary">
              No hands
            </ThemedText>
          </View>
        ))}
      </View>

      <PrimaryButton label="Open trainer" onPress={() => router.navigate('/trainer')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    paddingVertical: Spacing.three,
    borderRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  value: { fontVariant: ['tabular-nums'] },
  panel: {
    gap: 12,
    padding: Spacing.three,
    borderRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
  position: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  seat: { width: 36 },
  track: { flex: 1, height: 8, borderRadius: 4, backgroundColor: Colors.surfaceRaised },
});
