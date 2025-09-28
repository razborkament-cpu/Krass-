export const colors = {
  black: '#000000',
  white: '#FFFFFF',
  gray900: '#171717',
  gray800: '#292929',
  gray700: '#3B3B3B',
  gray500: '#8F8F8F',
  gray300: '#D9D9D9',
  accentRed: '#FC4737',
};

export const radii = {
  xl: 16,
  lg: 12,
  md: 8,
  sm: 6,
  xs: 4,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const typography = {
  title: { fontSize: 24, fontWeight: '800' as const },
  h1: { fontSize: 20, fontWeight: '700' as const },
  body: { fontSize: 16, fontWeight: '500' as const },
  caption: { fontSize: 12, color: colors.gray500 },
};
