import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';

/** On web the tab bar floats over the top of the page, so content starts below it. */
const WebTabBarHeight = Platform.select({ web: 72 }) ?? 0;

type ScreenProps = {
  title: string;
  subtitle?: string;
  /** Shows a badge so made-up numbers are never mistaken for real strategy. */
  sample?: boolean;
  children: ReactNode;
};

/** Shared frame for every tab: background, title, scrolling, and room for the notch and tab bar. */
export function Screen({ title, subtitle, sample, children }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentInsetAdjustmentBehavior="never"
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + WebTabBarHeight + Spacing.two,
          paddingBottom: insets.bottom + BottomTabInset + Spacing.three,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titles}>
            <ThemedText type="title" accessibilityRole="header">
              {title}
            </ThemedText>
            {subtitle && (
              <ThemedText type="small" themeColor="textSecondary">
                {subtitle}
              </ThemedText>
            )}
          </View>
          {sample && (
            <View style={styles.badge}>
              <ThemedText type="caption" themeColor="accent">
                Sample data
              </ThemedText>
            </View>
          )}
        </View>
        {children}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: Colors.background },
  container: { flexGrow: 1 },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 12,
    gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  titles: { flex: 1 },
  badge: {
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: Spacing.three,
    paddingHorizontal: 10,
    paddingVertical: Spacing.one,
  },
});
