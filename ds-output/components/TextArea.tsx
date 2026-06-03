import React from 'react';
import { VStack } from '../primitives/Stack';
import { Caption } from '../primitives/Text';
import { mergeStyles, focusRing, spaceValue, radiusValue, fontStyle } from '../utils/styles';

export function TextArea({
  label,
  hint,
  error,
  fullWidth,
  rows = 4,
  style,
  id,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
}) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const field = (
    <textarea
      id={inputId}
      rows={rows}
      style={mergeStyles(
        {
          width: fullWidth ? '100%' : undefined,
          padding: `${spaceValue(1)} ${spaceValue(1.5)}`,
          borderRadius: radiusValue(200),
          border: `1px solid ${error ? 'var(--color-bgNegative)' : 'var(--color-bgLine)'}`,
          backgroundColor: 'var(--color-bg)',
          color: 'var(--color-fg)',
          resize: 'vertical',
          minHeight: 96,
          ...fontStyle('body'),
          outline: 'none',
          fontFamily: 'inherit',
        },
        style
      )}
      onFocus={(e) => Object.assign(e.currentTarget.style, focusRing())}
      onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
      aria-invalid={!!error}
      {...rest}
    />
  );

  if (!label && !hint && !error) return field;

  return (
    <VStack spacing={0.5} align="stretch" fullWidth={fullWidth}>
      {label && <label htmlFor={inputId} style={{ ...fontStyle('label1'), color: 'var(--color-fg)' }}>{label}</label>}
      {field}
      {hint && !error && <Caption>{hint}</Caption>}
      {error && <Caption color="fgNegative">{error}</Caption>}
    </VStack>
  );
}
