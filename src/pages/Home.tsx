import React from 'react';
import { Calendar, Award, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HomeProps {
  setActivePage: (page: string) => void;
  onOpenAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ setActivePage, onOpenAuth }) => {
  const { events, user } = useApp();

  // Highlight first two events
  const featuredEvents = events.slice(0, 2);

  const stats = [
    { value: '5,000+', label: 'Active Learners' },
    { value: '50+', label: 'Projects Shipped' },
    { value: '14%', label: 'Average Acceptance' },
    { value: '₹0', label: 'Upfront Cost' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ position: 'relative', padding: '60px 0 80px 0', minHeight: '600px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Solarpunk Background Glow */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0, 119, 255, 0.15) 0%, rgba(123, 44, 191, 0.05) 50%, transparent 100%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}></div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
          
          {/* Faded tag */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '9999px', padding: '6px 16px', fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '32px' }}>
            <Sparkles size={14} className="text-gradient" />
            <span>Community Hub v0.01 MVP</span>
          </div>

          {/* Serif Hero Title */}
          <h1 className="serif-title" style={{ fontSize: '4.2rem', lineHeight: '1.15', fontWeight: '700', marginBottom: '24px', letterSpacing: '-0.02em' }}>
            Scale your ideas. <br />
            <span className="text-gradient">Build with AI.</span>
          </h1>

          {/* GrowthX Progressive Text Fading Block */}
          <div className="editorial-text" style={{ marginBottom: '40px', fontSize: '20px', fontWeight: '500', maxWidth: '780px', lineHeight: '1.6' }}>
            <span className="highlight">
              A community where anyone shipping digital products – engineers, founders, PMs with Cursor, designers with Figma – find a tribe of builders.
            </span>{' '}
            <span className="faded">
              Some of them will become your co-founders. Some will review your portfolios. Some will hire you. None of that is guaranteed – but the environment where it can happen is.
            </span>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            {user ? (
              <button
                onClick={() => setActivePage('events')}
                className="sidebar-btn-outline"
                style={{ width: 'auto', padding: '16px 32px', background: '#0077FF', border: 'none' }}
              >
                Go to Events Console
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="sidebar-btn-outline"
                style={{ width: 'auto', padding: '16px 32px', background: '#0077FF', border: 'none' }}
              >
                Become a Member
              </button>
            )}

            <button
              onClick={() => setActivePage('learn')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            >
              <span>Explore Roadmaps</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Trust Logo Strip */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '32px 0', overflow: 'hidden' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '11px', color: 'var(--text-faded)', textAlign: 'center', marginBottom: '20px', fontWeight: '700' }}>
          Join 5,000+ ambitious minds from top global tech networks
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: '32px', flexWrap: 'wrap', opacity: '0.45' }}>
          {['OpenAI', 'Google', 'NVIDIA', 'Microsoft', 'ElevenLabs', 'Lovable', 'sarvam.ai', 'Meta', 'Palantir'].map((company, idx) => (
            <div key={idx} style={{ fontSize: '16px', fontWeight: '700', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em', color: '#FFF' }}>
              {company}
            </div>
          ))}
        </div>
      </section>

      {/* Live Stats counters */}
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

      {/* Highlights slider section */}
      <section style={{ padding: '20px 0 80px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <div className="section-header-line"></div>
              <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-blue)' }}>Events Hub</span>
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

      {/* Interactive Referral / Growth Hook card */}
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
            Earn 50 Hub Points for every professional who registers using your referral link. Redeem points for premium certificates and special portfolio credentials.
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
