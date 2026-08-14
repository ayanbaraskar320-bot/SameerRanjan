import React, { useState, useEffect } from 'react';
import type { Firm } from '../types';
import { C } from '../styles/design-tokens';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { ApiService } from '../services/api';

interface FirmsViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function FirmsView({ onShowToast }: FirmsViewProps) {
  const [firms, setFirms] = useState<Firm[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedFirm, setSelectedFirm] = useState<Firm | null>(null);

  const categories = ['All', 'Founded Venture', 'Advisory & Governance', 'Partner', 'Venture Lab'];

  useEffect(() => {
    async function loadFirms() {
      setLoading(true);
      const data = await ApiService.getFirms({ type: activeFilter, search });
      setFirms(data);
      setLoading(false);
    }
    loadFirms();
  }, [activeFilter, search]);

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)', paddingBlock: 48 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div className="section-tag">
          <span>🏢</span> Co-Founder & Advisory
        </div>
        <h1
          style={{
            fontSize: 'clamp(32px, 4.5vw, 46px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-1px',
            marginBottom: 12,
          }}
        >
          Firms, Ventures & Advisory
        </h1>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 680, lineHeight: 1.6 }}>
          Leading commercial ventures, executive AI ethics advisory partnerships, and deeptech incubators
          transforming industries through principled algorithmic innovation.
        </p>
      </div>

      {/* Search & Filter */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeFilter}
        onCategoryChange={setActiveFilter}
        placeholder="Search ventures by company name, role, technology, or sector..."
      />

      {/* Firms Grid */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: C.textMuted }}>Loading ventures database...</div>
      ) : firms.length === 0 ? (
        <div
          style={{
            padding: 60,
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 16,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🏢</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text }}>No ventures found</h3>
          <p style={{ fontSize: 14, color: C.textMuted }}>Try resetting your search query.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 28 }}>
          {firms.map((firm: Firm) => (
            <div
              key={firm.id}
              className="note-card card-interactive"
              style={{
                backgroundColor: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
              }}
            >
              <div>
                {/* Firm Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: 'linear-gradient(135deg, #18181b 0%, #312e81 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: '-0.5px',
                        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)',
                      }}
                    >
                      {firm.logoText}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0, lineHeight: 1.2 }}>
                        {firm.name}
                      </h3>
                      <span style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600 }}>
                        {firm.category}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: 'rgba(99, 102, 241, 0.08)',
                      color: '#4338ca',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      padding: '4px 10px',
                      borderRadius: 100,
                    }}
                  >
                    {firm.type}
                  </span>
                </div>

                {/* Role & Tenure Banner */}
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    padding: '10px 14px',
                    borderRadius: 10,
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.text,
                    marginBottom: 16,
                    border: `1px solid ${C.borderLight}`,
                  }}
                >
                  <span style={{ color: '#1e1b4b', fontWeight: 700 }}>{firm.role}</span>
                  <span style={{ color: C.textDim, fontWeight: 500, marginLeft: 8 }}>({firm.tenure})</span>
                </div>

                {/* Tagline */}
                <p style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 10 }}>
                  "{firm.tagline}"
                </p>

                {/* Overview */}
                <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65, marginBottom: 20 }}>
                  {firm.overview}
                </p>

                {/* Impact Metrics Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 10,
                    marginBottom: 20,
                  }}
                >
                  {firm.impactMetrics.map((metric: { value: string; label: string }) => (
                    <div
                      key={metric.label}
                      style={{
                        backgroundColor: '#f8fafc',
                        border: `1px solid rgba(99, 102, 241, 0.12)`,
                        borderRadius: 10,
                        padding: '10px 12px',
                      }}
                    >
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#1e1b4b', letterSpacing: '-0.5px' }}>
                        {metric.value}
                      </div>
                      <div style={{ fontSize: 11, color: C.textDim, fontWeight: 500, marginTop: 2 }}>
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {firm.technologies.map((t: string) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        color: '#4338ca',
                        backgroundColor: 'rgba(99, 102, 241, 0.06)',
                        border: `1px solid rgba(99, 102, 241, 0.15)`,
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontWeight: 600,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 10, borderTop: `1px solid ${C.borderLight}`, paddingTop: 16 }}>
                <button
                  onClick={() => setSelectedFirm(firm)}
                  className="btn-primary"
                  style={{ flex: 1, paddingBlock: 9, fontSize: 13, textAlign: 'center', justifyContent: 'center' }}
                >
                  <span>Case Study & Architecture</span>
                  <span className="btn-arrow">→</span>
                </button>
                <a
                  href={firm.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ paddingBlock: 9, paddingInline: 14, fontSize: 13, textDecoration: 'none' }}
                >
                  <span>Visit</span>
                  <span className="btn-arrow">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Venture Case Study Modal */}
      {selectedFirm && (
        <Modal
          isOpen={Boolean(selectedFirm)}
          onClose={() => setSelectedFirm(null)}
          title={selectedFirm.name}
          subtitle={`${selectedFirm.role} · ${selectedFirm.tenure}`}
          badge={`${selectedFirm.type} · ${selectedFirm.category}`}
          maxWidth={780}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Overview */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 8 }}>
                Venture Mission & Overview
              </h4>
              <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7 }}>{selectedFirm.overview}</p>
            </div>

            {/* Case Study Section */}
            <div
              style={{
                backgroundColor: '#f7f7f7',
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: '20px 24px',
              }}
            >
              <h4
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: C.text,
                  letterSpacing: '-0.2px',
                  marginBottom: 14,
                }}
              >
                Featured Engineering & Impact Case Study
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#b45309', textTransform: 'uppercase' }}>
                    Challenge:
                  </span>
                  <p style={{ fontSize: 13, color: C.text, margin: '2px 0 0 0', lineHeight: 1.5 }}>
                    {selectedFirm.caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#404040', textTransform: 'uppercase' }}>
                    Solution & Technical Intervention:
                  </span>
                  <p style={{ fontSize: 13, color: C.text, margin: '2px 0 0 0', lineHeight: 1.5 }}>
                    {selectedFirm.caseStudy.solution}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#15803d', textTransform: 'uppercase' }}>
                    Quantifiable Result:
                  </span>
                  <p style={{ fontSize: 13, color: C.text, margin: '2px 0 0 0', lineHeight: 1.5 }}>
                    {selectedFirm.caseStudy.result}
                  </p>
                </div>
              </div>
            </div>

            {/* Impact Metrics */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 12 }}>
                Key Operational Metrics
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
                {selectedFirm.impactMetrics.map((m: { value: string; label: string }) => (
                  <div
                    key={m.label}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#ffffff',
                      border: `1px solid ${C.border}`,
                      borderRadius: 8,
                    }}
                  >
                    <div style={{ fontSize: 20, fontWeight: 800, color: C.text }}>{m.value}</div>
                    <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions footer */}
            <div
              style={{
                borderTop: `1px solid ${C.border}`,
                paddingTop: 16,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 12, color: C.textDim }}>Official Venture Portal</span>
              <a
                href={selectedFirm.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ fontSize: 13, padding: '9px 20px', textDecoration: 'none' }}
              >
                Visit {selectedFirm.name} ↗
              </a>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
