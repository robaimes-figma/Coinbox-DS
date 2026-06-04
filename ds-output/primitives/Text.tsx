import React from 'react';
import type { ElementType, ReactNode } from 'react';
import type { FontScale } from '../tokens/types';
import { colorValue, fontStyle, mergeStyles, type ColorToken } from '../utils/styles';

export interface TextProps {
  as?: ElementType;
  font?: FontScale;
  color?: ColorToken;
  align?: 'left' | 'center' | 'right';
  truncate?: boolean;
  mono?: boolean;
  id?: string;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const defaultElement: Record<FontScale, ElementType> = {
  display1: 'h1', display2: 'h1', display3: 'h2',
  title1: 'h2', title2: 'h2', title3: 'h3', title4: 'h4',
  headline: 'p', body: 'p', label1: 'span', label2: 'span',
  caption: 'span', legal: 'span',
};

export function Text({
  as,
  font = 'body',
  color = 'fg',
  align,
  truncate,
  mono,
  id,
  children,
  className,
  style,
}: TextProps) {
  const Component = as ?? defaultElement[font];
  return (
    <Component
      id={id}
      className={className}
      style={mergeStyles(
        fontStyle(font),
        {
          color: colorValue(color),
          textAlign: align,
          fontFamily: mono ? 'var(--defaultFont-mono)' : undefined,
          overflow: truncate ? 'hidden' : undefined,
          textOverflow: truncate ? 'ellipsis' : undefined,
          whiteSpace: truncate ? 'nowrap' : undefined,
          margin: 0,
        },
        style
      )}
    >
      {children}
    </Component>
  );
}

export function Display1(props: Omit<TextProps, 'font'>) { return <Text font="display1" {...props} />; }
export function Display2(props: Omit<TextProps, 'font'>) { return <Text font="display2" {...props} />; }
export function Display3(props: Omit<TextProps, 'font'>) { return <Text font="display3" {...props} />; }
export function Title1(props: Omit<TextProps, 'font'>) { return <Text font="title1" {...props} />; }
export function Title2(props: Omit<TextProps, 'font'>) { return <Text font="title2" {...props} />; }
export function Title3(props: Omit<TextProps, 'font'>) { return <Text font="title3" {...props} />; }
export function Headline(props: Omit<TextProps, 'font'>) { return <Text font="headline" {...props} />; }
export function Body(props: Omit<TextProps, 'font'>) { return <Text font="body" {...props} />; }
export function Label(props: Omit<TextProps, 'font'>) { return <Text font="label1" {...props} />; }
export function Caption(props: Omit<TextProps, 'font'>) { return <Text font="caption" color="fgMuted" {...props} />; }
