import React, { useState } from 'react';
import { Calendar, Award, ArrowRight, ChevronsRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import heroImage from '../assets/hero 2.png';

interface HomeProps {
  setActivePage: (page: string) => void;
  onOpenAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ setActivePage, onOpenAuth }) => {
  const { events, user } = useApp();
  const [previewNoMeetup, setPreviewNoMeetup] = useState(false);

  // Get the next upcoming meetup (first meetup in the list)
  const latestMeetup = events.find(e => e.type === 'meetup');

  // Determine if meetup view is currently active (meetup exists and not previewing "no meetup" state)
  const showMeetupActive = !!latestMeetup && !previewNoMeetup;

  // Highlight first two events for the grid below
  const featuredEvents = events.slice(0, 2);

  const stats = [
    { value: '5,000+', label: 'Active Learners' },
    { value: '50+', label: 'Projects Shipped' },
    { value: '14%', label: 'Average Acceptance' },
    { value: '₹0', label: 'Upfront Cost' }
  ];

  const trustedCompanies = ['OpenAI', 'Google', 'NVIDIA', 'Microsoft', 'ElevenLabs', 'Lovable', 'sarvam.ai', 'Meta', 'Palantir'];

  return (
    <div>

      {/* ═══════════════════════════════════════════════
          HERO SECTION — Spartan AI inspired full-bleed  
          ═══════════════════════════════════════════════ */}
      <section className="hero-section">
        {/* Interactive Preview Toggle Switch (Development/Testing Helper) */}
        <button
          onClick={() => setPreviewNoMeetup(!previewNoMeetup)}
          className="hero-preview-toggle-btn"
          title="Toggle between meetup-available and no-meetup layouts"
        >
          {previewNoMeetup ? '👀 Preview: Meetup View' : '👀 Preview: No-Meetup View'}
        </button>

        {/* Background Image Layer */}
        <div className="hero-bg">
          <img src={heroImage} alt="" className="hero-bg-img" />
          {/* Top gradient: fades the image into the light content area */}
          <div className="hero-gradient-top"></div>
          {/* Bottom gradient: fades image into the dark bottom */}
          <div className="hero-gradient-bottom"></div>
        </div>

        {/* Content Layer */}
        <div className="hero-content">
          {/* Left column: headline + CTA */}
          <div className="hero-text">
            {/* Headline */}
            <h1 className="hero-title serif-title">
              <span className="hero-title-faded">Scale your ideas.</span>
              <br />
              <span className="hero-title-bold">Build with AI.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Deploy custom neural agents, LLMs, and automation in one seamless community-powered flow.
            </p>

            {/* CTA Button */}
            <div className="hero-cta-group">
              <button
                onClick={user ? () => setActivePage('events') : onOpenAuth}
                className={showMeetupActive ? "hero-cta-btn-solid" : "hero-cta-btn-glass"}
              >
                <div className="hero-cta-icon-box">
                  <ChevronsRight size={16} />
                </div>
                <span>Start Build</span>
              </button>
            </div>
          </div>

          {/* Right column: floating event card (only if meetup active) */}
          {showMeetupActive && latestMeetup && (
            <div className="hero-event-card-v2" onClick={() => setActivePage('events')}>
              <div className="hero-event-card-img-wrapper-v2">
                <img
                  src={latestMeetup.coverImage}
                  alt={latestMeetup.title}
                  className="hero-event-card-img-v2"
                />
                <div className="hero-event-card-badge-v2">UPCOMING</div>
              </div>
              <div className="hero-event-card-footer-v2">
                <div className="hero-event-card-info-v2">
                  <h4 className="hero-event-card-title-v2">{latestMeetup.title}</h4>
                  <p className="hero-event-card-subtitle-v2">
                    // {latestMeetup.format} · {latestMeetup.date.split(',')[1]?.trim() || latestMeetup.date}
                  </p>
                </div>
                <div className="hero-event-card-arrow-btn-v2">
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom trust strip (only if meetup active) */}
        {showMeetupActive && (
          <div className="hero-trust-strip-v2">
            <p className="hero-trust-label-v2">
              +5,000 active members and 50+ projects shipped by our high-performance community.
            </p>
            <div className="hero-trust-logos-v2">
              {trustedCompanies.map((company, idx) => (
                <div key={idx} className="hero-trust-logo-v2">
                  {company}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════
          LIVE STATS COUNTERS
          ═══════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
          {stats.map((stat, index) => (
            <div key={index} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
              <div className="serif-title" style={{ fontSize: '40px', fontWeight: '700', marginBottom: '8px', background: index % 2 === 0 ? 'var(--gradient-primary)' : 'var(--gradient-secondary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURED EVENTS GRID
          ═══════════════════════════════════════════════ */}
      <section style={{ padding: '20px 0 80px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <div className="section-header-line"></div>
              <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-blue)' }}>proto-2 Events</span>
            </div>
            <h2 className="serif-title" style={{ fontSize: '32px' }}>Featured sprints & meetups</h2>
          </div>
          <button
            onClick={() => setActivePage('events')}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--text-primary)',
              padding: '10px 20px',
              borderRadius: '9999px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
          >
            <span>View All Events</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="event-grid">
          {featuredEvents.map((evt) => (
            <div key={evt.id} className="event-card" onClick={() => setActivePage('events')}>
              <img src={evt.coverImage} alt={evt.title} className="event-card-img" />
              <div className="event-card-content">
                <span className="event-card-tag">{evt.type}</span>
                <h3 className="event-card-title">{evt.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {evt.description}
                </p>
                <div className="event-card-meta">
                  <span>{evt.format} ({evt.category})</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)' }}>
                    <Calendar size={14} />
                    <span>{evt.duration}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          REFERRAL / GROWTH HOOK CARD
          ═══════════════════════════════════════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(123, 44, 191, 0.15) 0%, rgba(0, 119, 255, 0.05) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px',
        padding: '48px',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', padding: '12px', marginBottom: '20px', color: 'var(--accent-cyan)' }}>
            <Award size={28} />
          </div>
          <h3 className="serif-title" style={{ fontSize: '28px', marginBottom: '12px' }}>
            Invite friends. Unlock certifications.
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
            Earn 50 proto-2 Points for every professional who registers using your referral link. Redeem points for premium certificates and special portfolio credentials.
          </p>
          <button
            onClick={user ? () => setActivePage('profile') : onOpenAuth}
            className="sidebar-btn-outline"
            style={{ width: 'auto', padding: '14px 28px', background: '#FFFFFF', color: '#000000', border: 'none', margin: '0 auto' }}
          >
            Get Referral Link
          </button>
        </div>
      </section>
    </div>
  );
};
