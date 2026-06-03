import React from 'react';
import { VStack } from '../primitives/Stack';
import { Title1, Body } from '../primitives/Text';
import { Button } from './Button';
import { HStack } from '../primitives/Stack';
import { spaceValue } from '../utils/styles';

export interface HeroProps {
  title: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function Hero({ title, subtitle, primaryCta = 'Get started', secondaryCta, onPrimaryClick, onSecondaryClick }: HeroProps) {
  return (
    <section
      style={{
        padding: `${spaceValue(8)} ${spaceValue(3)}`,
        background: 'linear-gradient(180deg, var(--color-bgPrimaryWash) 0%, var(--color-bg) 60%)',
        textAlign: 'center',
      }}
    >
      <VStack spacing={2} align="center" style={{ maxWidth: 720, margin: '0 auto' }}>
        <Title1>{title}</Title1>
        {subtitle && <Body color="fgMuted" style={{ maxWidth: 560 }}>{subtitle}</Body>}
        <HStack spacing={1.5} justify="center">
          <Button size="lg" onClick={onPrimaryClick}>{primaryCta}</Button>
          {secondaryCta && <Button size="lg" variant="secondary" onClick={onSecondaryClick}>{secondaryCta}</Button>}
        </HStack>
      </VStack>
    </section>
  );
}
