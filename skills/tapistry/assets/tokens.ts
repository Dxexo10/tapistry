// Tokens de referencia (preset tinta-minimal). Sustituye por los del proyecto.
export const tokens = {
  color: {
    background: '#F7F7F5',
    surface: '#FFFFFF',
    ink: '#111111',
    inkSecondary: '#6B6B6B',
    inkTertiary: '#A3A3A3',
    border: '#E4E4E1',
    fieldBorder: '#767676',
    accent: '#1D4ED8',
    accentInk: '#FFFFFF',
    danger: '#B42318',
    success: '#1F7A3E',
    warning: '#9A6700',
    focus: '#1D4ED8',
  },
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 12: 48 },
  radius: { sm: 8, md: 12, full: 999 },
  touch: { minIos: 44, minAndroid: 48, gap: 8 },
  type: {
    display: 34,
    title: 28,
    title2: 22,
    headline: 17,
    body: 16,
    bodySm: 14,
    label: 13,
    caption: 12,
  },
  motion: {
    pressIn: { duration: 90 },
    pressOut: { damping: 18, stiffness: 320, mass: 0.7 },
    state: { duration: 150 },
    screen: { duration: 280 },
    sheet: { damping: 20, stiffness: 260, mass: 0.8 },
    reducedMotion: { duration: 120 },
  },
} as const;

export type Tokens = typeof tokens;
