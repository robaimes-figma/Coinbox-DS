import React from 'react';
import { mergeStyles, radiusValue, fontStyle } from '../utils/styles';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

const variantStyles: Record<AlertVariant, React.CSSProperties> = {
  info: { backgroundColor: 'var(--color-bgPrimaryWash)', borderColor: 'var(--color-bgLinePrimarySubtle)', color: 'var(--color-fgPrimary)' },
  success: { backgroundColor: 'var(--color-bgPositiveWash)', borderColor: 'var(--color-fgPositive)', color: 'var(--color-fgPositive)' },
  warning: { backgroundColor: 'var(--color-bgWarningWash)', borderColor: 'var(--color-fgWarning)', color: 'var(--color-fgWarning)' },
  error: { backgroundColor: 'var(--color-bgNegativeWash)', borderColor: 'var(--color-fgNegative)', color: 'var(--color-fgNegative)' },
};

export function Alert({ variant = 'info', title, children }: { variant?: AlertVariant; title?: string; children: React.ReactNode }) {
  return (
    <div
      role="alert"
      style={mergeStyles(
        {
          padding: '12px 16px',
          borderRadius: radiusValue(200),
          border: '1px solid',
          ...fontStyle('body'),
        },
        variantStyles[variant]
      )}
    >
      {title && <strong style={{ display: 'block', marginBottom: 4 }}>{title}</strong>}
      {children}
    </div>
  );
}
