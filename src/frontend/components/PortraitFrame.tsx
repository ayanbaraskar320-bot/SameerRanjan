import React from 'react';
import { C } from '../styles/design-tokens';

interface PortraitFrameProps {
  onExploreTalks?: () => void;
  onExploreVenture?: () => void;
}

export default function PortraitFrame({ onExploreTalks, onExploreVenture }: PortraitFrameProps) {
  return (
    <div className="float" style={{ position: 'relative', width: 380, height: 460, flexShrink: 0 }}>
      {/* Outer ambient glow ring */}
      <div
        style={{
          position: 'absolute',
          inset: -4,
          borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.4) 0%, rgba(168, 85, 247, 0.25) 50%, rgba(99, 102, 241, 0.35) 100%)',
          opacity: 0.8,
          filter: 'blur(12px)',
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Main Profile Image Container */}
      <div
        className="profile-image-container"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 20,
          background: 'linear-gradient(160deg, #ffffff 0%, #f3f4f6 50%, #e5e7eb 100%)',
          border: '1px solid rgba(99, 102, 241, 0.25)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        {/* Inner Zoomable Canvas / Artwork */}
        <div
          className="profile-image-inner"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          {/* Subtle neural network grid overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 1.5px, transparent 1.5px)',
              backgroundSize: '20px 20px',
              pointerEvents: 'none',
            }}
          />

          {/* Halo Glow behind Avatar */}
          <div
            style={{
              position: 'absolute',
              width: 190,
              height: 190,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, rgba(168, 85, 247, 0.1) 60%, transparent 80%)',
              filter: 'blur(16px)',
              top: '18%',
            }}
          />

          {/* Distinguished Avatar Silhouette Artwork */}
          <div
            style={{
              position: 'relative',
              width: 144,
              height: 144,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%)',
              border: '3px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 12px 28px -6px rgba(99, 102, 241, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
              overflow: 'hidden',
            }}
          >
            {/* Geometric Neural Rings */}
            <svg width="144" height="144" viewBox="0 0 144 144" fill="none" style={{ position: 'absolute', inset: 0 }}>
              <circle cx="72" cy="72" r="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="72" cy="72" r="50" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <circle cx="72" cy="54" r="26" fill="#f8fafc" />
              <path d="M22 136 C22 100 122 100 122 136" fill="#e2e8f0" />
              {/* Modern glasses / accent highlight */}
              <rect x="54" y="48" width="14" height="10" rx="3" fill="#334155" />
              <rect x="76" y="48" width="14" height="10" rx="3" fill="#334155" />
              <line x1="68" y1="52" x2="76" y2="52" stroke="#334155" strokeWidth="2" />
            </svg>
          </div>

          <div
            style={{
              position: 'relative',
              fontSize: 21,
              fontWeight: 800,
              color: C.text,
              letterSpacing: '-0.4px',
              textAlign: 'center',
              textShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
          >
            Sameer Ranjan
          </div>
          <div
            style={{
              position: 'relative',
              fontSize: 13,
              color: '#4f46e5',
              marginTop: 4,
              fontWeight: 600,
              letterSpacing: '0.02em',
              textAlign: 'center',
            }}
          >
            Co-Founder · CTO · Doctoral Researcher
          </div>
          <div
            style={{
              position: 'relative',
              fontSize: 11,
              color: C.textDim,
              marginTop: 4,
              fontWeight: 500,
              textAlign: 'center',
            }}
          >
            Computational Neurology & Ethical AI
          </div>
        </div>

        {/* Floating Interactive Badge 1 */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onExploreTalks?.();
          }}
          className="note-card"
          style={{
            position: 'absolute',
            top: 24,
            right: 12,
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: 14,
            padding: '8px 14px',
            boxShadow: '0 8px 24px -4px rgba(0,0,0,0.1)',
            cursor: onExploreTalks ? 'pointer' : 'default',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 10, color: '#6366f1' }}>🎙️</span>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#1e1b4b', letterSpacing: '0.04em' }}>
              BEYOND AI Summit
            </div>
            <span className="btn-arrow" style={{ fontSize: 11, color: '#6366f1' }}>→</span>
          </div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 1, paddingLeft: 18 }}>Keynote Speaker</div>
        </div>

        {/* Floating Interactive Badge 2 */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onExploreVenture?.();
          }}
          className="note-card"
          style={{
            position: 'absolute',
            bottom: 36,
            left: 12,
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: 14,
            padding: '8px 14px',
            boxShadow: '0 8px 24px -4px rgba(0,0,0,0.1)',
            cursor: onExploreVenture ? 'pointer' : 'default',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 10, color: '#6366f1' }}>🚀</span>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#1e1b4b', letterSpacing: '0.04em' }}>
              MayaMaya & MedicoEd
            </div>
            <span className="btn-arrow" style={{ fontSize: 11, color: '#6366f1' }}>→</span>
          </div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 1, paddingLeft: 18 }}>Co-Founder & Director</div>
        </div>
      </div>
    </div>
  );
}

