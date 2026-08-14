import React, { useEffect } from 'react';
import type { ToastNotification } from '../types';

interface ToastProps {
  toast: ToastNotification | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        zIndex: 10000,
        backgroundColor: '#1a1a1a',
        color: '#f7f7f7',
        padding: '14px 20px',
        borderRadius: 12,
        boxShadow: '0 12px 36px rgba(0,0,0,0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        maxWidth: 420,
        border: '1px solid rgba(255,255,255,0.15)',
        animation: 'slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          backgroundColor: isSuccess ? '#15803d' : '#404040',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {isSuccess ? '✓' : 'ℹ'}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4, flex: 1 }}>
        {toast.message}
      </div>
      <button
        onClick={onDismiss}
        style={{
          background: 'none',
          border: 'none',
          color: '#a3a3a3',
          cursor: 'pointer',
          fontSize: 14,
          padding: 2,
        }}
      >
        ✕
      </button>
    </div>
  );
}
