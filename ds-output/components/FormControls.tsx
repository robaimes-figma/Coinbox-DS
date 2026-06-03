import React from 'react';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function Switch({ checked, onChange, label, disabled }: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: spaceValue(1), cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 }}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          width: 'var(--controlSize-switchWidth, 52px)',
          height: 'var(--controlSize-switchHeight, 32px)',
          borderRadius: radiusValue(1000),
          border: 'none',
          backgroundColor: checked ? 'var(--color-bgPrimary)' : 'var(--color-bgTertiary)',
          position: 'relative',
          cursor: 'inherit',
          transition: 'background 150ms',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 1,
            left: checked ? 'calc(100% - 31px)' : 1,
            width: 'var(--controlSize-switchThumbSize, 30px)',
            height: 'var(--controlSize-switchThumbSize, 30px)',
            borderRadius: '50%',
            backgroundColor: 'var(--color-bg)',
            transition: 'left 150ms',
            boxShadow: 'var(--shadow-elevation1)',
          }}
        />
      </button>
      {label && <span style={fontStyle('body')}>{label}</span>}
    </label>
  );
}

export function Checkbox({ checked, onChange, label, disabled }: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: spaceValue(1), cursor: disabled ? 'not-allowed' : 'pointer' }}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 20, height: 20, accentColor: 'var(--color-bgPrimary)' }}
      />
      {label && <span style={fontStyle('body')}>{label}</span>}
    </label>
  );
}

export function Select({ label, options, value, onChange }: {
  label?: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: spaceValue(0.5) }}>
      {label && <span style={mergeStyles(fontStyle('label1'))}>{label}</span>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={mergeStyles(fontStyle('body'), {
          padding: `${spaceValue(1)} ${spaceValue(1.5)}`,
          borderRadius: radiusValue(200),
          border: '1px solid var(--color-bgLine)',
          backgroundColor: 'var(--color-bg)',
          color: 'var(--color-fg)',
        })}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
