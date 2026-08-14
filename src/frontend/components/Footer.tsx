import React from 'react';
import type { TabType } from '../types';
import { C } from '../styles/design-tokens';

interface FooterProps {
  onTabChange: (tab: TabType) => void;
  onContactClick: () => void;
}

export default function Footer({ onTabChange, onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLink = (tab: TabType) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: `1px solid ${C.border}`,
        backgroundColor: '#fafafa',
        marginTop: 64,
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          paddingInline: 'clamp(20px, 5vw, 80px)',
          paddingTop: 64,
          paddingBottom: 40,
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand Info */}
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: '#1a1a1a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                SR
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: C.text }}>
                Sameer Ranjan
              </span>
            </div>
            <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginBottom: 16 }}>
              Co-Founder · Data Scientist · Computational Neurology Researcher · Keynote Speaker.
              Empowering humanity through ethical AI, data, and continuous learning.
            </p>
            <div style={{ fontSize: 12, color: C.textDim, fontWeight: 500 }}>
              Based in Mumbai, India 🇮🇳 · Operating Globally
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: C.textDim,
                marginBottom: 16,
              }}
            >
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                onClick={() => handleLink('home')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                Home & Overview
              </button>
              <button
                onClick={() => handleLink('books')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                Published Books & Writings
              </button>
              <button
                onClick={() => handleLink('media')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                Media Recordings & Keynotes
              </button>
              <button
                onClick={() => handleLink('ips')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                IPs & Granted Patents
              </button>
              <button
                onClick={() => handleLink('research')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                Doctoral & Lab Research
              </button>
              <button
                onClick={() => handleLink('firms')}
                className="nav-link text-left"
                style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              >
                Firms & Founded Ventures
              </button>
            </div>
          </div>

          {/* Engagement */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: C.textDim,
                marginBottom: 16,
              }}
            >
              Engagements
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 13, color: C.textMuted }}>Keynote Speaking</span>
              <span style={{ fontSize: 13, color: C.textMuted }}>Enterprise AI Governance Audits</span>
              <span style={{ fontSize: 13, color: C.textMuted }}>1-on-1 Career & ATS Mentorship</span>
              <span style={{ fontSize: 13, color: C.textMuted }}>Computational Neurology R&D</span>
              <button
                onClick={onContactClick}
                style={{
                  marginTop: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#1a1a1a',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Submit Direct Inquiry →
              </button>
            </div>
          </div>

          {/* Direct Socials */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: C.textDim,
                marginBottom: 16,
              }}
            >
              Connect
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="https://linkedin.com/in/sameerranjan"
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span>LinkedIn</span>
                <span style={{ fontSize: 11 }}>↗</span>
              </a>
              <a
                href="https://topmate.io/sameerranjan"
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span>Topmate (Mentorship)</span>
                <span style={{ fontSize: 11 }}>↗</span>
              </a>
              <a
                href="https://scholar.google.com"
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span>Google Scholar</span>
                <span style={{ fontSize: 11 }}>↗</span>
              </a>
              <a
                href="mailto:hello@sameerranjan.com"
                className="nav-link"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span>hello@sameerranjan.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: `1px solid ${C.borderLight}`,
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 12, color: C.textDim }}>
            © {currentYear} Sameer Ranjan. All rights reserved. Architected with ethical AI principles.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Use', 'Academic Ethics', 'Sitemap'].map((item: string) => (
              <span key={item} style={{ fontSize: 12, color: C.textDim, cursor: 'pointer' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
