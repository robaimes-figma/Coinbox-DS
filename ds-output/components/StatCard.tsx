import React from 'react';
import { Card } from './Card';
import { VStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';

export function StatCard({ label, value, trend, trendLabel }: {
  label: string;
  value: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
}) {
  const trendColor = trend === 'up' ? 'fgPositive' : trend === 'down' ? 'fgNegative' : 'fgMuted';
  return (
    <Card padding="md">
      <VStack spacing={0.5}>
        <Text font="caption" color="fgMuted">{label}</Text>
        <Text font="title3" mono>{value}</Text>
        {trendLabel && <Text font="label2" color={trendColor}>{trendLabel}</Text>}
      </VStack>
    </Card>
  );
}
