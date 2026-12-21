import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { readAction, seatAction, SEATS, type Spot } from '@/poker/spots';

/** The action so far, one tile per seat, left to right in the order players act. */
export function SeatRow({ spot }: { spot: Spot }) {
  return (
    <View style={styles.row}>
      {SEATS.map((seat) => {
        const isHero = seat === spot.hero;
        const code = seatAction(spot, seat);
        const action = code ? readAction(code) : undefined;
        const status = isHero ? 'You' : (action?.label ?? 'Waiting');
        const isRaise = action?.kind === 'raise' || action?.kind === 'allIn';

        return (
          <View
            key={seat}
            accessible
            accessibilityLabel={`${seat}: ${status}`}
            style={[styles.tile, isHero && styles.hero, isRaise && styles.raised]}>
            <ThemedText
              type="smallBold"
              themeColor={isHero ? 'accent' : 'text'}
              maxFontSizeMultiplier={1.2}>
              {seat}
            </ThemedText>
            <ThemedText
              type="caption"
              themeColor={isHero || isRaise ? 'text' : 'textSecondary'}
              numberOfLines={1}
              maxFontSizeMultiplier={1.1}
              style={styles.status}>
              {isRaise && action.size ? `R ${action.size}` : code || isHero ? status : '–'}
            </ThemedText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.one },
  tile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: Radius.control,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: Colors.surface,
  },
  hero: { borderColor: Colors.accent },
  raised: { backgroundColor: Colors.raise },
  status: { fontSize: 11 },
});
