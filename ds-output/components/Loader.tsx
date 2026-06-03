import React from 'react';
import { mergeStyles, radiusValue, spaceValue } from '../utils/styles';

export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dim = { sm: 16, md: 24, lg: 40 }[size];
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        width: dim,
        height: dim,
        border: `2px solid var(--color-bgLine)`,
        borderTopColor: 'var(--color-bgPrimary)',
        borderRadius: '50%',
        animation: 'coinbox-spin 0.8s linear infinite',
      }}
    />
  );
}

export function Skeleton({ width = '100%', height = 16, radius = 8 }: { width?: string | number; height?: number; radius?: number }) {
  return (
    <div
      aria-hidden
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height,
        borderRadius: radius,
        background: 'linear-gradient(90deg, var(--color-bgSecondary) 25%, var(--color-bgTertiary) 50%, var(--color-bgSecondary) 75%)',
        backgroundSize: '200% 100%',
        animation: 'coinbox-shimmer 1.5s infinite',
      }}
    />
  );
}

export function ProgressBar({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ width: '100%' }}>
      {label && <div style={{ fontSize: 13, color: 'var(--color-fgMuted)', marginBottom: 4 }}>{label}</div>}
      <div style={{ height: 8, borderRadius: radiusValue(1000), backgroundColor: 'var(--color-bgSecondary)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--color-bgPrimary)', borderRadius: radiusValue(1000), transition: 'width 300ms' }} />
      </div>
    </div>
  );
}

export function LoadingOverlay({ message = 'Loading...' }: { message?: string }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 400,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
      backgroundColor: 'var(--color-bgOverlay)',
    }}>
      <Spinner size="lg" />
      <span style={{ color: 'var(--color-fg)', fontSize: 16 }}>{message}</span>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div style={{ padding: spaceValue(2), borderRadius: radiusValue(300), border: '1px solid var(--color-bgLine)' }}>
      <Skeleton height={24} width="60%" />
      <div style={{ height: 12 }} />
      <Skeleton height={16} />
      <div style={{ height: 8 }} />
      <Skeleton height={16} width="80%" />
    </div>
  );
}
