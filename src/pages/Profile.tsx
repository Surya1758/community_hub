import React, { useState } from 'react';
import { Globe, Edit2, Award, Zap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { useApp } from '../context/AppContext';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [github, setGithub] = useState(user?.github || '');
  const [linkedin, setLinkedin] = useState(user?.linkedin || '');
  const [portfolio, setPortfolio] = useState(user?.portfolio || '');
  const [bio, setBio] = useState(user?.bio || '');

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 40px' }}>
        <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Not Authenticated</h4>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Please log in or sign up first.</p>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(github, linkedin, portfolio, bio);
    setIsEditing(false);
  };

  // Curated mockup active courses
  const myCourses = [
    { title: 'AI Product Manager Track', current: 'Module 3: Prompt Orchestration', progress: 40, duration: '12 mins left' },
    { title: 'Interactive Prototyping in Figma', current: 'Module 1: Component Variables', progress: 25, duration: '40 mins left' }
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'flex-start' }}>
      
      {/* Left Column: Digital Resume & Profile Editing */}
      <div style={{ flex: '1 1 300px', maxWidth: '360px', background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.1)', marginBottom: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
          />
          <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '4px' }}>{user.name}</h3>
          <span style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: '600' }}>
            {user.role}
          </span>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Bio Description</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                style={{ width: '100%', height: '80px', padding: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', fontSize: '13px', resize: 'none' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>GitHub URL</label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', fontSize: '13px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>LinkedIn URL</label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', fontSize: '13px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Portfolio URL</label>
              <input
                type="url"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', fontSize: '13px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button type="button" onClick={() => setIsEditing(false)} style={{ flex: 1, padding: '10px', background: 'rgba(255,255,255,0.05)', color: '#FFF', border: 'none', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ flex: 1, padding: '10px', background: '#0077FF', color: '#FFF', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Save</button>
            </div>
          </form>
        ) : (
          <div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', textAlign: 'center', marginBottom: '24px' }}>
              "{user.bio}"
            </p>

            {/* Profile links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                <GithubIcon size={16} className="text-gradient" />
                <span style={{ color: 'var(--text-secondary)' }}>GitHub:</span>
                {user.github ? <a href={user.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Connected</a> : <span style={{ color: 'var(--text-faded)' }}>Not Linked</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                <LinkedinIcon size={16} className="text-gradient" />
                <span style={{ color: 'var(--text-secondary)' }}>LinkedIn:</span>
                {user.linkedin ? <a href={user.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Connected</a> : <span style={{ color: 'var(--text-faded)' }}>Not Linked</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                <Globe size={16} className="text-gradient" />
                <span style={{ color: 'var(--text-secondary)' }}>Portfolio:</span>
                {user.portfolio ? <a href={user.portfolio} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Connected</a> : <span style={{ color: 'var(--text-faded)' }}>Not Linked</span>}
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '9999px',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
            >
              <Edit2 size={14} />
              <span>Edit Digital Resume</span>
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Milestones, Badges, Progress Cards, Perks */}
      <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Badges and Milestones Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Award size={20} className="text-gradient-purple" style={{ marginRight: '8px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Earned Credentials & Badges</h4>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {user.badges.map((badge, idx) => (
              <span
                key={idx}
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(0, 119, 255, 0.05) 100%)',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* High-Contrast White Progress Cards (Light Theme Variation) */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Zap size={20} className="text-gradient" style={{ marginRight: '8px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Active Learning Tracks</h4>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {myCourses.map((course, idx) => (
              <div key={idx} className="white-progress-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h5 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--white-card-text)' }}>{course.title}</h5>
                    <p style={{ fontSize: '12px', color: 'var(--white-card-secondary)', marginTop: '4px' }}>{course.current}</p>
                  </div>
                  <span style={{ fontSize: '11px', color: '#10B981', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: '4px', fontWeight: '700' }}>
                    {course.duration}
                  </span>
                </div>
                
                {/* Slim progress bar */}
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${course.progress}%` }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--white-card-secondary)', marginTop: '6px' }}>
                  <span>Overall Progress</span>
                  <span>{course.progress}%</span>
                </div>

                <button className="resume-btn">
                  <span>Resume Path</span>
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Perks Cloud */}
        <div style={{
          background: '#0B0F19',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '24px',
          padding: '32px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <h4 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Exclusive Partner Privileges</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Get exclusive mock subscription deals from top tech brands as a registered proto-2 member.
          </p>

          {/* Floating logos scatter cloud */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
            {['Notion Premium', 'Plum Health', 'Stripe Pro', 'Shopify Starter', 'CleverTap Analytics', 'Figma Pro'].map((brand, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '8px 16px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}
              >
                {brand}
              </div>
            ))}
          </div>

          <button
            onClick={() => alert('Mock claim successfully locked! Partner vouchers sent to registered email.')}
            className="sidebar-btn-outline"
            style={{ width: 'auto', padding: '10px 24px', background: '#FFFFFF', color: '#000000', border: 'none', margin: '0 auto' }}
          >
            Claim Deals Now
          </button>
        </div>

      </div>

    </div>
  );
};
