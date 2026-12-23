import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { PlayingCard } from '@/components/playing-card';
import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import type { Card } from '@/poker/hands';
import { readAction, seatAction, SEATS, type Seat, type Spot } from '@/poker/spots';

/** Where each seat sits, going clockwise from hero at the bottom, as % of the table area. */
const SEAT_POSITIONS = [
  { left: '50%', top: '90%' },
  { left: '13%', top: '69%' },
  { left: '13%', top: '29%' },
  { left: '50%', top: '10%' },
  { left: '87%', top: '29%' },
  { left: '87%', top: '69%' },
] as const;

/** Room the title, action buttons and tab bar need, so the table never pushes them off screen. */
const SPACE_AROUND_TABLE = 415;

const BLINDS: Partial<Record<Seat, number>> = { SB: 0.5, BB: 1 };

/** How many big blinds a seat has put in so far. */
function chipsIn(spot: Spot, seat: Seat): number {
  const code = seatAction(spot, seat);
  return (code && readAction(code).size) || BLINDS[seat] || 0;
}

export function PokerTable({ spot, cards }: { spot: Spot; cards: [Card, Card] }) {
  const { height: screenHeight } = useWindowDimensions();
  const height = Math.min(410, Math.max(290, screenHeight - SPACE_AROUND_TABLE));
  const heroIndex = SEATS.indexOf(spot.hero);
  const pot = SEATS.reduce((total, seat) => total + chipsIn(spot, seat), 0);

  return (
    <View style={[styles.area, { height }]}>
      <View style={styles.felt} />
      <View style={styles.center}>
        <ThemedText type="small">Pot {pot} bb</ThemedText>
        <View style={styles.cards}>
          <PlayingCard card={cards[0]} />
          <PlayingCard card={cards[1]} />
        </View>
      </View>
      {SEAT_POSITIONS.map((position, i) => {
        const seat = SEATS[(heroIndex + i) % SEATS.length];
        return (
          <View key={seat} style={[styles.seatAnchor, position]}>
            <TableSeat spot={spot} seat={seat} />
          </View>
        );
      })}
    </View>
  );
}

function TableSeat({ spot, seat }: { spot: Spot; seat: Seat }) {
  const code = seatAction(spot, seat);
  const action = code ? readAction(code) : undefined;
  const isHero = seat === spot.hero;
  const hasFolded = action?.kind === 'fold';
  const blind = BLINDS[seat];
  const status = action?.label ?? (blind ? `Blind ${blind}` : '–');

  return (
    <View
      style={[
        styles.seat,
        isHero && styles.heroSeat,
        action?.kind === 'raise' && styles.raiseSeat,
        hasFolded && styles.foldedSeat,
      ]}>
      <ThemedText
        type="smallBold"
        themeColor={isHero ? 'accent' : hasFolded ? 'textSecondary' : 'text'}
        maxFontSizeMultiplier={1.2}>
        {isHero ? `${seat} (you)` : seat}
      </ThemedText>
      <ThemedText
        type="caption"
        themeColor={hasFolded ? 'textSecondary' : 'text'}
        maxFontSizeMultiplier={1.2}>
        {spot.stackBB - chipsIn(spot, seat)} bb
      </ThemedText>
      <ThemedText
        type="caption"
        themeColor={action?.kind === 'raise' ? 'text' : 'textSecondary'}
        maxFontSizeMultiplier={1.2}>
        {status}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  area: { width: '100%', maxWidth: 420, alignSelf: 'center' },
  felt: {
    position: 'absolute',
    top: '10%',
    bottom: '10%',
    left: '10%',
    right: '10%',
    borderRadius: 999,
    borderWidth: 6,
    borderColor: Colors.feltEdge,
    backgroundColor: Colors.felt,
  },
  center: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  cards: { flexDirection: 'row', gap: 6 },
  // Shifts the seat back by half its own size, so it's centered on its position.
  // Don't give this a fixed height: iPhone and Android would squash the text inside to fit.
  seatAnchor: {
    position: 'absolute',
    transform: [{ translateX: '-50%' }, { translateY: '-50%' }],
  },
  seat: {
    width: 84,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: Radius.control,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceRaised,
  },
  heroSeat: { borderColor: Colors.accent },
  raiseSeat: { backgroundColor: Colors.raise, borderColor: Colors.raise },
  foldedSeat: { backgroundColor: Colors.background },
});
