import React from 'react';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { colorValue, mergeStyles, radiusValue, spaceValue, type ColorToken, type SpaceToken } from '../utils/styles';

export interface BoxProps {
  as?: ElementType;
  children?: ReactNode;
  padding?: SpaceToken;
  paddingX?: SpaceToken;
  paddingY?: SpaceToken;
  margin?: SpaceToken;
  gap?: SpaceToken;
  background?: ColorToken;
  color?: ColorToken;
  borderRadius?: string | number;
  border?: string;
  borderColor?: ColorToken;
  shadow?: 'elevation1' | 'elevation2';
  width?: string | number;
  height?: string | number;
  display?: CSSProperties['display'];
  flex?: CSSProperties['flex'];
  alignItems?: CSSProperties['alignItems'];
  justifyContent?: CSSProperties['justifyContent'];
  flexDirection?: CSSProperties['flexDirection'];
  flexWrap?: CSSProperties['flexWrap'];
  position?: CSSProperties['position'];
  overflow?: CSSProperties['overflow'];
  style?: CSSProperties;
  className?: string;
  onClick?: () => void;
  role?: string;
  'aria-label'?: string;
}

export function Box({
  as: Component = 'div',
  children,
  padding,
  paddingX,
  paddingY,
  margin,
  gap,
  background,
  color,
  borderRadius,
  border,
  borderColor,
  shadow,
  width,
  height,
  display,
  flex,
  alignItems,
  justifyContent,
  flexDirection,
  flexWrap,
  position,
  overflow,
  style,
  className,
  ...rest
}: BoxProps) {
  const computed: CSSProperties = mergeStyles(
    {
      padding: padding !== undefined ? spaceValue(padding) : undefined,
      paddingInline: paddingX !== undefined ? spaceValue(paddingX) : undefined,
      paddingBlock: paddingY !== undefined ? spaceValue(paddingY) : undefined,
      margin: margin !== undefined ? spaceValue(margin) : undefined,
      gap: gap !== undefined ? spaceValue(gap) : undefined,
      backgroundColor: background ? colorValue(background) : undefined,
      color: color ? colorValue(color) : undefined,
      borderRadius: borderRadius !== undefined ? radiusValue(borderRadius) : undefined,
      border,
      borderColor: borderColor ? colorValue(borderColor) : undefined,
      boxShadow: shadow ? `var(--shadow-${shadow})` : undefined,
      width: typeof width === 'number' ? `${width}px` : width,
      height: typeof height === 'number' ? `${height}px` : height,
      display,
      flex,
      alignItems,
      justifyContent,
      flexDirection,
      flexWrap,
      position,
      overflow,
    },
    style
  );

  return (
    <Component className={className} style={computed} {...rest}>
      {children}
    </Component>
  );
}
