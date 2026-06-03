import React from 'react';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { Box, type BoxProps } from './Box';
import { spaceValue, type SpaceToken } from '../utils/styles';

export interface StackProps extends Omit<BoxProps, 'flexDirection'> {
  direction?: 'row' | 'column';
  spacing?: SpaceToken;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: CSSProperties['flexWrap'];
  fullWidth?: boolean;
}

export function Stack({
  direction = 'column',
  spacing = 2,
  align,
  justify,
  wrap,
  fullWidth,
  children,
  style,
  ...rest
}: StackProps) {
  const items = React.Children.toArray(children);
  return (
    <Box
      display="flex"
      flexDirection={direction}
      alignItems={align}
      justifyContent={justify}
      flexWrap={wrap}
      width={fullWidth ? '100%' : undefined}
      style={style}
      {...rest}
    >
      {items.map((child, i) => (
        <React.Fragment key={i}>
          {i > 0 && direction === 'column' && <span style={{ height: spaceValue(spacing), flexShrink: 0 }} aria-hidden />}
          {i > 0 && direction === 'row' && <span style={{ width: spaceValue(spacing), flexShrink: 0 }} aria-hidden />}
          {child}
        </React.Fragment>
      ))}
    </Box>
  );
}

export function VStack(props: Omit<StackProps, 'direction'>) {
  return <Stack direction="column" {...props} />;
}

export function HStack(props: Omit<StackProps, 'direction'>) {
  return <Stack direction="row" align="center" {...props} />;
}

export function Flex(props: StackProps) {
  return <Stack gap={props.spacing ?? 0} {...props} />;
}

export function Spacer() {
  return <Box flex="1" aria-hidden />;
}

export function Divider({ color = 'bgLine' as const }: { color?: BoxProps['borderColor'] }) {
  return <Box height="1px" background={color} width="100%" role="separator" />;
}

export function Grid({
  columns,
  gap = 2,
  children,
  style,
  ...rest
}: {
  columns: number | string;
  gap?: SpaceToken;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <Box
      display="grid"
      style={{
        gridTemplateColumns: typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns,
        gap: spaceValue(gap),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
