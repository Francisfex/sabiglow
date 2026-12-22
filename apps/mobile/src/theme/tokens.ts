export const colors = {
  white: '#FFFFFF',
  background: '#FFFFFF',
  blush: '#FFE4EE',
  blushLight: '#FFF0F5',
  pink: '#FF2E7E',
  pinkDeep: '#E01866',
  pinkSoft: '#FF6FA5',
  roseGold: '#E8B4B8',
  champagne: '#D4AF6A',
  champagneLight: '#F5E6C8',
  purpleDeep: '#3B1F4E',
  plum: '#5A2D5A',
  plumDeep: '#1A0F1A',
  charcoal: '#1A1A1E',
  ink: '#22101F',
  greyDark: '#4A3A48',
  grey: '#8A7A87',
  greyLight: '#EDE7EC',
  border: '#F2DDE6',
  success: '#1DB87A',
  warning: '#F5A623',
  error: '#E5484D',
};

export const gradients = {
  pink: ['#FF2E7E', '#FF6FA5'] as const,
  blush: ['#FFF0F5', '#FFFFFF'] as const,
  gold: ['#D4AF6A', '#E8B4B8'] as const,
  hero: ['#FFF0F5', '#FFE4EE', '#FFFFFF'] as const,
  purple: ['#3B1F4E', '#5A2D5A'] as const,
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 10, md: 14, lg: 18, xl: 24, pill: 999 };

export const typography = {
  h1: { fontSize: 28, fontWeight: '800' as const, lineHeight: 34, letterSpacing: -0.3 },
  h2: { fontSize: 22, fontWeight: '800' as const, lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: '700' as const, lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyBold: { fontSize: 15, fontWeight: '700' as const, lineHeight: 22 },
  small: { fontSize: 13, fontWeight: '500' as const, lineHeight: 18 },
  caption: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
  tagline: { fontSize: 13, fontWeight: '600' as const, lineHeight: 18, letterSpacing: 0.4 },
};

export const shadows = {
  card: { shadowColor: '#3B1F4E', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 4 },
  cardStrong: { shadowColor: '#FF2E7E', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 20, elevation: 6 },
  button: { shadowColor: '#FF2E7E', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 4 },
  gold: { shadowColor: '#D4AF6A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 3 },
};

// Backward-compat aliases for existing Module 3 screens (do not remove until screens rewritten)
export const animation = { fast: 200, normal: 300, slow: 500 };
(colors as any).text = colors.ink;
(colors as any).textMuted = colors.greyDark;
(colors as any).surface = colors.white;
(colors as any).surface2 = colors.blushLight;
(colors as any).rose = colors.pink;
(colors as any).roseWarm = colors.pink;
(colors as any).gold = colors.champagne;
(radius as any).full = radius.pill;
(typography as any).brand = 28;
(typography as any).bodySm = 13;
(spacing as any).xxxl = 48;
