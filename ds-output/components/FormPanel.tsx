import React from 'react';
import type { ReactNode } from 'react';
import { Card } from './Card';
import { VStack, HStack } from '../primitives/Stack';
import { Title3, Body } from '../primitives/Text';
import { mergeStyles, spaceValue } from '../utils/styles';

export interface FormPanelProps {
  /** Fixed header — not part of the slot */
  title: string;
  description?: string;
  /** Fields slot — compose Input, Select, TextArea, Switch, etc. */
  children: ReactNode;
  /** Actions slot — typically Button row (Cancel + Submit) */
  actions?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Composable form container with two React slots that map to Figma slot properties:
 * - `children` → Fields (vertical stack of form controls)
 * - `actions` → Actions (horizontal button row)
 *
 * Ideal for varying form lengths without variant explosion — swap fields in Figma
 * instances without detaching. See make-kit/slots.md.
 */
export function FormPanel({
  title,
  description,
  children,
  actions,
  fullWidth,
  className,
  style,
}: FormPanelProps) {
  return (
    <Card
      padding="lg"
      className={className}
      style={mergeStyles({ width: fullWidth ? '100%' : undefined, maxWidth: fullWidth ? undefined : 480 }, style)}
    >
      <VStack spacing={2} align="stretch" fullWidth>
        <VStack spacing={0.5} align="stretch">
          <Title3 as="h2">{title}</Title3>
          {description && <Body color="fgMuted">{description}</Body>}
        </VStack>

        <VStack spacing={2} align="stretch" fullWidth aria-label="Form fields">
          {children}
        </VStack>

        {actions && (
          <HStack spacing={1} justify="flex-end" fullWidth aria-label="Form actions">
            {actions}
          </HStack>
        )}
      </VStack>
    </Card>
  );
}

/** Marker for documentation — actions pass via `actions` prop, not as child */
FormPanel.displayName = 'FormPanel';
