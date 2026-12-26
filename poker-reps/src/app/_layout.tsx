import { DarkTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import AppTabs from '@/components/app-tabs';
import { Colors } from '@/constants/theme';

const theme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: Colors.background, primary: Colors.accent },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <GestureHandlerRootView style={styles.root}>
        <StatusBar style="light" />
        <AppTabs />
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
