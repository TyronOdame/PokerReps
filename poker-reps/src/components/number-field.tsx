import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing } from '@/constants/theme';

type NumberFieldProps = {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

/** A small number box. Anything outside min to max is ignored, and the old value comes back. */
export function NumberField({ label, unit, value, min, max, onChange }: NumberFieldProps) {
  // Holds unfinished typing such as "2." while the box is in use, and null the rest of the time.
  const [draft, setDraft] = useState<string | null>(null);

  function handleChange(text: string) {
    setDraft(text);
    // Some phones show a comma instead of a dot on the number pad.
    const next = Number(text.replace(',', '.'));
    if (text.trim() !== '' && next >= min && next <= max) onChange(next);
  }

  return (
    <View style={styles.field}>
      <ThemedText type="small" themeColor="textSecondary" style={styles.label}>
        {label}
      </ThemedText>
      <TextInput
        value={draft ?? String(value)}
        onChangeText={handleChange}
        onBlur={() => setDraft(null)}
        keyboardType="decimal-pad"
        selectTextOnFocus
        maxLength={5}
        maxFontSizeMultiplier={1.2}
        accessibilityLabel={`${label}, ${unit}`}
        style={styles.input}
      />
      <ThemedText type="small" themeColor="textSecondary">
        {unit}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { flexShrink: 1 },
  input: {
    flexGrow: 1,
    minWidth: 52,
    minHeight: 44,
    paddingHorizontal: Spacing.two,
    borderRadius: Radius.control,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceRaised,
    color: Colors.text,
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
});
