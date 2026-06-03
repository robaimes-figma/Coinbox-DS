import React from 'react';
import { HStack } from '../primitives/Stack';
import { Link } from './Link';
import { mergeStyles, fontStyle, spaceValue } from '../utils/styles';

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol style={{ display: 'flex', alignItems: 'center', gap: spaceValue(0.5), listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: spaceValue(0.5) }}>
            {i > 0 && <span style={{ color: 'var(--color-fgMuted)' }}>/</span>}
            {item.href ? <Link href={item.href} size="sm">{item.label}</Link> : (
              <span style={{ ...fontStyle('label2'), color: 'var(--color-fgMuted)' }}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spaceValue(2) }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 'var(--fontSize-title2)', fontWeight: 600, color: 'var(--color-fg)' }}>{title}</h2>
        {subtitle && <p style={{ margin: '4px 0 0', fontSize: 'var(--fontSize-body)', color: 'var(--color-fgMuted)' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  return (
    <HStack spacing={0.5} justify="center">
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} style={navBtnStyle}>←</button>
      {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
        const p = i + 1;
        return (
          <button key={p} onClick={() => onPageChange(p)} style={{ ...navBtnStyle, backgroundColor: p === page ? 'var(--color-bgPrimary)' : 'var(--color-bgSecondary)', color: p === page ? 'var(--color-fgInverse)' : 'var(--color-fg)' }}>{p}</button>
        );
      })}
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} style={navBtnStyle}>→</button>
    </HStack>
  );
}

const navBtnStyle: React.CSSProperties = {
  minWidth: 36,
  height: 36,
  border: '1px solid var(--color-bgLine)',
  borderRadius: 8,
  background: 'var(--color-bgSecondary)',
  cursor: 'pointer',
  fontFamily: 'inherit',
};

export function Stepper({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <HStack spacing={0} fullWidth>
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              backgroundColor: i <= currentStep ? 'var(--color-bgPrimary)' : 'var(--color-bgSecondary)',
              color: i <= currentStep ? 'var(--color-fgInverse)' : 'var(--color-fgMuted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 600,
            }}>{i + 1}</div>
            <span style={{ fontSize: 12, color: i === currentStep ? 'var(--color-fgPrimary)' : 'var(--color-fgMuted)' }}>{step}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 2, backgroundColor: i < currentStep ? 'var(--color-bgPrimary)' : 'var(--color-bgLine)', marginTop: -20 }} />
          )}
        </React.Fragment>
      ))}
    </HStack>
  );
}

export function Sidebar({
  items,
  activeId,
  onSelect,
  header,
}: {
  items: { id: string; label: string; icon?: string }[];
  activeId: string;
  onSelect: (id: string) => void;
  header?: React.ReactNode;
}) {
  return (
    <nav style={{ width: 240, padding: spaceValue(2), borderRight: '1px solid var(--color-bgLine)', minHeight: '100%' }}>
      {header}
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item.id)}
              style={{
                width: '100%', textAlign: 'left', padding: `${spaceValue(1)} ${spaceValue(1.5)}`,
                border: 'none', borderRadius: 8, cursor: 'pointer', marginBottom: 4,
                backgroundColor: activeId === item.id ? 'var(--color-bgPrimaryWash)' : 'transparent',
                color: activeId === item.id ? 'var(--color-fgPrimary)' : 'var(--color-fg)',
                fontWeight: activeId === item.id ? 600 : 400,
                ...fontStyle('body'), fontFamily: 'inherit',
              }}
            >
              {item.icon && <span style={{ marginRight: 8 }}>{item.icon}</span>}{item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function BottomNav({
  items,
  activeId,
  onSelect,
}: {
  items: { id: string; label: string; icon: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      padding: `${spaceValue(1)} ${spaceValue(2)}`,
      borderTop: '1px solid var(--color-bgLine)',
      backgroundColor: 'var(--color-bg)',
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200,
    }}>
      {items.map((item) => (
        <button key={item.id} onClick={() => onSelect(item.id)} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          border: 'none', background: 'none', cursor: 'pointer', padding: 8,
          color: activeId === item.id ? 'var(--color-fgPrimary)' : 'var(--color-fgMuted)',
          fontFamily: 'inherit', fontSize: 11,
        }}>
          <span style={{ fontSize: 20 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}
