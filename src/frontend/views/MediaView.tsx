import React, { useState, useEffect } from 'react';
import type { MediaItem } from '../types';
import { C } from '../styles/design-tokens';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { ApiService } from '../services/api';

interface MediaViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function MediaView({ onShowToast }: MediaViewProps) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTimestamp, setActiveTimestamp] = useState<string | null>(null);

  const categories = ['All', 'Keynote', 'Podcast', 'Guest Lecture', 'Panel', 'Fireside Chat'];

  useEffect(() => {
    async function loadMedia() {
      setLoading(true);
      const data = await ApiService.getMedia({ type: activeType, search });
      setMediaItems(data);
      setLoading(false);
    }
    loadMedia();
  }, [activeType, search]);

  const handleOpenMedia = (item: MediaItem) => {
    setSelectedMedia(item);
    setIsPlaying(true);
    setActiveTimestamp(item.keyTimestamps[0]?.time || null);
  };

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)', paddingBlock: 48 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div className="section-tag">
          <span>🎥</span> Keynotes & Broadcasts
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
          Media Recordings & Keynotes
        </h1>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.6 }}>
          Watch keynote addresses, guest lectures at MIT Media Lab, podcast dialogues, and panel sessions
          on ethical AI, computational neurology, and algorithmic equity.
        </p>
      </div>

      {/* Search & Filter */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeType}
        onCategoryChange={setActiveType}
        placeholder="Search recordings by event, topic, speaker notes..."
      />

      {/* Media Grid */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center', color: C.textMuted }}>Loading media database...</div>
      ) : mediaItems.length === 0 ? (
        <div
          style={{
            padding: 60,
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 16,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text }}>No recordings found</h3>
          <p style={{ fontSize: 14, color: C.textMuted }}>Try adjusting your filters or search keywords.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 24 }}>
          {mediaItems.map((item: MediaItem) => (
            <div
              key={item.id}
              className="note-card card-interactive"
              style={{
                backgroundColor: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Media Preview Card Header / Showcase */}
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
                      background: 'linear-gradient(135deg, #18181b 0%, #312e81 60%, #4338ca 100%)',
                      padding: '24px 20px',
                      color: '#ffffff',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: 140,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          backgroundColor: item.type === 'Keynote' ? 'rgba(99, 102, 241, 0.4)' : 'rgba(255,255,255,0.18)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          padding: '4px 10px',
                          borderRadius: 100,
                        }}
                      >
                        {item.type}
                      </span>
                      <span style={{ fontSize: 12, color: '#e0e7ff', fontWeight: 600 }}>⏱ {item.duration}</span>
                    </div>

                    <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: '50%',
                          backgroundColor: '#ffffff',
                          color: '#4338ca',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 14,
                          fontWeight: 800,
                          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                        }}
                      >
                        ▶
                      </div>
                      <span style={{ fontSize: 13, color: '#e0e7ff', fontWeight: 600 }}>
                        {item.event} · {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details Body */}
                <div style={{ padding: '22px 24px' }}>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: C.text,
                      lineHeight: 1.35,
                      marginBottom: 10,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65, marginBottom: 16 }}>
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {item.tags.map((t: string) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          color: '#4338ca',
                          backgroundColor: 'rgba(99, 102, 241, 0.08)',
                          border: `1px solid rgba(99, 102, 241, 0.18)`,
                          padding: '3px 9px',
                          borderRadius: 6,
                          fontWeight: 600,
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div style={{ padding: '0 24px 20px', display: 'flex', gap: 10 }}>
                <button
                  onClick={() => handleOpenMedia(item)}
                  className="btn-primary"
                  style={{ flex: 1, paddingBlock: 10, fontSize: 13, textAlign: 'center', justifyContent: 'center' }}
                >
                  <span>Play & View Transcript</span>
                  <span className="btn-arrow">→</span>
                </button>
                <button
                  onClick={() => onShowToast(`Slide deck for "${item.event}" downloaded!`, 'success')}
                  className="btn-secondary"
                  style={{ paddingBlock: 10, paddingInline: 14, fontSize: 13 }}
                  title="Download Slides"
                >
                  <span>Slides</span>
                  <span className="btn-arrow">📥</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Media Modal Player */}
      {selectedMedia && (
        <Modal
          isOpen={Boolean(selectedMedia)}
          onClose={() => {
            setSelectedMedia(null);
            setIsPlaying(false);
          }}
          title={selectedMedia.title}
          subtitle={`${selectedMedia.event} · ${selectedMedia.location} · ${selectedMedia.date}`}
          badge={`${selectedMedia.type} · ${selectedMedia.duration}`}
          maxWidth={820}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Simulated Media Player Container */}
            <div
              style={{
                borderRadius: 14,
                backgroundColor: '#111827',
                padding: '28px 24px',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 220,
                boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#9ca3af', fontWeight: 600 }}>
                  HD 1080p Stream · Stereo Audio
                </span>
                <span
                  style={{
                    fontSize: 11,
                    backgroundColor: '#ef4444',
                    color: '#ffffff',
                    padding: '2px 8px',
                    borderRadius: 4,
                    fontWeight: 700,
                  }}
                >
                  {isPlaying ? 'PLAYING' : 'PAUSED'}
                </span>
              </div>

              {/* Center Play Graphic */}
              <div style={{ textAlign: 'center', marginBlock: 24 }}>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    color: '#111827',
                    border: 'none',
                    fontSize: 24,
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(255,255,255,0.4)',
                    transition: 'transform 0.15s',
                  }}
                  className="hover:scale-110"
                >
                  {isPlaying ? '❚❚' : '▶'}
                </button>
                <div style={{ fontSize: 13, color: '#d1d5db', marginTop: 10 }}>
                  {activeTimestamp ? `Active Timestamp: ${activeTimestamp}` : 'Session ready'}
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div
                  style={{
                    height: 5,
                    backgroundColor: '#374151',
                    borderRadius: 3,
                    overflow: 'hidden',
                    marginBottom: 8,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ width: isPlaying ? '65%' : '20%', height: '100%', backgroundColor: '#f97316' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9ca3af' }}>
                  <span>{activeTimestamp || '00:00'}</span>
                  <span>{selectedMedia.duration}</span>
                </div>
              </div>
            </div>

            {/* Interactive Timestamps / Chapters */}
            <div>
              <h4
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: C.textDim,
                  marginBottom: 10,
                }}
              >
                Key Timestamps & Discussion Topics (Click to Jump)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedMedia.keyTimestamps.map((ts: { time: string; topic: string }) => {
                  const isCur = activeTimestamp === ts.time;
                  return (
                    <div
                      key={ts.time}
                      onClick={() => {
                        setActiveTimestamp(ts.time);
                        setIsPlaying(true);
                        onShowToast(`Jumped to ${ts.time}: "${ts.topic}"`, 'info');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '10px 14px',
                        borderRadius: 8,
                        backgroundColor: isCur ? '#f7f7f7' : '#ffffff',
                        border: `1px solid ${isCur ? '#1a1a1a' : C.border}`,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          backgroundColor: isCur ? '#1a1a1a' : '#efefef',
                          color: isCur ? '#ffffff' : '#404040',
                          padding: '3px 8px',
                          borderRadius: 4,
                          fontFamily: 'monospace',
                        }}
                      >
                        {ts.time}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{ts.topic}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Takeaways */}
            <div>
              <h4
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: C.textDim,
                  marginBottom: 10,
                }}
              >
                Key Takeaways & Core Insights
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedMedia.keyTakeaways.map((takeaway: string, idx: number) => (
                  <li key={idx} style={{ fontSize: 14, color: C.text, lineHeight: 1.6 }}>
                    {takeaway}
                  </li>
                ))}
              </ul>
            </div>

            {/* Slide Deck Download Footer */}
            <div
              style={{
                borderTop: `1px solid ${C.border}`,
                paddingTop: 16,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 13, color: C.textMuted }}>Full transcript and slide notes available.</span>
              <button
                onClick={() => onShowToast('Presentation slides & notes PDF downloaded!', 'success')}
                className="btn-primary"
                style={{ fontSize: 13, padding: '9px 18px' }}
              >
                Download Deck (PDF) 📥
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
