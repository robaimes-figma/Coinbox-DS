import React from 'react';
import { VStack } from '../primitives/Stack';
import { Button } from './Button';
import { spaceValue } from '../utils/styles';

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = 'right',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  side?: 'left' | 'right';
}) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 300 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-bgOverlay)' }} />
      <aside
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          [side]: 0,
          width: 'min(400px, 90vw)',
          backgroundColor: 'var(--color-bgElevation1)',
          boxShadow: 'var(--shadow-elevation2)',
          padding: spaceValue(3),
          display: 'flex',
          flexDirection: 'column',
          gap: spaceValue(2),
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 'var(--fontSize-title3)', fontWeight: 600 }}>{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>Close</Button>
        </div>
        <VStack spacing={2} fullWidth>{children}</VStack>
      </aside>
    </div>
  );
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-bgOverlay)' }} />
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxHeight: '85vh',
          backgroundColor: 'var(--color-bgElevation1)',
          borderRadius: '24px 24px 0 0',
          padding: spaceValue(3),
          boxShadow: 'var(--shadow-elevation2)',
        }}
      >
        <div style={{ width: 40, height: 4, backgroundColor: 'var(--color-bgLine)', borderRadius: 2, margin: '0 auto 16px' }} />
        {title && <h2 style={{ margin: '0 0 16px', fontSize: 'var(--fontSize-title3)', fontWeight: 600 }}>{title}</h2>}
        {children}
      </div>
    </div>
  );
}

export function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} title={content}>
      {children}
    </span>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div role="alertdialog" aria-modal style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bgOverlay)', padding: spaceValue(2) }}>
      <div style={{ backgroundColor: 'var(--color-bg)', borderRadius: 16, padding: spaceValue(3), maxWidth: 400, width: '100%', boxShadow: 'var(--shadow-elevation2)' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 'var(--fontSize-title3)', fontWeight: 600 }}>{title}</h2>
        <p style={{ margin: '0 0 24px', color: 'var(--color-fgMuted)', fontSize: 'var(--fontSize-body)' }}>{message}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={destructive ? 'destructive' : 'primary'} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
