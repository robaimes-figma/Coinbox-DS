import React from 'react';
import type { ReactNode } from 'react';
import { Box } from '../primitives/Box';
import { VStack } from '../primitives/Stack';
import { mergeStyles, radiusValue, spaceValue } from '../utils/styles';

export interface CardProps {
  children?: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  elevated?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const paddingMap = { sm: 1.5, md: 2, lg: 3 } as const;

export function Card({ children, padding = 'md', elevated, interactive, onClick, className, style }: CardProps) {
  return (
    <Box
      padding={paddingMap[padding]}
      background="bgElevation1"
      borderRadius={300}
      border="1px solid var(--color-bgLine)"
      shadow={elevated ? 'elevation1' : undefined}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      className={className}
      style={mergeStyles(
        {
          cursor: interactive ? 'pointer' : undefined,
          transition: 'box-shadow 150ms, border-color 150ms',
        },
        style
      )}
    >
      {children}
    </Box>
  );
}

export function CardHeader({ title, subtitle, action }: { title: ReactNode; subtitle?: ReactNode; action?: ReactNode }) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="flex-start" margin={0} style={{ marginBottom: spaceValue(1.5) }}>
      <VStack spacing={0.25}>
        {typeof title === 'string' ? <strong style={{ color: 'var(--color-fg)' }}>{title}</strong> : title}
        {subtitle && <span style={{ color: 'var(--color-fgMuted)', fontSize: 'var(--fontSize-label2)' }}>{subtitle}</span>}
      </VStack>
      {action}
    </Box>
  );
}
