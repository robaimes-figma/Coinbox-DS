import React from 'react';
import { fontStyle, spaceValue } from '../utils/styles';

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  align?: 'left' | 'right';
  width?: string;
}

export function Table<T extends { id: string }>({ columns, data }: { columns: TableColumn<T>[]; data: T[] }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 8, border: '1px solid var(--color-bgLine)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', ...fontStyle('body') }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--color-bgSecondary)' }}>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: spaceValue(1.5),
                  textAlign: col.align ?? 'left',
                  color: 'var(--color-fgMuted)',
                  ...fontStyle('label2'),
                  width: col.width,
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} style={{ borderTop: '1px solid var(--color-bgLine)' }}>
              {columns.map((col) => (
                <td key={col.key} style={{ padding: spaceValue(1.5), textAlign: col.align ?? 'left' }}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
