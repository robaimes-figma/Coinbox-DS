import type { CSSProperties } from 'react';
import type { ColorPalette, FontScale, SpaceKey } from '../tokens/types';

export type ColorToken = keyof ColorPalette | 'currentColor';
export type SpaceToken = SpaceKey | number;

export function spaceValue(token: SpaceToken): string {
  if (typeof token === 'number') return `${token}px`;
  return `var(--space-${String(token).replace('.', '_')})`;
}

export function radiusValue(token: string | number): string {
  return typeof token === 'number' ? `${token}px` : `var(--borderRadius-${token})`;
}

export function colorValue(token: ColorToken): string {
  if (token === 'currentColor') return 'currentColor';
  return `var(--color-${token})`;
}

export function fontStyle(scale: FontScale): CSSProperties {
  return {
    fontFamily: `var(--fontFamily-${scale})`,
    fontSize: `var(--fontSize-${scale})`,
    fontWeight: `var(--fontWeight-${scale})`,
    lineHeight: `var(--lineHeight-${scale})`,
    textTransform: `var(--textTransform-${scale})` as CSSProperties['textTransform'],
  };
}

export function focusRing(color = 'var(--color-bgPrimary)'): CSSProperties {
  return {
    outline: 'none',
    boxShadow: `0 0 0 2px var(--color-bg), 0 0 0 4px ${color}`,
  };
}

export function mergeStyles(...styles: (CSSProperties | undefined)[]): CSSProperties {
  return Object.assign({}, ...styles.filter(Boolean));
}
