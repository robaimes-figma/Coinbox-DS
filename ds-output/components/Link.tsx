import React from 'react';
import { fontStyle, mergeStyles } from '../utils/styles';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'muted' | 'inverse';
  size?: 'sm' | 'md';
}

const variantColors = {
  primary: 'var(--color-fgPrimary)',
  muted: 'var(--color-fgMuted)',
  inverse: 'var(--color-fgInverse)',
};

export function Link({ variant = 'primary', size = 'md', children, style, ...rest }: LinkProps) {
  return (
    <a
      style={mergeStyles(
        {
          color: variantColors[variant],
          textDecoration: 'none',
          cursor: 'pointer',
          ...(size === 'sm' ? fontStyle('label2') : fontStyle('body')),
        },
        style
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
