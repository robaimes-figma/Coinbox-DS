import React from 'react';
import type { InputHTMLAttributes } from 'react';
import { VStack } from '../primitives/Stack';
import { Caption, Label } from '../primitives/Text';
import { mergeStyles, focusRing, spaceValue, radiusValue, fontStyle } from '../utils/styles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
}

export function Input({ label, hint, error, fullWidth, style, id, ...rest }: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const input = (
    <input
      id={inputId}
      style={mergeStyles(
        {
          width: fullWidth ? '100%' : undefined,
          padding: `${spaceValue(1)} ${spaceValue(1.5)}`,
          borderRadius: radiusValue(200),
          border: `1px solid ${error ? 'var(--color-bgNegative)' : 'var(--color-bgLine)'}`,
          backgroundColor: 'var(--color-bg)',
          color: 'var(--color-fg)',
          ...fontStyle('body'),
          outline: 'none',
        },
        style
      )}
      onFocus={(e) => Object.assign(e.currentTarget.style, focusRing())}
      onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
      aria-invalid={!!error}
      aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
      {...rest}
    />
  );

  if (!label && !hint && !error) return input;

  return (
    <VStack spacing={0.5} align="stretch" fullWidth={fullWidth}>
      {label && <label htmlFor={inputId} style={{ ...fontStyle('label1'), color: 'var(--color-fg)' }}>{label}</label>}
      {input}
      {hint && !error && <Caption id={`${inputId}-hint`}>{hint}</Caption>}
      {error && <Caption id={`${inputId}-error`} color="fgNegative">{error}</Caption>}
    </VStack>
  );
}

export function SearchInput(props: Omit<InputProps, 'type'>) {
  return <Input type="search" placeholder="Search assets..." {...props} />;
}

export function FormField({ label, children, error, hint }: { label: string; children: React.ReactNode; error?: string; hint?: string }) {
  return (
    <VStack spacing={0.5} align="stretch" fullWidth>
      <Label>{label}</Label>
      {children}
      {hint && !error && <Caption>{hint}</Caption>}
      {error && <Caption color="fgNegative">{error}</Caption>}
    </VStack>
  );
}
