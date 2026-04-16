/** Brand primary palette — Relay Blue. Primary CTA color, selected
 *  lanes, and active workflow affordances. */
export const brandPrimary = {
  50: '#EFF6FF',
  100: '#DBEAFE',
  200: '#BFDBFE',
  300: '#93C5FD',
  400: '#60A5FA',
  500: '#3B82F6',
  600: '#2563EB',
  700: '#1D4ED8',
  800: '#1E40AF',
  900: '#1E3A8A',
} as const;

/** Brand secondary palette — Signal Cyan. Motion, handoffs, in-flight
 *  work, live route indicators. */
export const brandSecondary = {
  50: '#ECFEFF',
  100: '#CFFAFE',
  200: '#A5F3FC',
  300: '#67E8F9',
  400: '#22D3EE',
  500: '#06B6D4',
  600: '#0891B2',
  700: '#0E7490',
  800: '#155E75',
  900: '#164E63',
} as const;

/** Support accent — Emerald. Success, completed jobs, on-track SLA. */
export const accentMint = {
  50: '#ECFDF5',
  100: '#D1FAE5',
  200: '#A7F3D0',
  300: '#6EE7B7',
  400: '#34D399',
  500: '#10B981',
  600: '#059669',
  700: '#047857',
} as const;

/** Teal alias — maps to signal cyan for API parity. */
export const accentTeal = {
  50: '#ECFEFF',
  100: '#CFFAFE',
  200: '#A5F3FC',
  300: '#67E8F9',
  400: '#22D3EE',
  500: '#06B6D4',
  600: '#0891B2',
  700: '#0E7490',
} as const;

/** Attention accent — Amber. SLA risk, pending approval, warnings. */
export const accentAmber = {
  50: '#FFFBEB',
  100: '#FEF3C7',
  200: '#FDE68A',
  300: '#FCD34D',
  400: '#FBBF24',
  500: '#F59E0B',
  600: '#D97706',
  700: '#B45309',
} as const;

/** Neutral palette — Mist / Cloud / Steel / Graphite. Cool slate ramp
 *  for enterprise SaaS. */
export const neutral = {
  0: '#FFFFFF',
  25: '#F8FAFC',
  50: '#F1F5F9',
  100: '#E2E8F0',
  200: '#CBD5E1',
  300: '#94A3B8',
  400: '#64748B',
  500: '#475569',
  600: '#334155',
  700: '#1E293B',
  800: '#0F172A',
  900: '#020617',
} as const;

/** Semantic colors — crisp, scan-friendly against mist neutrals. */
export const semantic = {
  success: { 50: '#ECFDF5', 500: '#10B981', 700: '#047857' },
  warning: { 50: '#FFFBEB', 500: '#F59E0B', 700: '#B45309' },
  error: { 50: '#FEF2F2', 500: '#EF4444', 700: '#B91C1C' },
  info: { 50: '#EFF6FF', 500: '#3B82F6', 700: '#1D4ED8' },
} as const;

/** Text aliases */
export const text = {
  primary: '#0F172A',
  secondary: '#334155',
  muted: '#64748B',
  inverse: '#F8FAFC',
  brand: '#2563EB',
} as const;

/** Surface aliases */
export const surface = {
  canvas: '#F8FAFC',
  default: '#FFFFFF',
  subtle: '#F1F5F9',
  raised: '#FFFFFF',
  spotlight: '#ECFEFF',
} as const;

/** Border aliases */
export const border = {
  default: '#E2E8F0',
  strong: '#CBD5E1',
  inverse: '#0F172A',
} as const;

/** Data visualization — operational palette led by relay blue. */
export const dataVis = {
  1: '#2563EB',
  2: '#06B6D4',
  3: '#10B981',
  4: '#F59E0B',
  5: '#64748B',
  gridline: '#E2E8F0',
  axis: '#64748B',
} as const;

/** Relay progress + SLA tokens */
export const progress = {
  track: '#E2E8F0',
  fillDefault: '#2563EB',
  fillSuccess: '#10B981',
  fillReward: '#06B6D4',
  gradient: 'linear-gradient(90deg, #2563EB 0%, #06B6D4 100%)',
} as const;

/** SLA status aliases — use with SLARiskBadge and row accents. */
export const sla = {
  onTrack: '#10B981',
  atRisk: '#F59E0B',
  breached: '#EF4444',
  inFlight: '#06B6D4',
} as const;
