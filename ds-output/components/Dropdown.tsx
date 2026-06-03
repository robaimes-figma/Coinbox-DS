import React, { useState, useRef, useEffect } from 'react';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function Dropdown({ trigger, items }: {
  trigger: React.ReactNode;
  items: { label: string; onClick: () => void; destructive?: boolean }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: 4,
            minWidth: 180,
            backgroundColor: 'var(--color-bgElevation2)',
            border: '1px solid var(--color-bgLine)',
            borderRadius: radiusValue(200),
            boxShadow: 'var(--shadow-elevation2)',
            zIndex: 100,
            overflow: 'hidden',
          }}
        >
          {items.map((item, i) => (
            <button
              key={i}
              role="menuitem"
              onClick={() => { item.onClick(); setOpen(false); }}
              style={mergeStyles(fontStyle('body'), {
                display: 'block',
                width: '100%',
                padding: `${spaceValue(1)} ${spaceValue(1.5)}`,
                border: 'none',
                background: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                color: item.destructive ? 'var(--color-fgNegative)' : 'var(--color-fg)',
              })}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Toast({ message, variant = 'info', onDismiss }: {
  message: string;
  variant?: 'info' | 'success' | 'error';
  onDismiss?: () => void;
}) {
  const colors = {
    info: 'var(--color-bgPrimaryWash)',
    success: 'var(--color-bgPositiveWash)',
    error: 'var(--color-bgNegativeWash)',
  };
  return (
    <div
      role="status"
      style={{
        padding: `${spaceValue(1.5)} ${spaceValue(2)}`,
        borderRadius: radiusValue(200),
        backgroundColor: colors[variant],
        boxShadow: 'var(--shadow-elevation2)',
        ...fontStyle('body'),
        display: 'flex',
        alignItems: 'center',
        gap: spaceValue(2),
      }}
    >
      {message}
      {onDismiss && (
        <button onClick={onDismiss} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 18 }} aria-label="Dismiss">×</button>
      )}
    </div>
  );
}
