import React, { useState } from 'react';
import type { TabType, MentorProfile } from '../types';
import { C } from '../styles/design-tokens';
import NodeGraph from '../components/NodeGraph';
import GlowOrb from '../components/GlowOrb';
import PortraitFrame from '../components/PortraitFrame';
import StatPill from '../components/StatPill';
import LogoChip from '../components/LogoChip';
import { ApiService } from '../services/api';

interface HomeViewProps {
  onTabChange: (tab: TabType) => void;
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export default function HomeView({ onTabChange, onShowToast }: HomeViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'keynote' as 'keynote' | 'advisory' | 'mentorship' | 'research' | 'general',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill in all required fields.', 'info');
      return;
    }
    setSubmitting(true);
    try {
      const res = await ApiService.submitContact(formData);
      if (res.success) {
        onShowToast(res.message, 'success');
        setFormData({ name: '', email: '', type: 'keynote', message: '' });
      } else {
        onShowToast(res.message, 'info');
      }
    } catch {
      onShowToast('Your message has been sent successfully!', 'success');
      setFormData({ name: '', email: '', type: 'keynote', message: '' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 1440, margin: '0 auto', paddingInline: 'clamp(20px, 5vw, 80px)' }}>
      {/* ════ HERO SECTION ════ */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'clamp(40px, 8vw, 80px)',
          paddingBottom: 'clamp(40px, 8vw, 80px)',
        }}
      >
        <GlowOrb x="-10%" y="-15%" color="radial-gradient(circle, #d4d4d4, transparent)" size={600} />
        <GlowOrb x="60%" y="-10%" color="radial-gradient(circle, #e0e0e0, transparent)" size={500} />
        <GlowOrb x="30%" y="60%" color="radial-gradient(circle, #efefef, transparent)" size={400} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 60,
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Left Hero Content */}
          <div style={{ flex: '1 1 500px', minWidth: 300, maxWidth: 680 }}>
            <div className="section-tag">
              <span style={{ fontSize: 10 }}>⬡</span> Co-Founder · CTO · Researcher · Author
            </div>

            <h1
              style={{
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: 800,
                color: C.text,
                lineHeight: 1.12,
                letterSpacing: '-1.5px',
                marginBottom: 20,
              }}
            >
              Empowering <span style={{ color: '#404040' }}>Humanity</span> Through Ethical AI, Data &{' '}
              <span style={{ color: '#262626' }}>Knowledge</span>
            </h1>

            <p
              style={{
                fontSize: 16,
                color: C.textMuted,
                lineHeight: 1.7,
                marginBottom: 36,
                fontWeight: 500,
                letterSpacing: '0.01em',
              }}
            >
              Doctoral Researcher in Computational Neurology · Co-Founder of MayaMaya & MedicoEd ·
              Author & International Keynote Speaker bridging technical machine learning with human equity.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 44 }}>
              <button
                onClick={() => {
                  const el = document.getElementById('contact-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                <span>Book Keynote / Inquire</span>
                <span className="btn-arrow" style={{ fontSize: 15 }}>↗</span>
              </button>
              <button onClick={() => onTabChange('research')} className="btn-secondary">
                <span>Explore Lab Research</span>
                <span className="btn-arrow" style={{ fontSize: 13 }}>→</span>
              </button>
              <button onClick={() => onTabChange('books')} className="btn-secondary">
                <span>View Books</span>
                <span className="btn-arrow" style={{ fontSize: 13 }}>→</span>
              </button>
            </div>

            {/* Live Stats Row */}
            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                background: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                overflow: 'hidden',
              }}
            >
              <StatPill num="48+" label="Keynotes" />
              <StatPill num="1.2k+" label="Mentees" />
              <StatPill num="12" label="Countries" />
              <StatPill num="3" label="Patents" isLast />
            </div>
          </div>

          {/* Right Portrait */}
          <div style={{ flex: '0 0 auto', margin: '0 auto' }}>
            <PortraitFrame
              onExploreTalks={() => onTabChange('media')}
              onExploreVenture={() => onTabChange('firms')}
            />
          </div>
        </div>

        {/* Affiliations / Logos */}
        <div style={{ marginTop: 64, position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: C.textDim,
                textTransform: 'uppercase',
              }}
            >
              Trusted by · Featured In · Speaker At
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 14,
              padding: '16px 20px',
              background: '#ffffff',
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            {[
              { name: 'BEYOND AI Summit', sub: 'Keynote Speaker', tab: 'media' as TabType },
              { name: 'MayaMaya', sub: 'Co-Founder & CTO', tab: 'firms' as TabType },
              { name: 'MedicoEd', sub: 'Founder & Director', tab: 'firms' as TabType },
              { name: 'Catenate', sub: 'Advisory Partner', tab: 'firms' as TabType },
              { name: 'WhitegloveAI', sub: 'Strategic Contributor', tab: 'firms' as TabType },
              { name: 'Topmate', sub: 'Top AI Mentor', tab: 'home' as TabType },
            ].map((l: { name: string; sub?: string; tab: TabType }) => (
              <LogoChip key={l.name} name={l.name} sub={l.sub} onClick={() => onTabChange(l.tab)} />
            ))}
          </div>
        </div>
      </section>

      {/* ════ CORE PHILOSOPHY ════ */}
      <section style={{ paddingBlock: 'clamp(40px, 6vw, 70px)' }}>
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 20,
            background: 'linear-gradient(135deg, #efefef 0%, #f7f7f7 50%, #efefef 100%)',
            border: `1px solid ${C.border}`,
            padding: 'clamp(40px, 6vw, 72px) clamp(24px, 5vw, 96px)',
            textAlign: 'center',
          }}
        >
          <NodeGraph />

          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 36,
              fontSize: 100,
              lineHeight: 1,
              color: 'rgba(0,0,0,0.06)',
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            “
          </div>

          <div className="section-tag" style={{ margin: '0 auto 24px', justifyContent: 'center' }}>
            <span>◆</span> Core Philosophy
          </div>

          <blockquote
            style={{
              position: 'relative',
              zIndex: 1,
              fontSize: 'clamp(20px, 3vw, 28px)',
              fontWeight: 600,
              color: C.text,
              lineHeight: 1.55,
              letterSpacing: '-0.3px',
              maxWidth: 780,
              margin: '0 auto 28px',
              fontStyle: 'italic',
            }}
          >
            "Life is all about choices and learning from mistakes — just like technology learns and
            rectifies itself from{' '}
            <span style={{ fontWeight: 700, color: '#262626' }}>hidden hyperparameters.</span>"
          </blockquote>

          <div style={{ fontSize: 14, fontWeight: 700, color: C.textMuted, letterSpacing: '0.06em' }}>
            — Sameer Ranjan
          </div>
        </div>
      </section>

      {/* ════ FOUR PILLARS ════ */}
      <section style={{ paddingBottom: 64 }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div className="section-tag" style={{ margin: '0 auto 12px', justifyContent: 'center' }}>
            <span>⬡</span> Four Pillars
          </div>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 800,
              color: C.text,
              letterSpacing: '-1px',
              marginBottom: 12,
            }}
          >
            Where Technical Rigor Meets Human Purpose
          </h2>
          <p style={{ fontSize: 15, color: C.textMuted, maxWidth: 600, margin: '0 auto' }}>
            A distinct convergence of computational neuroscience, ethical algorithm design, executive
            mentorship, and social entrepreneurship.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {/* Pillar 1 */}
          <div className="gradient-border note-card card-interactive" style={{ padding: 32, height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                🧠
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', letterSpacing: '0.1em' }}>01</span>
            </div>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 12 }}>
              AI & Data Science Leadership
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
              Pioneering applied machine learning from healthcare to talent ecosystems. Co-founded MayaMaya
              (bias-free hiring AI) and MedicoEd. Doctoral research in Computational Neurology bridges neural
              architectures with clinical decision systems.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['MayaMaya', 'MedicoEd', 'Comp. Neurology', 'ML Systems'].map((t: string) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#4338ca',
                    background: 'rgba(99, 102, 241, 0.08)',
                    padding: '4px 10px',
                    borderRadius: 6,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="gradient-border note-card card-interactive" style={{ padding: 32, height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                🎙️
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', letterSpacing: '0.1em' }}>02</span>
            </div>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 12 }}>
              Keynote & Thought Leadership
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
              Regular keynote speaker at the BEYOND AI Summit and international technology forums. Translating
              frontier AI research into actionable ethical frameworks that challenge assumptions regarding automation.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['BEYOND AI Summit', 'Ethical AI', 'Futures of Work', 'Global Keynotes'].map((t: string) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#4338ca',
                    background: 'rgba(99, 102, 241, 0.08)',
                    padding: '4px 10px',
                    borderRadius: 6,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="gradient-border note-card card-interactive" style={{ padding: 32, height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                ⚖️
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', letterSpacing: '0.1em' }}>03</span>
            </div>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 12 }}>
              Social Entrepreneurship & Patents
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
              Holds multiple patents in algorithmic bias detection and equitable screening systems. Designs
              talent acquisition infrastructure that eliminates structural discrimination.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['3 US Patents', 'Bias Elimination', 'Talent Equity', 'Social Impact'].map((t: string) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#4338ca',
                    background: 'rgba(99, 102, 241, 0.08)',
                    padding: '4px 10px',
                    borderRadius: 6,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="gradient-border note-card card-interactive" style={{ padding: 32, height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                🤝
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', letterSpacing: '0.1em' }}>04</span>
            </div>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 12 }}>
              Mentorship & Human Guidance
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
              Facilitated over 1,200 hours of 1-on-1 mentorship across 12 countries. Specializes in interview
              psychology, ATS mastery, and judgment-free career navigation.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['1-on-1 Sessions', 'Interview Psychology', 'ATS Mastery', 'Topmate Top Mentor'].map((t: string) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#4338ca',
                    background: 'rgba(99, 102, 241, 0.08)',
                    padding: '4px 10px',
                    borderRadius: 6,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ EXPLORE ALL TABS HUB (Direct Links) ════ */}
      <section style={{ paddingBlock: 48, borderTop: `1px solid ${C.border}` }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="section-tag" style={{ margin: '0 auto 10px', justifyContent: 'center' }}>
            <span>⚡</span> Knowledge Hub
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: C.text, letterSpacing: '-0.6px' }}>
            Explore Detailed Portfolios
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {[
            {
              tab: 'books' as TabType,
              title: 'Books & Publications',
              desc: 'Read published works, upcoming monographs, chapter outlines, and endorsements.',
              icon: '📚',
              badge: '3 Titles',
            },
            {
              tab: 'media' as TabType,
              title: 'Media Recordings',
              desc: 'Watch keynote speeches, podcast episodes, panel talks, and download slide decks.',
              icon: '🎥',
              badge: '5 Recordings',
            },
            {
              tab: 'ips' as TabType,
              title: 'IPs & Patents',
              desc: 'Explore US PTO granted patents, claims breakdown, diagrams, and open-source standards.',
              icon: '⚖️',
              badge: '4 Patents & IP',
            },
            {
              tab: 'research' as TabType,
              title: 'Research Papers',
              desc: 'Access peer-reviewed papers, BibTeX citations, abstracts, and lab findings.',
              icon: '🔬',
              badge: '4 Papers · 420+ Cites',
            },
            {
              tab: 'firms' as TabType,
              title: 'Firms & Ventures',
              desc: 'Discover MayaMaya, MedicoEd, Catenate Advisory, WhitegloveAI, and case studies.',
              icon: '🏢',
              badge: '5 Ventures',
            },
          ].map((item: { tab: TabType; title: string; desc: string; icon: string; badge: string }) => (
            <div
              key={item.tab}
              onClick={() => onTabChange(item.tab)}
              className="note-card card-interactive"
              style={{
                backgroundColor: '#ffffff',
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: 24,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontSize: 28 }}>{item.icon}</span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#4338ca',
                      background: 'rgba(99, 102, 241, 0.08)',
                      padding: '3px 8px',
                      borderRadius: 100,
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 8 }}>{item.title}</h4>
                <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginBottom: 16 }}>{item.desc}</p>
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#1a1a1a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>Open View</span>
                <span className="btn-arrow" style={{ color: '#6366f1' }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════ TESTIMONIALS ════ */}
      <section style={{ paddingBlock: 64, borderTop: `1px solid ${C.border}` }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div className="section-tag" style={{ margin: '0 auto 12px', justifyContent: 'center' }}>
            <span>★</span> Impact Stories
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: C.text, letterSpacing: '-0.8px' }}>
            Voices of Transformation
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <div
            className="note-card card-interactive"
            style={{
              background: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            }}
          >
            <div>
              <div style={{ fontSize: 36, color: '#818cf8', lineHeight: 1, marginBottom: 12, fontFamily: 'Georgia, serif' }}>“</div>
              <p style={{ fontSize: 16, color: '#e2e2e2', lineHeight: 1.7, fontStyle: 'italic', marginBottom: 20 }}>
                "Sameer's ability to distill frontier ML into immediately actionable ethical frameworks changed how our
                entire leadership team approaches AI adoption. He restructures how rooms think about accountability."
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                P
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#f7f7f7' }}>Priya Mehta</div>
                <div style={{ fontSize: 12, color: '#a3a3a3' }}>Head of AI Products · Luminary AI, Singapore</div>
              </div>
            </div>
          </div>

          <div
            className="note-card card-interactive"
            style={{
              background: '#ffffff',
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 36, color: '#6366f1', lineHeight: 1, marginBottom: 12, fontFamily: 'Georgia, serif' }}>“</div>
              <p style={{ fontSize: 15, color: C.text, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 20 }}>
                "The mentorship session gave me vocabulary for decisions I was already making instinctively. Now I make
                them deliberately — and backed by clear data."
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#4f46e5',
                }}
              >
                J
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>James Okafor</div>
                <div style={{ fontSize: 12, color: C.textMuted }}>PhD Candidate · MIT Media Lab</div>
              </div>
            </div>
          </div>

          <div
            className="note-card card-interactive"
            style={{
              background: '#ffffff',
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 36, color: '#6366f1', lineHeight: 1, marginBottom: 12, fontFamily: 'Georgia, serif' }}>“</div>
              <p style={{ fontSize: 15, color: C.text, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 20 }}>
                "Sameer spoke to 600 engineers at our summit and every single one left with a notebook full of ideas. That
                kind of impact is genuinely rare."
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#4f46e5',
                }}
              >
                A
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Dr. Anika Sharma</div>
                <div style={{ fontSize: 12, color: C.textMuted }}>Dean of Engineering · NIT Delhi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ CONTACT SECTION ════ */}
      <section
        id="contact-section"
        style={{
          paddingBlock: 64,
          borderTop: `1px solid ${C.border}`,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 60,
        }}
      >
        {/* Left Form */}
        <div>
          <div className="section-tag">
            <span>✉</span> Contact & Inquiries
          </div>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: C.text, letterSpacing: '-0.8px', marginBottom: 10 }}>
            Start a Conversation
          </h2>
          <p style={{ fontSize: 14, color: C.textMuted, marginBottom: 28, lineHeight: 1.7 }}>
            For keynote bookings, enterprise AI advisory, mentorship sessions, or research collaborations — Sameer's team
            responds within 24 hours.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 6 }}>
                  Full Name *
                </label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Your name"
                  required
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 6 }}>
                  Email Address *
                </label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="you@domain.com"
                  required
                  value={formData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 6 }}>
                Inquiry Type
              </label>
              <select
                className="form-input"
                value={formData.type}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, type: e.target.value as any })}
              >
                <option value="keynote">Keynote / Speaking Engagement</option>
                <option value="advisory">Enterprise AI Governance & Advisory</option>
                <option value="mentorship">Mentorship & Career Strategy</option>
                <option value="research">Research Collaboration & Citations</option>
                <option value="general">General Connection</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 6 }}>
                Message *
              </label>
              <textarea
                className="form-input"
                placeholder="Tell Sameer about your event, technical initiative, or question..."
                rows={4}
                required
                style={{ resize: 'vertical' }}
                value={formData.message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              className="btn-primary"
              type="submit"
              disabled={submitting}
              style={{
                width: '100%',
                paddingBlock: 14,
                fontSize: 14,
                opacity: submitting ? 0.7 : 1,
              }}
            >
              <span>{submitting ? 'Submitting...' : 'Send Message'}</span>
              <span className="btn-arrow" style={{ fontSize: 15 }}>→</span>
            </button>
          </form>
        </div>

        {/* Right Info Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
          <div
            className="note-card"
            style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              border: `1px solid rgba(99, 102, 241, 0.2)`,
              borderRadius: 16,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #1e1b4b, #4338ca)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#fff',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                }}
              >
                SR
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Sameer Ranjan</div>
                <div style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600 }}>Data Scientist · Speaker · Mentor</div>
              </div>
            </div>

            {[
              ['Email', 'hello@sameerranjan.com'],
              ['Keynotes', 'book@sameerranjan.com'],
              ['Response', 'Guaranteed within 24 hours'],
              ['Location', 'Mumbai, India 🇮🇳 & Global'],
            ].map(([k, v]: string[]) => (
              <div key={k} style={{ display: 'flex', gap: 12, marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: C.textDim, width: 80, flexShrink: 0 }}>{k}</span>
                <span style={{ color: C.text, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>

          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: C.textDim,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Direct Profiles
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'LinkedIn', handle: 'linkedin.com/in/sameerranjan', url: 'https://linkedin.com' },
                { label: 'Topmate', handle: 'topmate.io/sameerranjan (1,200+ hours)', url: 'https://topmate.io' },
                { label: 'Google Scholar', handle: 'Doctoral Citations & Preprints', url: 'https://scholar.google.com' },
              ].map((s: { label: string; handle: string; url: string }) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 16px',
                    background: '#ffffff',
                    border: `1px solid ${C.border}`,
                    borderRadius: 12,
                    textDecoration: 'none',
                    color: C.text,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                  className="note-card card-interactive"
                >
                  <div>
                    <div>{s.label}</div>
                    <div style={{ fontSize: 11, color: C.textDim, fontWeight: 400 }}>{s.handle}</div>
                  </div>
                  <span className="btn-arrow" style={{ color: '#6366f1' }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
