import React from 'react';
import { HStack, VStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { PercentChange } from './Trading';
import { fontStyle, spaceValue } from '../utils/styles';

export function OrderBookRow({
  price,
  amount,
  total,
  side,
}: {
  price: number;
  amount: number;
  total: number;
  side: 'bid' | 'ask';
}) {
  const depth = Math.min(100, (amount / total) * 100);
  return (
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: `${spaceValue(0.5)} ${spaceValue(1)}`, fontFamily: 'var(--defaultFont-mono)', fontSize: 13 }}>
      <div style={{
        position: 'absolute', top: 0, bottom: 0, right: 0, width: `${depth}%`,
        backgroundColor: side === 'bid' ? 'var(--color-bgPositiveWash)' : 'var(--color-bgNegativeWash)',
        opacity: 0.5,
      }} />
      <span style={{ color: side === 'bid' ? 'var(--color-fgPositive)' : 'var(--color-fgNegative)', position: 'relative' }}>{price.toFixed(2)}</span>
      <span style={{ textAlign: 'right', color: 'var(--color-fg)', position: 'relative' }}>{amount.toFixed(4)}</span>
      <span style={{ textAlign: 'right', color: 'var(--color-fgMuted)', position: 'relative' }}>{total.toFixed(2)}</span>
    </div>
  );
}

export function MarketTicker({ items }: { items: { symbol: string; price: number; change: number }[] }) {
  return (
    <div style={{ overflow: 'hidden', borderBottom: '1px solid var(--color-bgLine)', backgroundColor: 'var(--color-bgSecondary)' }}>
      <HStack spacing={3} style={{ padding: `${spaceValue(0.75)} ${spaceValue(2)}`, animation: 'coinbox-ticker 30s linear infinite', width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <HStack key={`${item.symbol}-${i}`} spacing={1}>
            <Text font="label1">{item.symbol}</Text>
            <Text font="label2" mono>${item.price.toLocaleString()}</Text>
            <PercentChange value={item.change} size="sm" />
          </HStack>
        ))}
      </HStack>
    </div>
  );
}

export function CryptoIcon({ symbol, size = 32 }: { symbol: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      backgroundColor: 'var(--color-bgPrimaryWash)',
      color: 'var(--color-fgPrimary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 700,
    }}>
      {symbol.slice(0, 2)}
    </div>
  );
}

export function BalanceRow({ label, value, subValue }: { label: string; value: string; subValue?: string }) {
  return (
    <HStack spacing={0} justify="space-between" style={{ padding: `${spaceValue(1)} 0`, borderBottom: '1px solid var(--color-bgLine)' }}>
      <Text font="label1" color="fgMuted">{label}</Text>
      <VStack spacing={0.25} align="flex-end">
        <Text font="label1" mono>{value}</Text>
        {subValue && <Text font="caption" color="fgMuted" mono>{subValue}</Text>}
      </VStack>
    </HStack>
  );
}

export function TransactionRow({
  type,
  asset,
  amount,
  value,
  date,
  status,
}: {
  type: 'buy' | 'sell' | 'send' | 'receive';
  asset: string;
  amount: string;
  value: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}) {
  const statusColors = { completed: 'fgPositive', pending: 'fgWarning', failed: 'fgNegative' } as const;
  return (
    <HStack spacing={1.5} justify="space-between" style={{ padding: `${spaceValue(1.5)} 0`, borderBottom: '1px solid var(--color-bgLine)' }}>
      <HStack spacing={1.5}>
        <CryptoIcon symbol={asset} size={40} />
        <VStack spacing={0.25}>
          <Text font="label1">{type.charAt(0).toUpperCase() + type.slice(1)} {asset}</Text>
          <Text font="caption" color="fgMuted">{date}</Text>
        </VStack>
      </HStack>
      <VStack spacing={0.25} align="flex-end">
        <Text font="label1" mono>{amount}</Text>
        <Text font="caption" color="fgMuted" mono>{value}</Text>
        <Text font="caption" color={statusColors[status]}>{status}</Text>
      </VStack>
    </HStack>
  );
}
