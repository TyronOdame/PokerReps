import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { StrategyMix } from '@/components/strategy-mix';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { gradeByFrequency, type Grade } from '@/poker/grading';
import { readAction, type Spot } from '@/poker/spots';

const CHECK = { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' } as const;
const CAUTION = { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' } as const;
const CROSS = { ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' } as const;

/** Every grade has its own word and an icon, so color is never the only signal. */
const GRADE_STYLES: Record<Grade, { color: ThemeColor; icon: SymbolViewProps['name'] }> = {
  Best: { color: 'good', icon: CHECK },
  Correct: { color: 'good', icon: CHECK },
  Inaccuracy: { color: 'warn', icon: CAUTION },
  Wrong: { color: 'bad', icon: CROSS },
  Blunder: { color: 'bad', icon: CROSS },
};

type FeedbackCardProps = { spot: Spot; hand: string; chosen: number };

export function FeedbackCard({ spot, hand, chosen }: FeedbackCardProps) {
  const grade = gradeByFrequency(spot.strategy[hand], chosen);
  const { color, icon } = GRADE_STYLES[grade];

  return (
    <Animated.View entering={FadeIn.duration(180)} style={styles.card} accessibilityLiveRegion="polite">
      <View style={styles.header}>
        <SymbolView name={icon} size={24} tintColor={Colors[color]} />
        <ThemedText type="heading" themeColor={color}>
          {grade}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.choice}>
          {hand}: you chose {readAction(spot.actions[chosen]).label}
        </ThemedText>
      </View>
      <StrategyMix spot={spot} hand={hand} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 12,
    borderRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
  header: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: Spacing.two },
  choice: { marginLeft: 'auto' },
});
