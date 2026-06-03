import React from 'react';
import { Card, CardHeader } from './Card';
import { VStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Button } from './Button';
import { Badge } from './Badge';
import { spaceValue } from '../utils/styles';

export function PricingCard({
  plan,
  price,
  period = '/mo',
  features,
  highlighted,
  ctaLabel = 'Get started',
  onCta,
}: {
  plan: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel?: string;
  onCta?: () => void;
}) {
  return (
    <Card padding="lg" elevated={highlighted} style={highlighted ? { borderColor: 'var(--color-bgPrimary)', borderWidth: 2 } : undefined}>
      <VStack spacing={2}>
        <CardHeader title={plan} action={highlighted ? <Badge variant="primary">Popular</Badge> : undefined} />
        <div>
          <Text font="display3" mono>{price}</Text>
          <Text font="label2" color="fgMuted">{period}</Text>
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--color-fgMuted)', fontSize: 14 }}>
          {features.map((f) => <li key={f} style={{ marginBottom: 8 }}>{f}</li>)}
        </ul>
        <Button fullWidth variant={highlighted ? 'primary' : 'secondary'} onClick={onCta}>{ctaLabel}</Button>
      </VStack>
    </Card>
  );
}

export function ChartCard({ title, subtitle, height = 160 }: { title: string; subtitle?: string; height?: number }) {
  return (
    <Card padding="md" elevated>
      <CardHeader title={title} subtitle={subtitle} />
      <div style={{
        height,
        marginTop: spaceValue(1),
        background: 'linear-gradient(180deg, var(--color-chartFill, rgba(0,82,255,0.12)) 0%, transparent 100%)',
        borderBottom: '2px solid var(--color-chartLine, var(--color-bgPrimary))',
        borderRadius: '0 0 8px 8px',
      }} aria-hidden />
    </Card>
  );
}

export function MetricTile({ label, value, change, icon }: { label: string; value: string; change?: number; icon?: string }) {
  return (
    <Card padding="md">
      <VStack spacing={0.5}>
        <Text font="caption" color="fgMuted">{icon && `${icon} `}{label}</Text>
        <Text font="title3" mono>{value}</Text>
        {change !== undefined && (
          <Text font="label2" color={change >= 0 ? 'fgPositive' : 'fgNegative'}>
            {change >= 0 ? '+' : ''}{change.toFixed(2)}%
          </Text>
        )}
      </VStack>
    </Card>
  );
}

export function MediaCard({ title, description, imageUrl, actionLabel, onAction }: {
  title: string;
  description: string;
  imageUrl?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Card padding="sm" elevated interactive={!!onAction} onClick={onAction}>
      <div style={{
        height: 160,
        borderRadius: 8,
        marginBottom: spaceValue(1.5),
        backgroundColor: 'var(--color-bgPrimaryWash)',
        backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      <Text font="headline">{title}</Text>
      <Text font="body" color="fgMuted" style={{ marginTop: 4 }}>{description}</Text>
      {actionLabel && <Button variant="ghost" size="sm" style={{ marginTop: 12 }} onClick={onAction}>{actionLabel}</Button>}
    </Card>
  );
}

export function ActionCard({ title, description, primaryAction, secondaryAction }: {
  title: string;
  description: string;
  primaryAction: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}) {
  return (
    <Card padding="lg">
      <VStack spacing={1.5}>
        <Text font="title3">{title}</Text>
        <Text font="body" color="fgMuted">{description}</Text>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button>
          {secondaryAction && <Button variant="secondary" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
        </div>
      </VStack>
    </Card>
  );
}
