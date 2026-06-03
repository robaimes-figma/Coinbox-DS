import React from 'react';
import { HStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Button } from './Button';
import { mergeStyles, radiusValue, spaceValue } from '../utils/styles';

export type BannerVariant = 'info' | 'warning' | 'success' | 'promo';

const styles: Record<BannerVariant, React.CSSProperties> = {
  info: { backgroundColor: 'var(--color-bgPrimaryWash)', color: 'var(--color-fgPrimary)' },
  warning: { backgroundColor: 'var(--color-bgWarningWash)', color: 'var(--color-fgWarning)' },
  success: { backgroundColor: 'var(--color-bgPositiveWash)', color: 'var(--color-fgPositive)' },
  promo: { backgroundColor: 'var(--color-accentSubtleBlue)', color: 'var(--color-accentBoldBlue)' },
};

export function Banner({
  variant = 'info',
  message,
  actionLabel,
  onAction,
  onDismiss,
}: {
  variant?: BannerVariant;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="status"
      style={mergeStyles(
        { padding: `${spaceValue(1)} ${spaceValue(2)}`, borderRadius: radiusValue(200) },
        styles[variant]
      )}
    >
      <HStack spacing={2} justify="space-between">
        <Text font="body" style={{ color: 'inherit' }}>{message}</Text>
        <HStack spacing={1}>
          {actionLabel && onAction && (
            <Button size="sm" variant="ghost" onClick={onAction}>{actionLabel}</Button>
          )}
          {onDismiss && (
            <button onClick={onDismiss} aria-label="Dismiss" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 18 }}>×</button>
          )}
        </HStack>
      </HStack>
    </div>
  );
}
