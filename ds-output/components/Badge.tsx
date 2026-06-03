import React from 'react';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export type BadgeVariant = 'default' | 'primary' | 'positive' | 'negative' | 'warning' | 'crypto' | 'stocks';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: { backgroundColor: 'var(--color-bgSecondary)', color: 'var(--color-fg)' },
  primary: { backgroundColor: 'var(--color-bgPrimaryWash)', color: 'var(--color-fgPrimary)' },
  positive: { backgroundColor: 'var(--color-bgPositiveWash)', color: 'var(--color-fgPositive)' },
  negative: { backgroundColor: 'var(--color-bgNegativeWash)', color: 'var(--color-fgNegative)' },
  warning: { backgroundColor: 'var(--color-bgWarningWash)', color: 'var(--color-fgWarning)' },
  crypto: { backgroundColor: 'var(--color-accentSubtleBlue)', color: 'var(--color-accentBoldBlue)' },
  stocks: { backgroundColor: 'var(--color-accentSubtleGreen)', color: 'var(--color-accentBoldGreen)' },
};

export function Badge({ variant = 'default', size = 'md', children, dot }: BadgeProps) {
  return (
    <span
      style={mergeStyles(
        {
          display: 'inline-flex',
          alignItems: 'center',
          gap: spaceValue(0.5),
          padding: size === 'sm' ? `${spaceValue(0.25)} ${spaceValue(0.75)}` : `${spaceValue(0.5)} ${spaceValue(1)}`,
          borderRadius: radiusValue(1000),
          ...(size === 'sm' ? fontStyle('caption') : fontStyle('label2')),
        },
        variantStyles[variant]
      )}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'currentColor' }} />}
      {children}
    </span>
  );
}
