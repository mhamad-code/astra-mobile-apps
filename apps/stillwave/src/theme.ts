import { Platform, StyleSheet, useColorScheme } from 'react-native'
import { cubicBezier } from 'react-native-reanimated'

export const ink = '#162F42'
export const white = '#FFFFFF'
export const water = {
  horizon: '#CBDCE8',
  glass: 'rgba(255,255,255,0.32)',
  darkGlass: 'rgba(221,241,255,0.13)',
  edge: 'rgba(255,255,255,0.38)',
  edgeDark: 'rgba(255,255,255,0.23)',
  soft: '#E4EFF7',
  signal: 'rgba(240,249,255,0.55)',
  play: '#F3FAFF',
  clear: 'rgba(12,35,53,0)',
  shade: 'rgba(12,35,53,0.61)',
  deep: 'rgba(12,35,53,0.26)',
  night: 'rgba(12,35,53,0.65)',
  tint: '#C0F2EE',
  transparent: 'transparent',
}
const light = {
  bg: '#EAF2F8',
  text: ink,
  muted: '#475F72',
  field: '#DCE8F1',
  line: '#C5D6E1',
  selected: white,
  accent: '#166B71',
  danger: '#B13342',
}
const dark = {
  bg: '#132938',
  text: '#F3FAFF',
  muted: '#BACFDE',
  field: '#223D50',
  line: '#3B586A',
  selected: '#365267',
  accent: water.tint,
  danger: '#FFACAB',
}
export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light
}

export const space = {
  hair: StyleSheet.hairlineWidth,
  xxs: 2,
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  page: 24,
  roomy: 28,
  large: 32,
  extra: 40,
  section: 48,
}
export const size = {
  hit: Platform.OS === 'android' ? 48 : 44,
  tap: 48,
  thumb: 48,
  artwork: 56,
  play: 84,
  smallPlay: 72,
  signal: 42,
  bar: 2.5,
  mark: 4,
  small: 16,
  label: 19,
  icon: 22,
  action: 25,
  skip: 32,
  primary: 35,
  sheet: 32,
  radius: 14,
  capsule: 100,
  max: 530,
  short: 730,
  tiny: 620,
  narrow: 360,
  labelScale: 1.5,
  titleScale: 1.8,
}
export const type = StyleSheet.create({
  display: { fontFamily: 'Jakarta', fontSize: 40, letterSpacing: -1.5, lineHeight: 52 },
  headline: { fontFamily: 'Jakarta', fontSize: 30, letterSpacing: -1.05, lineHeight: 40 },
  artist: { fontSize: 20, lineHeight: 27, letterSpacing: -0.32, fontWeight: '400' },
  title: { fontSize: 17, lineHeight: 23, letterSpacing: -0.32, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 24, letterSpacing: -0.22 },
  label: { fontSize: 15, lineHeight: 21, fontWeight: '500', letterSpacing: -0.15 },
  caption: { fontSize: 14, lineHeight: 19, letterSpacing: -0.12 },
  time: { fontSize: 13, lineHeight: 18, fontWeight: '500', fontVariant: ['tabular-nums'] },
})
export const motion = {
  press: 120,
  change: 180,
  drift: 16000,
  css: cubicBezier(0.23, 1, 0.32, 1),
}
export const layout = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  apart: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  center: { justifyContent: 'center', alignItems: 'center' },
  hit: { minHeight: size.hit, minWidth: size.hit, alignItems: 'center', justifyContent: 'center' },
  circle: {
    width: size.hit,
    height: size.hit,
    borderRadius: size.capsule,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
