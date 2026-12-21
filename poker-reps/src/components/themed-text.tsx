import { StyleSheet, Text, type TextProps } from 'react-native';

import { Colors, type ThemeColor } from '@/constants/theme';

export type ThemedTextProps = TextProps & {
  type?: 'title' | 'heading' | 'body' | 'small' | 'smallBold' | 'caption';
  themeColor?: ThemeColor;
};

export function ThemedText({
  style,
  type = 'body',
  themeColor = 'text',
  ...rest
}: ThemedTextProps) {
  return <Text style={[{ color: Colors[themeColor] }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 28, lineHeight: 34, fontWeight: 700 },
  heading: { fontSize: 20, lineHeight: 26, fontWeight: 700 },
  body: { fontSize: 16, lineHeight: 24 },
  small: { fontSize: 14, lineHeight: 20, fontVariant: ['tabular-nums'] },
  smallBold: { fontSize: 14, lineHeight: 20, fontWeight: 700, fontVariant: ['tabular-nums'] },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: 500, fontVariant: ['tabular-nums'] },
});
