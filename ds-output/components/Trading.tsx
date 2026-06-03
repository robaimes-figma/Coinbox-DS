import React from 'react';
import { HStack } from '../primitives/Stack';
import { Button } from './Button';
import { Input } from './Input';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <HStack spacing={0} style={{ padding: 4, backgroundColor: 'var(--color-bgSecondary)', borderRadius: radiusValue(200), display: 'inline-flex' }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={mergeStyles(fontStyle('label1'), {
            padding: `${spaceValue(0.75)} ${spaceValue(2)}`,
            border: 'none',
            borderRadius: radiusValue(200),
            cursor: 'pointer',
            backgroundColor: value === opt.value ? 'var(--color-bg)' : 'transparent',
            color: value === opt.value ? 'var(--color-fgPrimary)' : 'var(--color-fgMuted)',
            boxShadow: value === opt.value ? 'var(--shadow-elevation1)' : 'none',
            fontFamily: 'inherit',
          })}
        >
          {opt.label}
        </button>
      ))}
    </HStack>
  );
}

export function TradeForm({
  side,
  onSideChange,
  amount,
  onAmountChange,
  onSubmit,
}: {
  side: 'buy' | 'sell';
  onSideChange: (s: 'buy' | 'sell') => void;
  amount: string;
  onAmountChange: (v: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spaceValue(2) }}>
      <SegmentedControl
        options={[{ value: 'buy' as const, label: 'Buy' }, { value: 'sell' as const, label: 'Sell' }]}
        value={side}
        onChange={onSideChange}
      />
      <Input label="Amount" type="number" value={amount} onChange={(e) => onAmountChange(e.target.value)} placeholder="0.00" fullWidth />
      <Button fullWidth variant={side === 'buy' ? 'positive' : 'destructive'} onClick={onSubmit}>
        {side === 'buy' ? 'Buy' : 'Sell'}
      </Button>
    </div>
  );
}

export function WalletAddress({ address, onCopy }: { address: string; onCopy?: () => void }) {
  const truncated = `${address.slice(0, 6)}...${address.slice(-4)}`;
  return (
    <HStack spacing={1} style={{
      padding: `${spaceValue(0.75)} ${spaceValue(1.5)}`,
      backgroundColor: 'var(--color-bgSecondary)',
      borderRadius: radiusValue(200),
      fontFamily: 'var(--defaultFont-mono)',
      fontSize: 14,
    }}>
      <span style={{ color: 'var(--color-fg)' }}>{truncated}</span>
      {onCopy && (
        <button onClick={onCopy} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--color-fgPrimary)', fontFamily: 'inherit' }} aria-label="Copy address">
          Copy
        </button>
      )}
    </HStack>
  );
}

export function PercentChange({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  const positive = value >= 0;
  const sizes = { sm: 13, md: 14, lg: 16 };
  return (
    <span style={{
      color: positive ? 'var(--color-fgPositive)' : 'var(--color-fgNegative)',
      fontFamily: 'var(--defaultFont-mono)',
      fontSize: sizes[size],
      fontWeight: 600,
    }}>
      {positive ? '+' : ''}{value.toFixed(2)}%
    </span>
  );
}
