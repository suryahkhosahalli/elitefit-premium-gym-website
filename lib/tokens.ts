/**
 * Design Tokens for ELITEFIT
 *
 * Premium luxury fitness brand design system.
 * These tokens configure Tailwind CSS and provide type-safe constants.
 *
 * Font: Space Grotesk (display) + Inter (body)
 */

// Color Tokens - Premium Refined Palette
export const colors = {
  bg: {
    primary: '#050505',
    secondary: '#0A0A0A',
    tertiary: '#111111',
    glass: 'rgba(255, 255, 255, 0.03)',
    glassHover: 'rgba(255, 255, 255, 0.06)',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
    muted: '#71717A',
    accent: '#C6FF3D',
  },
  border: {
    default: '#27272A',
    subtle: '#1E1E20',
    accent: '#C6FF3D',
  },
  accent: {
    primary: '#C6FF3D',
    secondary: '#A8E628',
    glow: 'rgba(198, 255, 61, 0.4)',
  },
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
} as const;

// Typography Tokens
export const fonts = {
  display: 'var(--font-display)',
  body: 'var(--font-body)',
} as const;

export const textSize = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '96px',
  '6xl': '128px',
} as const;

export const lineHeight = {
  tight: '1.1',
  snug: '1.2',
  normal: '1.5',
  relaxed: '1.6',
  loose: '1.8',
} as const;

// Spacing Tokens - Premium 8pt grid with expanded scale
export const spacing = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '24px',
  6: '32px',
  8: '48px',
  10: '64px',
  12: '96px',
  16: '128px',
  20: '160px',
  24: '192px',
} as const;

// Radius Tokens - Refined for premium feel
export const radius = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  full: '9999px',
} as const;

// Shadow / Elevation Tokens - Premium layered shadows
export const elevation = {
  0: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
  base: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
  md: '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.4)',
  lg: '0 20px 25px -5px rgba(0, 0, 0, 0.6), 0 10px 10px -5px rgba(0, 0, 0, 0.5)',
  xl: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
  glow: '0 0 40px rgba(198, 255, 61, 0.3)',
  glowHover: '0 0 60px rgba(198, 255, 61, 0.5)',
  glass: '0 8px 32px rgba(0, 0, 0, 0.3)',
} as const;

// Container Widths
export const container = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1440px',
} as const;

// Breakpoints
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Border Tokens
export const border = {
  hairline: '1px solid var(--color-border, #2A2A2A)',
  accent: '1px solid var(--color-accent, #C6FF3D)',
} as const;

// Icon Sizes
export const icon = {
  sm: '16px',
  md: '20px',
  lg: '24px',
  xl: '32px',
} as const;

// Animation Duration Tokens - Premium timing
export const duration = {
  instant: '100ms',
  fast: '200ms',
  base: '300ms',
  slow: '500ms',
  slower: '700ms',
  reveal: '800ms',
} as const;

// Animation Easing Tokens - Premium curves
export const easing = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  outExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  outBack: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const;

// Type exports for TypeScript
export type Color = keyof typeof colors;
export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;
export type Duration = keyof typeof duration;
