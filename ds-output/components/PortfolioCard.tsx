import React from 'react';
import { Card, CardHeader } from './Card';
import { VStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { PriceDisplay } from './PriceDisplay';
import { Badge } from './Badge';
import { spaceValue } from '../utils/styles';

export interface PortfolioCardProps {
  title: string;
  totalValue: number;
  changePercent: number;
  productType?: 'crypto' | 'stocks';
  holdings?: number;
}

export function PortfolioCard({ title, totalValue, changePercent, productType = 'crypto', holdings }: PortfolioCardProps) {
  const isPositive = changePercent >= 0;
  return (
    <Card padding="lg" elevated>
      <CardHeader
        title={title}
        subtitle={holdings !== undefined ? `${holdings} assets` : undefined}
        action={<Badge variant={productType === 'crypto' ? 'crypto' : 'stocks'}>{productType}</Badge>}
      />
      <VStack spacing={1}>
        <PriceDisplay value={totalValue} changePercent={changePercent} size="lg" />
        <Text font="caption" color={isPositive ? 'fgPositive' : 'fgNegative'}>
          {isPositive ? '▲' : '▼'} {Math.abs(changePercent).toFixed(2)}% today
        </Text>
        <div
          style={{
            height: 48,
            marginTop: spaceValue(1),
            background: `linear-gradient(90deg, var(--color-chartFill) 0%, transparent 100%)`,
            borderBottom: `2px solid var(--color-chartLine)`,
            borderRadius: '0 0 8px 8px',
          }}
          aria-hidden
        />
      </VStack>
    </Card>
  );
}
