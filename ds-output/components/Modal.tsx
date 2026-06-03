import React from 'react';
import { Card } from './Card';
import { VStack } from '../primitives/Stack';
import { HStack } from '../primitives/Stack';
import { Button } from './Button';
import { spaceValue } from '../utils/styles';

export interface ModalProps {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}

export function Modal({ open, title, children, onClose, primaryAction, secondaryAction }: ModalProps) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="modal-title"
      style={{
        position: 'fixed', inset: 0, zIndex: 300,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'var(--color-bgOverlay)',
        padding: spaceValue(2),
      }}
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 480 }}>
        <Card padding="lg" elevated>
          <VStack spacing={2}>
            <h2 id="modal-title" style={{ margin: 0, fontSize: 'var(--fontSize-title3)', fontWeight: 600 }}>{title}</h2>
            <div>{children}</div>
            {(primaryAction || secondaryAction) && (
              <HStack spacing={1} justify="flex-end">
                {secondaryAction && <Button variant="secondary" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
                {primaryAction && <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button>}
              </HStack>
            )}
          </VStack>
        </Card>
      </div>
    </div>
  );
}
