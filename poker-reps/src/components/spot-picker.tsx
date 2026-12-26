import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Colors, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { spotKey } from '@/poker/charts';
import { describeSpot, SPOT_TYPES, spotName, spotType, type Spot } from '@/poker/spots';

type SpotPickerProps = {
  spots: Spot[];
  spot: Spot;
  onPick: (spot: Spot) => void;
  /** Optional second line for each spot in the list, e.g. "Draft". */
  note?: (spot: Spot) => string;
};

/** Shows the current spot. Tap it to open a sheet listing all of them. */
export function SpotPicker({ spots, spot, onPick, note }: SpotPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const close = () => setIsOpen(false);

  return (
    <>
      <Pressable
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Spot: ${spotName(spot)}. ${describeSpot(spot)} Change spot`}
        style={({ pressed }) => [styles.current, pressed && styles.pressed]}>
        <View style={styles.currentText}>
          <ThemedText type="smallBold">{spotName(spot)}</ThemedText>
          <ThemedText type="caption" themeColor="textSecondary">
            {describeSpot(spot)}
          </ThemedText>
        </View>
        <ThemedText type="smallBold">Change</ThemedText>
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={close}>
        <Pressable
          style={styles.backdrop}
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Close spot list"
        />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + Spacing.three }]}>
          <View style={styles.sheetHeader}>
            <ThemedText type="heading" accessibilityRole="header">
              Choose a spot
            </ThemedText>
            <Pressable onPress={close} accessibilityRole="button" style={styles.close}>
              <ThemedText type="smallBold">Close</ThemedText>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.groups}>
            {SPOT_TYPES.map((type) => {
              const options = spots.filter((option) => spotType(option) === type);
              if (options.length === 0) return null;
              return (
                <View key={type} style={styles.group}>
                  <ThemedText type="small" themeColor="textSecondary">
                    {type}
                  </ThemedText>
                  <View style={styles.options}>
                    {options.map((option) => {
                      const isSelected = spotKey(option) === spotKey(spot);
                      return (
                        <Pressable
                          key={spotKey(option)}
                          onPress={() => {
                            onPick(option);
                            close();
                          }}
                          accessibilityRole="button"
                          accessibilityState={{ selected: isSelected }}
                          style={({ pressed }) => [
                            styles.option,
                            isSelected && styles.selected,
                            pressed && styles.pressed,
                          ]}>
                          <ThemedText type="smallBold">{spotName(option)}</ThemedText>
                          {note && (
                            <ThemedText type="caption" themeColor="textSecondary">
                              {note(option)}
                            </ThemedText>
                          )}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  current: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: Spacing.two,
    borderRadius: Radius.control,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceRaised,
  },
  currentText: { flex: 1 },
  pressed: { opacity: 0.7 },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: Colors.background, opacity: 0.7 },
  sheet: {
    marginTop: 'auto',
    maxHeight: '80%',
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    borderTopLeftRadius: Radius.panel,
    borderTopRightRadius: Radius.panel,
    backgroundColor: Colors.surface,
  },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  close: { minHeight: 44, minWidth: 44, alignItems: 'flex-end', justifyContent: 'center' },
  groups: { gap: Spacing.three, paddingVertical: Spacing.two },
  group: { gap: Spacing.two },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  option: {
    minHeight: 44,
    paddingHorizontal: Spacing.three,
    paddingVertical: 6,
    justifyContent: 'center',
    borderRadius: Radius.control,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: Colors.surfaceRaised,
  },
  selected: { borderColor: Colors.text },
});
