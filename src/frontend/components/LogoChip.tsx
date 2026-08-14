import React from 'react';
import { C } from '../styles/design-tokens';

interface LogoChipProps {
  name: string;
  sub?: string;
  onClick?: () => void;
}

export default function LogoChip({ name, sub, onClick }: LogoChipProps) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingInline: 22,
        paddingBlock: 14,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        background: '#ffffff',
        gap: 2,
        minWidth: 120,
        cursor: onClick ? 'pointer' : 'default',
      }}
      className="note-card card-interactive"
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: C.text, letterSpacing: '0.03em' }}>
        {name}
      </span>
      {sub && (
        <span style={{ fontSize: 10, color: '#4f46e5', letterSpacing: '0.05em', fontWeight: 600 }}>
          {sub}
        </span>
      )}
    </div>
  );
}
