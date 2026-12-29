/**
 * FleetPulse Theme Configuration
 * Professional color palette, typography, spacing, border radii, and shadows.
 */

export const colors = {
  primary: '#0F4C81',      // Deep Fleet Blue
  secondary: '#00A8E8',    // Electric Cyan
  background: '#F4F7FA',   // Cool Light Gray
  card: '#FFFFFF',         // Pure White
  text: '#1E293B',         // Slate Dark
  textMuted: '#64748B',    // Slate Muted
  border: '#E2E8F0',       // Subtle Divider
  success: '#10B981',      // Emerald Green
  warning: '#F59E0B',      // Amber
  danger: '#EF4444',       // Coral Red
};

export const fonts = {
  family: {
    sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    boxShadow: '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    boxShadow: '0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.05)',
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
    boxShadow: '0 10px 15px -3px rgba(15, 23, 42, 0.1), 0 4px 6px -4px rgba(15, 23, 42, 0.05)',
  },
};

const theme = {
  colors,
  fonts,
  spacing,
  borderRadius,
  shadows,
};

export default theme;
