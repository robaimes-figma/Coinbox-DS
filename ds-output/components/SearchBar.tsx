import React from 'react';
import { HStack } from '../primitives/Stack';
import { IconButton } from './IconButton';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search assets, tokens, stocks...',
  onClear,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  onClear?: () => void;
}) {
  return (
    <HStack
      spacing={1}
      style={mergeStyles({
        padding: `${spaceValue(0.75)} ${spaceValue(1.5)}`,
        borderRadius: radiusValue(1000),
        border: '1px solid var(--color-bgLine)',
        backgroundColor: 'var(--color-bgSecondary)',
        width: '100%',
        maxWidth: 480,
      })}
    >
      <span aria-hidden style={{ color: 'var(--color-fgMuted)', fontSize: 16 }}>⌕</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          border: 'none',
          background: 'transparent',
          outline: 'none',
          color: 'var(--color-fg)',
          ...fontStyle('body'),
          fontFamily: 'inherit',
        }}
      />
      {value && onClear && (
        <IconButton icon="×" label="Clear search" size="sm" onClick={onClear} />
      )}
    </HStack>
  );
}

export function Slider({ value, min = 0, max = 100, onChange, label }: {
  value: number;
  min?: number;
  max?: number;
  onChange: (v: number) => void;
  label?: string;
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: spaceValue(0.5), width: '100%' }}>
      {label && <span style={{ ...fontStyle('label1'), color: 'var(--color-fg)' }}>{label}</span>}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--color-bgPrimary)' }}
      />
    </label>
  );
}

export function RadioGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label?: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset style={{ border: 'none', margin: 0, padding: 0 }}>
      {label && <legend style={{ ...fontStyle('label1'), color: 'var(--color-fg)', marginBottom: spaceValue(1) }}>{label}</legend>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: spaceValue(1) }}>
        {options.map((opt) => (
          <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: spaceValue(1), cursor: 'pointer', ...fontStyle('body') }}>
            <input
              type="radio"
              name={label}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              style={{ width: 20, height: 20, accentColor: 'var(--color-bgPrimary)' }}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
