import { Platform } from 'react-native';

/**
 * PokerReps is dark only, so the chart colors are tuned once. See docs/DESIGN.md.
 * Red, green and blue always mean a poker action. Gold is for "you" and for main buttons.
 */
export const Colors = {
  background: '#0B1210',
  surface: '#141E1A',
  surfaceRaised: '#1F2C27',
  border: '#33443D',
  felt: '#123D2E',
  feltEdge: '#1E5A45',

  text: '#F2F5F3',
  textSecondary: '#A3B3AB',

  accent: '#EDB74D',
  onAccent: '#1A1304',

  fold: '#2B4054',
  call: '#27794A',
  raise: '#C23F38',
  allIn: '#7D1D2C',

  good: '#6FD39A',
  warn: '#EDB74D',
  bad: '#FF8A80',

  card: '#FAFAF7',
  spade: '#15191C',
  heart: '#C62828',
  diamond: '#1D5FBF',
  club: '#1B7A3D',
} as const;

export type ThemeColor = keyof typeof Colors;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = { cell: 3, control: 10, panel: 14 } as const;

/** The iOS tab bar floats over content. Android already keeps content above its tab bar. */
export const BottomTabInset = Platform.select({ ios: 50 }) ?? 0;
export const MaxContentWidth = 560;
