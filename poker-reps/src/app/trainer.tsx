import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { FeedbackCard } from '@/components/feedback-card';
import { PokerTable } from '@/components/poker-table';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { handName } from '@/poker/hands';
import { SAMPLE_HANDS, SAMPLE_SPOT as spot } from '@/poker/sample-spot';
import { readAction } from '@/poker/spots';

export default function TrainerScreen() {
  const [handIndex, setHandIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const cards = SAMPLE_HANDS[handIndex];

  function nextHand() {
    setChosen(null);
    setHandIndex((handIndex + 1) % SAMPLE_HANDS.length);
  }

  return (
    <Screen
      title="Trainer"
      subtitle={`Hand ${handIndex + 1} of ${SAMPLE_HANDS.length}, ${spot.stackBB}bb`}
      sample>
      <PokerTable spot={spot} cards={cards} />
      <View style={styles.decision}>
        {chosen === null ? (
          <>
            <ThemedText style={styles.prompt}>HJ raises to 2.5. What do you do?</ThemedText>
            <View style={styles.actions}>
              {spot.actions.map((code, i) => {
                const { kind, label } = readAction(code);
                return (
                  <Pressable
                    key={code}
                    onPress={() => setChosen(i)}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.action,
                      { backgroundColor: Colors[kind] },
                      pressed && styles.pressed,
                    ]}>
                    <ThemedText style={styles.actionLabel}>{label}</ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : (
          <>
            <FeedbackCard spot={spot} hand={handName(...cards)} chosen={chosen} />
            <PrimaryButton label="Next hand" onPress={nextHand} />
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Sits at the bottom of the screen, within thumb reach. The fixed minimum height
  // stops the table from moving when the feedback replaces the buttons.
  decision: { marginTop: 'auto', minHeight: 176, justifyContent: 'flex-end', gap: 12 },
  prompt: { textAlign: 'center' },
  actions: { flexDirection: 'row', gap: Spacing.two },
  action: {
    flex: 1,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.control,
  },
  actionLabel: { fontWeight: 700 },
  pressed: { opacity: 0.7 },
});
