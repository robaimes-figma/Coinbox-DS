import React from 'react';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export type ChipVariant = 'default' | 'selected' | 'crypto' | 'stocks' | 'filter';

export function Chip({
  label,
  variant = 'default',
  onRemove,
  onClick,
  selected,
}: {
  label: string;
  variant?: ChipVariant;
  onRemove?: () => void;
  onClick?: () => void;
  selected?: boolean;
}) {
  const isSelected = selected || variant === 'selected';
  const styles: Record<ChipVariant, React.CSSProperties> = {
    default: { backgroundColor: 'var(--color-bgSecondary)', color: 'var(--color-fg)' },
    selected: { backgroundColor: 'var(--color-bgPrimaryWash)', color: 'var(--color-fgPrimary)', border: '1px solid var(--color-bgLinePrimary)' },
    crypto: { backgroundColor: 'var(--color-accentSubtleBlue)', color: 'var(--color-accentBoldBlue)' },
    stocks: { backgroundColor: 'var(--color-accentSubtleGreen)', color: 'var(--color-accentBoldGreen)' },
    filter: { backgroundColor: isSelected ? 'var(--color-bgPrimary)' : 'var(--color-bgSecondary)', color: isSelected ? 'var(--color-fgInverse)' : 'var(--color-fg)' },
  };

  return (
    <span
      role={onClick ? 'button' : undefined}
      onClick={onClick}
      style={mergeStyles(
        {
          display: 'inline-flex',
          alignItems: 'center',
          gap: spaceValue(0.5),
          padding: `${spaceValue(0.5)} ${spaceValue(1)}`,
          borderRadius: radiusValue(1000),
          cursor: onClick ? 'pointer' : 'default',
          ...fontStyle('label2'),
        },
        styles[variant === 'filter' && isSelected ? 'filter' : variant]
      )}
    >
      {label}
      {onRemove && (
        <button onClick={(e) => { e.stopPropagation(); onRemove(); }} aria-label={`Remove ${label}`} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'inherit', fontSize: 14 }}>×</button>
      )}
    </span>
  );
}

export function Tag(props: Omit<React.ComponentProps<typeof Chip>, 'variant'> & { variant?: 'default' | 'crypto' | 'stocks' }) {
  return <Chip {...props} variant={props.variant ?? 'default'} />;
}

export function FilterChip({ label, selected, onClick }: { label: string; selected?: boolean; onClick?: () => void }) {
  return <Chip label={label} variant="filter" selected={selected} onClick={onClick} />;
}
