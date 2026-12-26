import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Colors.surface}
      indicatorColor={Colors.surfaceRaised}
      tintColor={Colors.accent}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Study</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="square.grid.3x3.fill" md="grid_on" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="trainer">
        <NativeTabs.Trigger.Label>Trainer</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="suit.spade.fill" md="playing_cards" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="editor">
        <NativeTabs.Trigger.Label>Editor</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="paintbrush.fill" md="brush" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar.fill" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
