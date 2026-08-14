import React, { useState, useEffect } from 'react';
import type { PatentIP } from '../types';
import { C } from '../styles/design-tokens';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { ApiService } from '../services/api';

interface IPsViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function IPsView({ onShowToast }: IPsViewProps) {
  const [ips, setIps] = useState<PatentIP[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIP, setSelectedIP] = useState<PatentIP | null>(null);

  const categories = ['All', 'Granted', 'Published', 'Open Source Framework'];

  useEffect(() => {
    async function loadIPs() {
      setLoading(true);
      const data = await ApiService.getIPs({ status: activeFilter, search });
      setIps(data);
      setLoading(false);
    }
    loadIPs();
  }, [activeFilter, search]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    onShowToast(`Copied ${label} (${text}) to clipboard!`, 'success');
  };

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)', paddingBlock: 48 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div className="section-tag">
          <span>⚖️</span> Patents & Innovations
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
          Intellectual Properties & Patents
        </h1>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 680, lineHeight: 1.6 }}>
          Patented algorithmic architectures in bias elimination, neuromorphic clinical decision support,
          and verifiable demographic parity standards registered with the United States Patent and Trademark Office.
        </p>
      </div>

      {/* Search & Filter */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeFilter}
        onCategoryChange={setActiveFilter}
        placeholder="Search patents by patent number, claim keyword, or technology..."
      />

      {/* IPs Grid */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: C.textMuted }}>Loading IP portfolio...</div>
      ) : ips.length === 0 ? (
        <div
          style={{
            padding: 60,
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 16,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>📜</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text }}>No patents found</h3>
          <p style={{ fontSize: 14, color: C.textMuted }}>Try adjusting your search criteria.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 24 }}>
          {ips.map((ip: PatentIP) => {
            const isGranted = ip.status === 'Granted';
            return (
              <div
                key={ip.id}
                className="note-card card-interactive"
                style={{
                  backgroundColor: '#ffffff',
                  border: `1px solid ${C.border}`,
                  borderRadius: 20,
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
                }}
              >
                <div>
                  {/* Top Header Row */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: '#4338ca',
                          fontFamily: 'monospace',
                          backgroundColor: 'rgba(99, 102, 241, 0.1)',
                          padding: '4px 10px',
                          borderRadius: 8,
                          border: `1px solid rgba(99, 102, 241, 0.2)`,
                        }}
                      >
                        {ip.patentNumber}
                      </span>
                      <button
                        onClick={() => copyToClipboard(ip.patentNumber, 'Patent Number')}
                        title="Copy Patent Number"
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 13,
                          color: C.textDim,
                        }}
                      >
                        📋
                      </button>
                    </div>

                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: isGranted ? '#4338ca' : '#475569',
                        backgroundColor: isGranted ? 'rgba(99, 102, 241, 0.12)' : '#f1f5f9',
                        padding: '4px 12px',
                        borderRadius: 100,
                        border: `1px solid ${isGranted ? 'rgba(99, 102, 241, 0.3)' : C.borderLight}`,
                      }}
                    >
                      {ip.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: C.text,
                      lineHeight: 1.35,
                      letterSpacing: '-0.3px',
                      marginBottom: 10,
                    }}
                  >
                    {ip.title}
                  </h3>

                  {/* Metadata line */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 12,
                      fontSize: 12,
                      color: C.textDim,
                      fontWeight: 500,
                      marginBottom: 16,
                    }}
                  >
                    <span>🏛 {ip.jurisdiction}</span>
                    <span>•</span>
                    <span>Filing: {ip.filingDate}</span>
                    {ip.grantDate && (
                      <>
                        <span>•</span>
                        <span style={{ color: '#4f46e5', fontWeight: 700 }}>Grant: {ip.grantDate}</span>
                      </>
                    )}
                  </div>

                  {/* Abstract */}
                  <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65, marginBottom: 18 }}>
                    {ip.abstract}
                  </p>

                  {/* Significance Block */}
                  <div
                    style={{
                      backgroundColor: '#f8fafc',
                      borderLeft: '3px solid #6366f1',
                      padding: '10px 14px',
                      borderRadius: '0 8px 8px 0',
                      marginBottom: 18,
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#4f46e5', textTransform: 'uppercase' }}>
                      Commercial & Societal Significance
                    </span>
                    <p style={{ fontSize: 12, color: C.text, margin: '4px 0 0 0', lineHeight: 1.5 }}>
                      {ip.significance}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                    {ip.technologies.map((t: string) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: '#4338ca',
                          backgroundColor: 'rgba(99, 102, 241, 0.08)',
                          border: `1px solid rgba(99, 102, 241, 0.15)`,
                          padding: '3px 8px',
                          borderRadius: 6,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div style={{ display: 'flex', gap: 10, borderTop: `1px solid ${C.borderLight}`, paddingTop: 16 }}>
                  <button
                    onClick={() => setSelectedIP(ip)}
                    className="btn-primary"
                    style={{ flex: 1, paddingBlock: 9, fontSize: 13, textAlign: 'center', justifyContent: 'center' }}
                  >
                    <span>Inspect Claims & Architecture</span>
                    <span className="btn-arrow">→</span>
                  </button>
                  <button
                    onClick={() => onShowToast(`Official USPTO filing doc for ${ip.patentNumber} opened!`, 'success')}
                    className="btn-secondary"
                    style={{ paddingBlock: 9, paddingInline: 14, fontSize: 13 }}
                  >
                    <span>Gazette PDF</span>
                    <span className="btn-arrow">📄</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Patent Claims Inspector Modal */}
      {selectedIP && (
        <Modal
          isOpen={Boolean(selectedIP)}
          onClose={() => setSelectedIP(null)}
          title={selectedIP.title}
          subtitle={`${selectedIP.patentNumber} · ${selectedIP.jurisdiction}`}
          badge={`${selectedIP.status} · ${selectedIP.category}`}
          maxWidth={800}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Meta Information Bar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 12,
                padding: '14px 18px',
                backgroundColor: '#f7f7f7',
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                fontSize: 12,
              }}
            >
              <div>
                <span style={{ color: C.textDim, display: 'block' }}>Primary Inventor:</span>
                <strong style={{ color: C.text }}>{selectedIP.inventors.join(', ')}</strong>
              </div>
              <div>
                <span style={{ color: C.textDim, display: 'block' }}>Assignee / Owner:</span>
                <strong style={{ color: C.text }}>{selectedIP.assignee}</strong>
              </div>
              <div>
                <span style={{ color: C.textDim, display: 'block' }}>Filing Date:</span>
                <strong style={{ color: C.text }}>{selectedIP.filingDate}</strong>
              </div>
              <div>
                <span style={{ color: C.textDim, display: 'block' }}>Citations Count:</span>
                <strong style={{ color: C.text }}>{selectedIP.citationsCount} Citations</strong>
              </div>
            </div>

            {/* Abstract */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 8 }}>
                Technical Specification Abstract
              </h4>
              <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7 }}>{selectedIP.abstract}</p>
            </div>

            {/* Core Patent Claims */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 12 }}>
                Key Granted / Published Claims
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {selectedIP.keyClaims.map((claim: string, idx: number) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#ffffff',
                      border: `1px solid ${C.border}`,
                      borderRadius: 8,
                      display: 'flex',
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: '#ffffff',
                        backgroundColor: '#262626',
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <p style={{ fontSize: 13, color: C.text, margin: 0, lineHeight: 1.6 }}>{claim}</p>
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
                gap: 12,
              }}
            >
              <button
                onClick={() => copyToClipboard(selectedIP.patentNumber, 'Patent Number')}
                className="btn-secondary"
                style={{ fontSize: 13, padding: '9px 16px' }}
              >
                Copy Patent ID 📋
              </button>
              <button
                onClick={() => onShowToast(`Full patent document (${selectedIP.patentNumber}) downloaded!`, 'success')}
                className="btn-primary"
                style={{ fontSize: 13, padding: '9px 18px' }}
              >
                Download USPTO PDF 📥
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
