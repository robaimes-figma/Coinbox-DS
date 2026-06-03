import React, { useState } from 'react';
import { HStack, VStack } from '../primitives/Stack';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export function ListCell({
  title,
  subtitle,
  leading,
  trailing,
  onClick,
  destructive,
}: {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  onClick?: () => void;
  destructive?: boolean;
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      onClick={onClick}
      style={mergeStyles({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: `${spaceValue(1.5)} ${spaceValue(2)}`,
        border: 'none',
        borderBottom: '1px solid var(--color-bgLine)',
        backgroundColor: 'transparent',
        cursor: onClick ? 'pointer' : 'default',
        textAlign: 'left',
        fontFamily: 'inherit',
      })}
    >
      <HStack spacing={1.5}>
        {leading}
        <VStack spacing={0.25}>
          <span style={{ ...fontStyle('label1'), color: destructive ? 'var(--color-fgNegative)' : 'var(--color-fg)' }}>{title}</span>
          {subtitle && <span style={{ ...fontStyle('label2'), color: 'var(--color-fgMuted)' }}>{subtitle}</span>}
        </VStack>
      </HStack>
      {trailing}
    </Tag>
  );
}

export function Accordion({ items }: { items: { title: string; content: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <VStack spacing={0} align="stretch">
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: '1px solid var(--color-bgLine)' }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: spaceValue(2), border: 'none', background: 'transparent', cursor: 'pointer',
              ...fontStyle('label1'), color: 'var(--color-fg)', fontFamily: 'inherit',
            }}
          >
            {item.title}
            <span>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <div style={{ padding: `0 ${spaceValue(2)} ${spaceValue(2)}`, color: 'var(--color-fgMuted)', ...fontStyle('body') }}>{item.content}</div>}
        </div>
      ))}
    </VStack>
  );
}

export function Collapsible({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  return (
    <div style={{ border: '1px solid var(--color-bgLine)', borderRadius: radiusValue(200), overflow: 'hidden' }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', padding: spaceValue(2), border: 'none', background: 'var(--color-bgSecondary)',
        cursor: 'pointer', display: 'flex', justifyContent: 'space-between', ...fontStyle('label1'), fontFamily: 'inherit',
      }}>
        {title}<span>{open ? '▲' : '▼'}</span>
      </button>
      {open && <div style={{ padding: spaceValue(2) }}>{children}</div>}
    </div>
  );
}

export function EmptyState({
  icon = '◇',
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <VStack spacing={2} align="center" style={{ padding: spaceValue(6), textAlign: 'center' }}>
      <span style={{ fontSize: 48, opacity: 0.4 }}>{icon}</span>
      <h3 style={{ margin: 0, fontSize: 'var(--fontSize-title3)', fontWeight: 600, color: 'var(--color-fg)' }}>{title}</h3>
      {description && <p style={{ margin: 0, maxWidth: 320, color: 'var(--color-fgMuted)', fontSize: 'var(--fontSize-body)' }}>{description}</p>}
      {action}
    </VStack>
  );
}
