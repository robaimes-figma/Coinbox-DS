import React, { useState } from 'react';
import { HStack } from '../primitives/Stack';
import { mergeStyles, radiusValue, fontStyle, spaceValue } from '../utils/styles';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({ items, defaultTab }: { items: TabItem[]; defaultTab?: string }) {
  const [active, setActive] = useState(defaultTab ?? items[0]?.id);
  const current = items.find((t) => t.id === active);

  return (
    <div>
      <HStack spacing={0} role="tablist" style={{ borderBottom: '1px solid var(--color-bgLine)' }}>
        {items.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            style={mergeStyles(
              {
                padding: `${spaceValue(1)} ${spaceValue(2)}`,
                background: 'none',
                border: 'none',
                borderBottom: active === tab.id ? '2px solid var(--color-bgPrimary)' : '2px solid transparent',
                color: active === tab.id ? 'var(--color-fgPrimary)' : 'var(--color-fgMuted)',
                cursor: 'pointer',
                ...fontStyle('label1'),
              }
            )}
          >
            {tab.label}
          </button>
        ))}
      </HStack>
      <div role="tabpanel" style={{ paddingTop: spaceValue(2) }}>{current?.content}</div>
    </div>
  );
}
