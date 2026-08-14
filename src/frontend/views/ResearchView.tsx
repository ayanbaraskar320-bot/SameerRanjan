import React, { useState, useEffect } from 'react';
import type { ResearchPaper } from '../types';
import { C } from '../styles/design-tokens';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { ApiService } from '../services/api';

interface ResearchViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function ResearchView({ onShowToast }: ResearchViewProps) {
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTopic, setActiveTopic] = useState('All');
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);

  const topics = [
    'All',
    'Computational Neurology',
    'Fair ML & Bias Elimination',
    'Clinical AI',
    'Neural Systems',
  ];

  useEffect(() => {
    async function loadResearch() {
      setLoading(true);
      const data = await ApiService.getResearch({ topic: activeTopic, search });
      setPapers(data);
      setLoading(false);
    }
    loadResearch();
  }, [activeTopic, search]);

  const copyBibtex = (bibtex: string, title: string) => {
    navigator.clipboard?.writeText(bibtex);
    onShowToast(`BibTeX citation for "${title.substring(0, 30)}..." copied!`, 'success');
  };

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)', paddingBlock: 48 }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div className="section-tag">
          <span>🔬</span> Doctoral & Lab Research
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
          Scientific Publications & Research
        </h1>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 680, lineHeight: 1.6 }}>
          Peer-reviewed journal papers, conference proceedings, and doctoral investigations at the frontier
          of Computational Neurology, synaptic learning dynamics, and provable algorithmic debiasing.
        </p>
      </div>

      {/* Citations Metric Highlight Banner */}
      <div
        className="note-card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 26px',
          backgroundColor: '#ffffff',
          border: `1px solid rgba(99, 102, 241, 0.25)`,
          borderRadius: 18,
          marginBottom: 32,
          boxShadow: '0 4px 16px rgba(99, 102, 241, 0.08)',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            🎓
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.text }}>
              420+ Academic Citations · h-index 12
            </div>
            <div style={{ fontSize: 12, color: C.textMuted }}>
              Indexed in IEEE Xplore, Springer Nature, NeurIPS, and Google Scholar
            </div>
          </div>
        </div>

        <a
          href="https://scholar.google.com"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ fontSize: 12, padding: '9px 18px', textDecoration: 'none' }}
        >
          <span>View Scholar Profile</span>
          <span className="btn-arrow">↗</span>
        </a>
      </div>

      {/* Search & Topic Filters */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        categories={topics}
        activeCategory={activeTopic}
        onCategoryChange={setActiveTopic}
        placeholder="Search publications by keyword, author, venue, or DOI..."
      />

      {/* Publications List */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: C.textMuted }}>Loading research papers...</div>
      ) : papers.length === 0 ? (
        <div
          style={{
            padding: 60,
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 16,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text }}>No publications found</h3>
          <p style={{ fontSize: 14, color: C.textMuted }}>Try adjusting your topic filter or search query.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {papers.map((paper: ResearchPaper) => (
            <div
              key={paper.id}
              className="note-card card-interactive"
              style={{
                backgroundColor: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
              }}
            >
              {/* Top Row: Type & Venue */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      color: '#4338ca',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      padding: '4px 12px',
                      borderRadius: 100,
                    }}
                  >
                    {paper.type}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#404040' }}>
                    {paper.venue} ({paper.year})
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 12, color: '#4f46e5', fontWeight: 700 }}>
                    ★ {paper.citationCount} Citations
                  </span>
                  {paper.doi && (
                    <span style={{ fontSize: 11, color: C.textDim, fontFamily: 'monospace' }}>
                      DOI: {paper.doi}
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: C.text,
                  lineHeight: 1.35,
                  letterSpacing: '-0.3px',
                  margin: 0,
                }}
              >
                {paper.title}
              </h3>

              {/* Authors List */}
              <div style={{ fontSize: 13, color: C.textDim, fontWeight: 500 }}>
                {paper.authors.map((author: string, i: number) => (
                  <span key={author}>
                    {author.includes('Sameer Ranjan') ? (
                      <strong style={{ color: '#4338ca', textDecoration: 'underline' }}>{author}</strong>
                    ) : (
                      author
                    )}
                    {i < paper.authors.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>

              {/* Abstract */}
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>
                {paper.abstract}
              </p>

              {/* Tags & Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                  borderTop: `1px solid ${C.borderLight}`,
                  paddingTop: 16,
                  marginTop: 4,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {paper.tags.map((t: string) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        color: '#4338ca',
                        backgroundColor: 'rgba(99, 102, 241, 0.08)',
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

                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => copyBibtex(paper.bibtex, paper.title)}
                    className="btn-secondary"
                    style={{ fontSize: 12, padding: '8px 14px' }}
                  >
                    <span>Copy BibTeX</span>
                    <span className="btn-arrow">📋</span>
                  </button>
                  <button
                    onClick={() => setSelectedPaper(paper)}
                    className="btn-primary"
                    style={{ fontSize: 12, padding: '8px 18px' }}
                  >
                    <span>Read Methodology & Findings</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Research Paper Detail Modal */}
      {selectedPaper && (
        <Modal
          isOpen={Boolean(selectedPaper)}
          onClose={() => setSelectedPaper(null)}
          title={selectedPaper.title}
          subtitle={`${selectedPaper.venue} · ${selectedPaper.year}`}
          badge={`${selectedPaper.type} · ${selectedPaper.topic}`}
          maxWidth={820}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Authors */}
            <div>
              <span style={{ fontSize: 12, fontWeight: 700, color: C.textDim, textTransform: 'uppercase' }}>
                Authors:
              </span>
              <div style={{ fontSize: 14, color: C.text, fontWeight: 600, marginTop: 2 }}>
                {selectedPaper.authors.join(' · ')}
              </div>
            </div>

            {/* Abstract */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 8 }}>
                Full Scientific Abstract
              </h4>
              <p style={{ fontSize: 14, color: C.text, lineHeight: 1.75 }}>{selectedPaper.abstract}</p>
            </div>

            {/* Methodology */}
            <div
              style={{
                backgroundColor: '#f7f7f7',
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                padding: '16px 20px',
              }}
            >
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 6 }}>
                Experimental Methodology & Architecture
              </h4>
              <p style={{ fontSize: 14, color: C.text, margin: 0, lineHeight: 1.65 }}>
                {selectedPaper.methodology}
              </p>
            </div>

            {/* Key Findings */}
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 10 }}>
                Key Empirical Discoveries
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedPaper.keyFindings.map((finding: string, idx: number) => (
                  <li key={idx} style={{ fontSize: 14, color: C.text, lineHeight: 1.6 }}>
                    {finding}
                  </li>
                ))}
              </ul>
            </div>

            {/* BibTeX citation box */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.textDim, textTransform: 'uppercase' }}>
                  BibTeX Entry
                </span>
                <button
                  onClick={() => copyBibtex(selectedPaper.bibtex, selectedPaper.title)}
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#1a1a1a',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Copy BibTeX
                </button>
              </div>
              <pre
                style={{
                  backgroundColor: '#1e293b',
                  color: '#e2e8f0',
                  padding: '14px 18px',
                  borderRadius: 8,
                  fontSize: 12,
                  lineHeight: 1.5,
                  overflowX: 'auto',
                  fontFamily: 'monospace',
                  margin: 0,
                }}
              >
                {selectedPaper.bibtex}
              </pre>
            </div>

            {/* Footer */}
            <div
              style={{
                borderTop: `1px solid ${C.border}`,
                paddingTop: 16,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 12, color: C.textDim }}>
                Indexed in Academic Databases with Full Text Rights
              </span>
              <button
                onClick={() => onShowToast(`Full preprint manuscript for "${selectedPaper.title.substring(0, 24)}..." downloaded!`, 'success')}
                className="btn-primary"
                style={{ fontSize: 13, padding: '9px 18px' }}
              >
                Download PDF Preprint 📄
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
