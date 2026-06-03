import React from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { mergeStyles, focusRing, radiusValue } from '../utils/styles';
import type { ButtonVariant } from './Button';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: ButtonVariant | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  label: string;
}

const sizes = { sm: 32, md: 40, lg: 48 };

const variantStyles: Record<string, React.CSSProperties> = {
  primary: { backgroundColor: 'var(--color-bgPrimary)', color: 'var(--color-fgInverse)' },
  secondary: { backgroundColor: 'var(--color-bgSecondary)', color: 'var(--color-fg)', border: '1px solid var(--color-bgLine)' },
  ghost: { backgroundColor: 'transparent', color: 'var(--color-fgPrimary)' },
  destructive: { backgroundColor: 'var(--color-bgNegative)', color: 'var(--color-fgInverse)' },
  positive: { backgroundColor: 'var(--color-bgPositive)', color: 'var(--color-fgInverse)' },
};

export function IconButton({ icon, variant = 'ghost', size = 'md', label, disabled, style, ...rest }: IconButtonProps) {
  const dim = sizes[size];
  return (
    <button
      aria-label={label}
      disabled={disabled}
      style={mergeStyles(
        {
          width: dim,
          height: dim,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radiusValue(1000),
          border: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          fontFamily: 'inherit',
        },
        variantStyles[variant],
        style
      )}
      onFocus={(e) => Object.assign(e.currentTarget.style, focusRing())}
      onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
      {...rest}
    >
      {icon}
    </button>
  );
}
