import React from 'react';
import { HStack, VStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { PriceDisplay } from './PriceDisplay';
import { spaceValue } from '../utils/styles';

export interface AssetRowProps {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  type?: 'crypto' | 'stock';
  iconUrl?: string;
  onClick?: () => void;
}

export function AssetRow({ symbol, name, price, changePercent, type = 'crypto', iconUrl, onClick }: AssetRowProps) {
  return (
    <HStack
      spacing={1.5}
      justify="space-between"
      style={{
        padding: `${spaceValue(1.5)} ${spaceValue(2)}`,
        cursor: onClick ? 'pointer' : undefined,
        borderRadius: 8,
        transition: 'background 150ms',
      }}
      onClick={onClick}
    >
      <HStack spacing={1.5}>
        <Avatar src={iconUrl} initials={symbol.slice(0, 2)} size="l" />
        <VStack spacing={0.25}>
          <HStack spacing={1}>
            <Text font="label1">{symbol}</Text>
            <Badge variant={type === 'crypto' ? 'crypto' : 'stocks'} size="sm">{type}</Badge>
          </HStack>
          <Text font="label2" color="fgMuted">{name}</Text>
        </VStack>
      </HStack>
      <PriceDisplay value={price} changePercent={changePercent} size="sm" />
    </HStack>
  );
}
