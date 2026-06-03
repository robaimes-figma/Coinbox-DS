import React from 'react';
import { HStack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Button } from './Button';
import { spaceValue } from '../utils/styles';

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  logo?: React.ReactNode;
  links?: NavLink[];
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function Navbar({ logo = 'Coinbox', links = [], ctaLabel = 'Get started', onCtaClick }: NavbarProps) {
  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `${spaceValue(1.5)} ${spaceValue(3)}`,
        backgroundColor: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-bgLine)',
        position: 'sticky',
        top: 0,
        zIndex: 200,
      }}
    >
      <HStack spacing={3}>
        <Text font="headline" color="fgPrimary">{logo}</Text>
        <HStack spacing={2}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: link.active ? 'var(--color-fgPrimary)' : 'var(--color-fgMuted)',
                textDecoration: 'none',
                fontSize: 'var(--fontSize-label1)',
                fontWeight: link.active ? 600 : 400,
              }}
            >
              {link.label}
            </a>
          ))}
        </HStack>
      </HStack>
      <Button size="sm" onClick={onCtaClick}>{ctaLabel}</Button>
    </nav>
  );
}
