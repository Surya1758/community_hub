import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { TwitterIcon, LinkedinIcon, YoutubeIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  setActivePage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer style={{ marginTop: '80px', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#090B12', padding: '64px 40px 40px 40px', position: 'relative', overflow: 'hidden' }}>
      
      {/* Mega Background Brand Outline Text */}
      <div style={{
        position: 'absolute',
        bottom: '0',
        right: '40px',
        fontSize: '12vw',
        fontWeight: '900',
        lineHeight: '0.8',
        fontFamily: 'var(--font-sans)',
        color: 'transparent',
        WebkitTextStroke: '1px rgba(255,255,255,0.03)',
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        COMMUNITY HUB
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', gap: '48px', justifyContent: 'space-between', marginBottom: '64px' }}>
        
        {/* Left Branding & Newsletter Column */}
        <div style={{ flex: '1 1 320px', maxWidth: '400px' }}>
          <a href="#" onClick={() => setActivePage('home')} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: '700', textDecoration: 'none', color: '#FFF', marginBottom: '16px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>Community</span>
            <span className="text-gradient">Hub</span>
          </a>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
            Join our ecosystem to acquire practical skills, construct verified project portfolios, form teams, and unlock career opportunities.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} style={{ position: 'relative', width: '100%', marginBottom: '24px' }}>
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '9999px', padding: '4px', overflow: 'hidden' }}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  padding: '12px 20px',
                  color: '#FFF',
                  fontSize: '14px',
                  outline: 'none'
                }}
                required
              />
              <button
                type="submit"
                style={{
                  background: '#FFF',
                  color: '#000',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '0 20px',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease'
                }}
              >
                {subscribed ? 'Subscribed' : (
                  <>
                    <span>Subscribe</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              { icon: TwitterIcon, link: '#' },
              { icon: LinkedinIcon, link: '#' },
              { icon: YoutubeIcon, link: '#' },
              { icon: InstagramIcon, link: '#' },
            ].map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.link}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--text-secondary)',
                    transition: 'var(--transition-smooth)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FFF';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Directory Links Columns */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', flex: '2 1 auto', justifyContent: 'flex-end' }}>
          {[
            {
              title: 'Quick Links',
              links: [
                { name: 'Home', page: 'home' },
                { name: 'Events Portal', page: 'events' },
                { name: 'Learn Roadmaps', page: 'learn' },
                { name: 'FAQs Guide', page: 'faq' }
              ]
            },
            {
              title: 'Explore',
              links: [
                { name: 'Meetups Browse', page: 'events' },
                { name: 'Competitions Brief', page: 'events' },
                { name: 'Admin Dashboard', page: 'admin' },
                { name: 'User Profile', page: 'profile' }
              ]
            },
            {
              title: 'Policies',
              links: [
                { name: 'Terms of Use', page: '#' },
                { name: 'Privacy Guidelines', page: '#' },
                { name: 'Payment FAQs', page: 'faq' },
                { name: 'Community Code', page: 'about' }
              ]
            }
          ].map((col, idx) => (
            <div key={idx} style={{ minWidth: '140px' }}>
              <h4 style={{
                fontFamily: 'var(--font-sans)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontSize: '12px',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '20px'
              }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (link.page !== '#') setActivePage(link.page);
                      }}
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        textDecoration: 'none',
                        transition: 'var(--transition-smooth)'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#FFF'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Under Footer Bar */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        fontSize: '13px',
        color: 'var(--text-faded)'
      }}>
        <div>
          © {new Date().getFullYear()} Community Hub. All Rights Reserved.
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
