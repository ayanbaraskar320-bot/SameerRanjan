import React, { useState } from 'react';
import type { TabType } from '../types';
import { C } from '../styles/design-tokens';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onContactClick: () => void;
}

export default function Navbar({ activeTab, onTabChange, onContactClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs: { id: TabType; label: string; icon?: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'books', label: 'Books' },
    { id: 'media', label: 'Media Recordings' },
    { id: 'ips', label: 'IPs & Patents' },
    { id: 'research', label: 'Research' },
    { id: 'firms', label: 'Firms & Ventures' },
  ];

  const handleTabClick = (tabId: TabType) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(247,247,247,0.94)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${C.border}`,
        width: '100%',
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          paddingInline: 'clamp(20px, 5vw, 80px)',
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        {/* Brand Logo */}
        <div
          onClick={() => handleTabClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: '#1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 15,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.5px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            SR
          </div>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: C.text,
                letterSpacing: '-0.3px',
                lineHeight: 1.2,
              }}
            >
              Sameer Ranjan
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.textDim,
                letterSpacing: '0.12em',
                lineHeight: 1,
                fontWeight: 600,
              }}
            >
              DATA · AI · IMPACT
            </div>
          </div>
        </div>

        {/* Desktop Tabs Navigation */}
        <nav
          className="hidden md:flex"
          style={{
            alignItems: 'center',
            gap: 6,
            background: 'rgba(0,0,0,0.03)',
            padding: '4px 6px',
            borderRadius: 100,
            border: `1px solid ${C.borderLight}`,
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                style={{
                  fontSize: 13,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ffffff' : C.textMuted,
                  backgroundColor: isActive ? '#1a1a1a' : 'transparent',
                  border: 'none',
                  borderRadius: 100,
                  paddingInline: 14,
                  paddingBlock: 7,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  letterSpacing: '0.01em',
                  whiteSpace: 'nowrap',
                }}
                className={!isActive ? 'hover:text-black hover:bg-black/5' : ''}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={onContactClick}
            className="btn-primary hidden sm:inline-flex"
            style={{
              paddingInline: 22,
              paddingBlock: 9,
              fontSize: 13,
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>Book a Talk</span>
            <span className="btn-arrow" style={{ fontSize: 14 }}>→</span>
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: `1px solid ${C.border}`,
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#1a1a1a',
                transition: 'transform 0.2s',
                transform: mobileMenuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#1a1a1a',
                opacity: mobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#1a1a1a',
                transition: 'transform 0.2s',
                transform: mobileMenuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          className="md:hidden"
          style={{
            borderTop: `1px solid ${C.border}`,
            background: '#ffffff',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ffffff' : C.text,
                  backgroundColor: isActive ? '#1a1a1a' : 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span>{tab.label}</span>
                {isActive && <span>•</span>}
              </button>
            );
          })}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onContactClick();
            }}
            className="btn-primary"
            style={{ width: '100%', marginTop: 8, paddingBlock: 12, justifyContent: 'center' }}
          >
            <span>Book a Keynote / Inquire</span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      )}
    </header>
  );
}
