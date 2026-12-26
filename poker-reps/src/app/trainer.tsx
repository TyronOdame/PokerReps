import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { FeedbackCard } from '@/components/feedback-card';
import { PokerTable } from '@/components/poker-table';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { dealHand, pickRandom } from '@/poker/dealing';
import { handName } from '@/poker/hands';
import { describeSpot, readAction, spotName, type Spot } from '@/poker/spots';
import { useSpots } from '@/state/charts';

/** Once there's at least one real chart, made-up ones are left out so you never train on them. */
function deal(spots: Spot[]) {
  const real = spots.filter((spot) => !spot.sample);
  return { spot: pickRandom(real.length > 0 ? real : spots), cards: dealHand() };
}

export default function TrainerScreen() {
  const spots = useSpots();
  const [{ spot, cards }, setHand] = useState(() => deal(spots));
  const [handNumber, setHandNumber] = useState(1);
  const [chosen, setChosen] = useState<number | null>(null);

  function nextHand() {
    setChosen(null);
    setHand(deal(spots));
    setHandNumber(handNumber + 1);
  }

  return (
    <Screen
      title="Trainer"
      subtitle={`Hand ${handNumber}, ${spotName(spot)}, ${spot.stackBB}bb`}
      sample={spot.sample}>
      <PokerTable spot={spot} cards={cards} />
      <View style={styles.decision}>
        {chosen === null ? (
          <>
            <ThemedText style={styles.prompt}>{describeSpot(spot)} What do you do?</ThemedText>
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
