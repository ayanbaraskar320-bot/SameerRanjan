import React from 'react';

export default function NodeGraph() {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.18,
        pointerEvents: 'none'
      }}
      viewBox="0 0 900 500"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="ng" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#404040" stopOpacity="1" />
          <stop offset="100%" stopColor="#404040" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* edges */}
      {[
        [120, 80, 320, 160], [320, 160, 500, 80], [320, 160, 480, 280], [500, 80, 680, 160],
        [480, 280, 680, 160], [480, 280, 650, 380], [680, 160, 820, 240], [650, 380, 820, 240],
        [120, 80, 60, 200], [60, 200, 120, 340], [120, 340, 280, 420], [280, 420, 480, 280],
        [820, 240, 860, 380], [860, 380, 700, 460], [700, 460, 480, 280],
      ].map(([x1, y1, x2, y2]: number[], i: number) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#bdbdbd"
          strokeWidth="0.8"
          strokeOpacity="0.8"
          strokeDasharray="4 6"
        />
      ))}
      {/* nodes */}
      {[
        [120, 80, 4], [320, 160, 6], [500, 80, 3], [480, 280, 8], [680, 160, 5],
        [650, 380, 4], [820, 240, 5], [60, 200, 3], [120, 340, 3], [280, 420, 4],
        [860, 380, 3], [700, 460, 4],
      ].map(([cx, cy, r]: number[], i: number) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={(r as number) + 4} fill="#737373" fillOpacity="0.1" />
          <circle cx={cx} cy={cy} r={r as number} fill="#737373" fillOpacity="0.5" />
        </g>
      ))}
    </svg>
  );
}
