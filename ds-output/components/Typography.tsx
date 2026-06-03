/** Typography component catalog — re-exports full type scale with usage metadata */
export {
  Text,
  Display1,
  Display2,
  Display3,
  Title1,
  Title2,
  Title3,
  Headline,
  Body,
  Label,
  Caption,
  type TextProps,
} from '../primitives/Text';

import React from 'react';
import { VStack } from '../primitives/Stack';
import { Display1, Display2, Display3, Title1, Title2, Title3, Headline, Body, Label, Caption } from '../primitives/Text';

const specimens = [
  { component: Display1, label: 'display1', sample: 'Display 1' },
  { component: Display2, label: 'display2', sample: 'Display 2' },
  { component: Display3, label: 'display3', sample: 'Display 3' },
  { component: Title1, label: 'title1', sample: 'Title 1' },
  { component: Title2, label: 'title2', sample: 'Title 2' },
  { component: Title3, label: 'title3', sample: 'Title 3' },
  { component: Headline, label: 'headline', sample: 'Headline text' },
  { component: Body, label: 'body', sample: 'Body text for paragraphs and general content.' },
  { component: Label, label: 'label1', sample: 'Label text' },
  { component: Caption, label: 'caption', sample: 'CAPTION' },
];

export function TypographyShowcase() {
  return (
    <VStack spacing={2} align="stretch">
      {specimens.map(({ component: Comp, label, sample }) => (
        <div key={label} style={{ borderBottom: '1px solid var(--color-bgLine)', paddingBottom: 16 }}>
          <Caption>{label}</Caption>
          <Comp>{sample}</Comp>
        </div>
      ))}
    </VStack>
  );
}

export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code style={{
      fontFamily: 'var(--defaultFont-mono)',
      fontSize: '0.875em',
      backgroundColor: 'var(--color-bgSecondary)',
      padding: '2px 6px',
      borderRadius: 4,
      color: 'var(--color-fg)',
    }}>
      {children}
    </code>
  );
}

export function Legal({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: 'var(--fontSize-legal)',
      lineHeight: 'var(--lineHeight-legal)',
      color: 'var(--color-fgMuted)',
      margin: 0,
    }}>
      {children}
    </p>
  );
}
