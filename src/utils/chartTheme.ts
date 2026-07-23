/**
 * Shared Recharts tooltip content styles.
 * Import and pass directly to <Tooltip contentStyle={...} />
 * to keep all chart styling consistent and in one place.
 */
import type { CSSProperties } from 'react';

/** Light tooltip — used on white/pastel backgrounds (OverviewTab) */
export const TOOLTIP_STYLE_LIGHT: CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '18px',
  borderColor: '#E2E8F0',
  boxShadow: '0 25px 50px -10px rgba(0,0,0,0.12)',
  fontSize: '13px',
  padding: '16px 20px',
};

/** Dark tooltip — used on dark-background charts (PrometheusTab) */
export const TOOLTIP_STYLE_DARK: CSSProperties = {
  backgroundColor: 'rgba(15, 23, 42, 0.95)',
  color: '#F8FAFC',
  borderRadius: '16px',
  borderColor: '#334155',
  fontSize: '12px',
  padding: '12px 16px',
};
