import React from 'react';
import { C } from '../styles/design-tokens';

interface StatPillProps {
  num: string;
  label: string;
  isLast?: boolean;
}

export default function StatPill({ num, label, isLast = false }: StatPillProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        paddingInline: 28,
        paddingBlock: 16,
        borderRight: isLast ? 'none' : `1px solid ${C.border}`,
        transition: 'background-color 0.2s',
      }}
      className="hover:bg-black/5"
    >
      <span style={{ fontSize: 28, fontWeight: 800, color: C.text, letterSpacing: '-1px' }}>
        {num}
      </span>
      <span
        style={{
          fontSize: 11,
          color: C.textMuted,
          letterSpacing: '0.05em',
          fontWeight: 600,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
}
