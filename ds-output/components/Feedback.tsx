import React, { useState } from 'react';
import { HStack } from '../primitives/Stack';
import { Button } from './Button';
import { spaceValue } from '../utils/styles';

export function Carousel({ items, autoPlay }: { items: React.ReactNode[]; autoPlay?: boolean }) {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  React.useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [autoPlay, items.length]);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ overflow: 'hidden' }}>{items[index]}</div>
      <HStack spacing={1} justify="center" style={{ marginTop: spaceValue(2) }}>
        <Button variant="secondary" size="sm" onClick={prev}>←</Button>
        {items.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} style={{
            width: 8, height: 8, borderRadius: '50%', border: 'none', padding: 0,
            backgroundColor: i === index ? 'var(--color-bgPrimary)' : 'var(--color-bgLine)',
            cursor: 'pointer',
          }} />
        ))}
        <Button variant="secondary" size="sm" onClick={next}>→</Button>
      </HStack>
    </div>
  );
}

export function Coachmark({
  title,
  description,
  step,
  totalSteps,
  onNext,
  onDismiss,
}: {
  title: string;
  description: string;
  step: number;
  totalSteps: number;
  onNext?: () => void;
  onDismiss?: () => void;
}) {
  return (
    <div style={{
      maxWidth: 320, padding: spaceValue(2), borderRadius: 12,
      backgroundColor: 'var(--color-bgInverse)', color: 'var(--color-fgInverse)',
      boxShadow: 'var(--shadow-elevation2)',
    }}>
      <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 8 }}>{step} of {totalSteps}</div>
      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 16 }}>{description}</div>
      <HStack spacing={1} justify="flex-end">
        {onDismiss && <Button variant="ghost" size="sm" onClick={onDismiss} style={{ color: 'inherit' }}>Skip</Button>}
        {onNext && <Button size="sm" onClick={onNext}>{step < totalSteps ? 'Next' : 'Done'}</Button>}
      </HStack>
    </div>
  );
}

export function Snackbar({ message, action, onAction, onDismiss, open }: {
  message: string;
  action?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  open: boolean;
}) {
  if (!open) return null;
  return (
    <div role="status" style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 16, padding: '12px 20px',
      backgroundColor: 'var(--color-bgInverse)', color: 'var(--color-fgInverse)',
      borderRadius: 12, boxShadow: 'var(--shadow-elevation2)', zIndex: 400, maxWidth: '90vw',
    }}>
      <span style={{ fontSize: 14 }}>{message}</span>
      {action && onAction && <button onClick={onAction} style={{ background: 'none', border: 'none', color: 'var(--color-fgPrimary)', cursor: 'pointer', fontWeight: 600 }}>{action}</button>}
      {onDismiss && <button onClick={onDismiss} aria-label="Dismiss" style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 18 }}>×</button>}
    </div>
  );
}

export function NotificationBell({ count }: { count?: number }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }}>
      <span style={{ fontSize: 20 }}>🔔</span>
      {count !== undefined && count > 0 && (
        <span style={{
          position: 'absolute', top: -4, right: -4, minWidth: 16, height: 16, borderRadius: 8,
          backgroundColor: 'var(--color-bgNegative)', color: 'var(--color-fgInverse)',
          fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
        }}>{count > 99 ? '99+' : count}</span>
      )}
    </span>
  );
}
