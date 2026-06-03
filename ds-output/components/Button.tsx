import React from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { mergeStyles, focusRing, spaceValue, radiusValue, fontStyle } from '../utils/styles';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'positive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: `${spaceValue(0.5)} ${spaceValue(1.5)}`, ...fontStyle('label2'), borderRadius: radiusValue(200) },
  md: { padding: `${spaceValue(1)} ${spaceValue(2)}`, ...fontStyle('label1'), borderRadius: radiusValue(300) },
  lg: { padding: `${spaceValue(1.5)} ${spaceValue(3)}`, ...fontStyle('headline'), borderRadius: radiusValue(300) },
};

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: { backgroundColor: 'var(--color-bgPrimary)', color: 'var(--color-fgInverse)', border: 'none' },
  secondary: { backgroundColor: 'var(--color-bgSecondary)', color: 'var(--color-fg)', border: '1px solid var(--color-bgLine)' },
  ghost: { backgroundColor: 'transparent', color: 'var(--color-fgPrimary)', border: 'none' },
  destructive: { backgroundColor: 'var(--color-bgNegative)', color: 'var(--color-fgInverse)', border: 'none' },
  positive: { backgroundColor: 'var(--color-bgPositive)', color: 'var(--color-fgInverse)', border: 'none' },
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  leftIcon,
  rightIcon,
  children,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      disabled={isDisabled}
      style={mergeStyles(
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: spaceValue(1),
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          opacity: isDisabled ? 0.5 : 1,
          width: fullWidth ? '100%' : undefined,
          transition: 'opacity 150ms, transform 100ms',
          fontFamily: 'inherit',
        },
        sizeStyles[size],
        variantStyles[variant],
        style
      )}
      onFocus={(e) => Object.assign(e.currentTarget.style, focusRing())}
      onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
      {...rest}
    >
      {loading ? <span aria-hidden>⋯</span> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
