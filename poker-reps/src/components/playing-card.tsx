import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import type { Card, Suit } from '@/poker/hands';

// \uFE0E asks the phone for the plain text symbol instead of an emoji.
const SUIT_SYMBOLS: Record<Suit, string> = {
  spade: '♠\uFE0E',
  heart: '♥\uFE0E',
  diamond: '♦\uFE0E',
  club: '♣\uFE0E',
};

/** Uses a four-color deck, so suited and offsuit hands are easy to tell apart. */
export function PlayingCard({ card }: { card: Card }) {
  return (
    <View accessible accessibilityLabel={`${card.rank} of ${card.suit}s`} style={styles.card}>
      <ThemedText style={styles.rank} themeColor={card.suit} allowFontScaling={false}>
        {card.rank === 'T' ? '10' : card.rank}
      </ThemedText>
      <ThemedText style={styles.suit} themeColor={card.suit} allowFontScaling={false}>
        {SUIT_SYMBOLS[card.suit]}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 84,
    borderRadius: 8,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rank: { fontSize: 32, lineHeight: 36, fontWeight: 700 },
  suit: { fontSize: 28, lineHeight: 32 },
});
