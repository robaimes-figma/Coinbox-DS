import React from 'react';
import { Text } from '../primitives/Text';
import { fontStyle } from '../utils/styles';

export interface PriceDisplayProps {
  value: number;
  currency?: string;
  change?: number;
  changePercent?: number;
  size?: 'sm' | 'md' | 'lg';
  mono?: boolean;
}

export function PriceDisplay({ value, currency = 'USD', change, changePercent, size = 'md', mono = true }: PriceDisplayProps) {
  const isPositive = (change ?? 0) >= 0;
  const sizeMap = { sm: 'label1' as const, md: 'headline' as const, lg: 'title3' as const };
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 2 }).format(value);

  return (
    <div>
      <Text font={sizeMap[size]} mono={mono}>{formatted}</Text>
      {(change !== undefined || changePercent !== undefined) && (
        <span
          style={{
            ...fontStyle('label2'),
            color: isPositive ? 'var(--color-fgPositive)' : 'var(--color-fgNegative)',
            marginLeft: 8,
          }}
        >
          {change !== undefined && `${isPositive ? '+' : ''}${change.toFixed(2)} `}
          {changePercent !== undefined && `(${isPositive ? '+' : ''}${changePercent.toFixed(2)}%)`}
        </span>
      )}
    </div>
  );
}
