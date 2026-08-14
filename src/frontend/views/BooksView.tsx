import React, { useState, useEffect } from 'react';
import type { Book } from '../types';
import { C } from '../styles/design-tokens';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { ApiService } from '../services/api';

interface BooksViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function BooksView({ onShowToast }: BooksViewProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const categories = ['All', 'AI Ethics', 'Machine Learning', 'Computational Neurology'];

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      const data = await ApiService.getBooks({ category: activeCategory, search });
      setBooks(data);
      setLoading(false);
    }
    loadBooks();
  }, [activeCategory, search]);

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)', paddingBlock: 48 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div className="section-tag">
          <span>📚</span> Author & Researcher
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
          Published Books & Monographs
        </h1>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.6 }}>
          Comprehensive volumes synthesizing mathematical optimization, biological neurology, algorithmic
          fairness, and human-centered leadership in the artificial intelligence era.
        </p>
      </div>

      {/* Search & Category Filter */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        placeholder="Search books by title, chapter topic, or keyword..."
      />

      {/* Books Grid */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: C.textMuted }}>Loading books database...</div>
      ) : books.length === 0 ? (
        <div
          style={{
            padding: 60,
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 16,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text }}>No books found</h3>
          <p style={{ fontSize: 14, color: C.textMuted }}>Try clearing your search query or selecting "All".</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 28 }}>
          {books.map((book: Book) => (
            <div
              key={book.id}
              className="note-card card-interactive"
              style={{
                backgroundColor: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              }}
            >
              {/* Stylized Book Showcase Banner */}
              <div
                className="showcase-image-wrapper"
                style={{
                  borderRadius: '20px 20px 0 0',
                  border: 'none',
                  borderBottom: `1px solid ${C.border}`,
                  margin: 0,
                }}
              >
                <div
                  className="showcase-image-inner"
                  style={{
                    background: 'linear-gradient(135deg, #18181b 0%, #27272a 50%, #312e81 100%)',
                    padding: '28px 24px',
                    color: '#ffffff',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Book spine line aesthetic */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 6,
                      background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.8), rgba(255,255,255,0.4))',
                    }}
                  />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        backgroundColor: 'rgba(99, 102, 241, 0.35)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        padding: '4px 10px',
                        borderRadius: 100,
                      }}
                    >
                      {book.category}
                    </span>
                    <span style={{ fontSize: 12, color: '#e0e7ff', fontWeight: 600 }}>
                      {book.year} · {book.publisher}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#ffffff',
                      letterSpacing: '-0.4px',
                      lineHeight: 1.25,
                      marginBottom: 6,
                    }}
                  >
                    {book.title}
                  </h3>
                  <p style={{ fontSize: 13, color: '#c7d2fe', lineHeight: 1.4, margin: 0, fontStyle: 'italic' }}>
                    {book.subtitle}
                  </p>
                </div>
              </div>

              {/* Book Details Body */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
                    {book.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      fontSize: 12,
                      color: C.textDim,
                      fontWeight: 500,
                      marginBottom: 20,
                      paddingBottom: 16,
                      borderBottom: `1px solid ${C.borderLight}`,
                    }}
                  >
                    <span>📖 {book.pages} Pages</span>
                    <span>•</span>
                    <span>ISBN: {book.isbn || 'Forthcoming'}</span>
                    <span>•</span>
                    <span>{book.chapters.length} Chapters</span>
                  </div>

                  {/* Top Endorsement Preview */}
                  {book.endorsements.length > 0 && (
                    <div
                      style={{
                        backgroundColor: '#f8fafc',
                        borderLeft: '3px solid #6366f1',
                        padding: '12px 14px',
                        borderRadius: '0 10px 10px 0',
                        marginBottom: 20,
                      }}
                    >
                      <p style={{ fontSize: 12, color: C.text, fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                        "{book.endorsements[0].quote}"
                      </p>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#4f46e5', display: 'block', marginTop: 4 }}>
                        — {book.endorsements[0].author}, {book.endorsements[0].title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
                  <button
                    onClick={() => setSelectedBook(book)}
                    className="btn-primary"
                    style={{ flex: 1, paddingBlock: 10, fontSize: 13, textAlign: 'center', justifyContent: 'center' }}
                  >
                    <span>Chapter Breakdown & Details</span>
                    <span className="btn-arrow">→</span>
                  </button>

                  <button
                    onClick={() => {
                      onShowToast(`Sample excerpt for "${book.title}" ready to read!`, 'success');
                      setSelectedBook(book);
                    }}
                    className="btn-secondary"
                    style={{ paddingBlock: 10, paddingInline: 16, fontSize: 13 }}
                  >
                    <span>Sample PDF</span>
                    <span className="btn-arrow">↗</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <Modal
          isOpen={Boolean(selectedBook)}
          onClose={() => setSelectedBook(null)}
          title={selectedBook.title}
          subtitle={selectedBook.subtitle}
          badge={`${selectedBook.category} · ${selectedBook.year} · ${selectedBook.publisher}`}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Overview */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 8 }}>
                Book Overview
              </h4>
              <p style={{ fontSize: 15, color: C.text, lineHeight: 1.7 }}>{selectedBook.description}</p>
            </div>

            {/* Chapters Breakdown */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 12 }}>
                Chapter Index & Syllabus
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {selectedBook.chapters.map((ch: { number: number; title: string; summary: string }) => (
                  <div
                    key={ch.number}
                    style={{
                      padding: '14px 16px',
                      backgroundColor: '#fafafa',
                      border: `1px solid ${C.border}`,
                      borderRadius: 10,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          color: '#ffffff',
                          backgroundColor: '#1a1a1a',
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {ch.number}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{ch.title}</span>
                    </div>
                    <p style={{ fontSize: 13, color: C.textMuted, margin: 0, paddingLeft: 34, lineHeight: 1.5 }}>
                      {ch.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Endorsements */}
            {selectedBook.endorsements.length > 0 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.textDim, marginBottom: 12 }}>
                  Academic & Industry Endorsements
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {selectedBook.endorsements.map((end: { quote: string; author: string; title: string }, idx: number) => (
                    <div
                      key={idx}
                      style={{
                        padding: '14px 18px',
                        backgroundColor: '#f7f7f7',
                        borderLeft: '4px solid #1a1a1a',
                        borderRadius: '0 8px 8px 0',
                      }}
                    >
                      <p style={{ fontSize: 13, fontStyle: 'italic', color: C.text, marginBottom: 6 }}>"{end.quote}"</p>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#404040' }}>
                        {end.author} — <span style={{ fontWeight: 400, color: C.textMuted }}>{end.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Purchase / Acquisition Links */}
            <div
              style={{
                borderTop: `1px solid ${C.border}`,
                paddingTop: 20,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.textDim, textTransform: 'uppercase' }}>
                  Available Formats
                </div>
                <div style={{ fontSize: 13, color: C.text, marginTop: 2 }}>
                  Hardcover · Digital EPUB · Academic Library
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {selectedBook.purchaseLinks.map((link: { label: string; url: string; platform: string }) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ fontSize: 13, padding: '10px 18px', textDecoration: 'none' }}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
