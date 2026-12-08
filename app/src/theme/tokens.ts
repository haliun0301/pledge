// Single source of truth for design tokens. Colors and fonts are PLACEHOLDERS
// until the mood board and materials steps are done.

export const colors = {
  bg: '#F6F6F4',
  surface: 'rgba(255,255,255,0.82)',
  surfaceRaised: '#FFFFFF',
  border: '#E4E4E2',
  text: '#191A20',
  textMuted: '#929296',
  accent: '#191C28',
  accentText: '#FFFFFF',
  success: '#79A98A',
  warning: '#D99A57',
  danger: '#FF3B30',
};

// Spacing in multiples of 4.
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { card: 24, inner: 16, pill: 999 };

export const minTapTarget = 44;

export const type = {
  title: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  heading: { fontSize: 20, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, fontWeight: '400' as const, color: colors.text },
  caption: { fontSize: 13, fontWeight: '400' as const, color: colors.textMuted },
  // Tabular digits so amounts and counters don't jitter.
  amount: {
    fontSize: 40,
    fontWeight: '700' as const,
    color: colors.text,
    fontVariant: ['tabular-nums' as const],
  },
};

export const shadow = {
  soft: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
};
