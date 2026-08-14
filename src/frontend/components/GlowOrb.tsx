import React from 'react';

interface GlowOrbProps {
  x: string;
  y: string;
  color: string;
  size: number;
}

export default function GlowOrb({ x, y, color, size }: GlowOrbProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        filter: `blur(${size * 0.55}px)`,
        opacity: 0.12,
        pointerEvents: 'none',
      }}
    />
  );
}
