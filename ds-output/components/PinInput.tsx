import React, { useRef } from 'react';
import { HStack, VStack } from '../primitives/Stack';
import { Caption } from '../primitives/Text';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function PinInput({
  length = 6,
  value,
  onChange,
  label,
  error,
}: {
  length?: number;
  value: string;
  onChange: (v: string) => void;
  label?: string;
  error?: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(length, ' ').slice(0, length).split('');

  const handleChange = (index: number, char: string) => {
    if (!/^\d?$/.test(char)) return;
    const next = digits.map((d, i) => (i === index ? char : d.trim())).join('').slice(0, length);
    onChange(next.replace(/\s/g, ''));
    if (char && index < length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <VStack spacing={0.5} align="stretch">
      {label && <label style={{ ...fontStyle('label1'), color: 'var(--color-fg)' }}>{label}</label>}
      <HStack spacing={1}>
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digits[i]?.trim() ?? ''}
            onChange={(e) => handleChange(i, e.target.value.slice(-1))}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !digits[i]?.trim() && i > 0) refs.current[i - 1]?.focus();
            }}
            style={mergeStyles(fontStyle('headline'), {
              width: 48,
              height: 56,
              textAlign: 'center',
              borderRadius: radiusValue(200),
              border: `1px solid ${error ? 'var(--color-bgNegative)' : 'var(--color-bgLine)'}`,
              backgroundColor: 'var(--color-bg)',
              color: 'var(--color-fg)',
              fontFamily: 'var(--defaultFont-mono)',
            })}
            aria-label={`Digit ${i + 1}`}
          />
        ))}
      </HStack>
      {error && <Caption color="fgNegative">{error}</Caption>}
    </VStack>
  );
}
