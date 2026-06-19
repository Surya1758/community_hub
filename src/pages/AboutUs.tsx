import React from 'react';
import { Target, Users, BookOpen } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const team = [
    {
      name: 'Apurva Rao',
      role: 'Memberships Lead',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      desc: 'Former ed-tech founder focusing on cohort designs, student operations, and candidate admissions profiling.'
    },
    {
      name: 'Pratik Renuse',
      role: 'Founding Member & Growth Lead',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      desc: 'Builds developer workflows and tracks growth loops. Expert in AI engineering prompts and Figma design components.'
    },
    {
      name: 'Dhaval Chokshi',
      role: 'Head of AI Integrations',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      desc: 'Engineers custom neural agents, workflow automation pipelines, and guides non-technical operators on API schemas.'
    }
  ];

  const milestones = [
    { year: '2025', title: 'Community Inception', desc: 'Launched as a private Discord channel connecting Product Managers with early-career UI/UX designers.' },
    { year: '2025', title: 'First Sprint Launch', desc: 'Hosted our first 48-hour Mobile Banking Design Sprint with 120+ participants.' },
    { year: '2026', title: 'Interactive proto-2 Launch (v0.01)', desc: 'Released the integrated web portal, uniting portfolios, events checklist consoles, and learning roadmaps.' }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <section style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 className="serif-title" style={{ fontSize: '38px', marginBottom: '12px' }}>Our Mission</h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto', lineHeight: '1.6' }}>
          To build an integrated, non-fragmented workspace where students and early professionals learn, connect, register for sprints, and curate verifiable portfolios.
        </p>
      </section>

      {/* Grid Values */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '64px' }}>
        {[
          { icon: Target, title: 'Project-based Learning', desc: 'No boring video courses. Learn by completing prerequisite tasks and shipping mock client deliverables.' },
          { icon: Users, title: 'Collaborative Networks', desc: 'Find co-founders, UI/UX collaborators, and developer teams during live competitions and offline meetups.' },
          { icon: BookOpen, title: 'Verifiable Portfolios', desc: 'Every registered event, checklist milestone, and final submission is logged to construct a visual profile.' }
        ].map((val, idx) => {
          const Icon = val.icon;
          return (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--accent-cyan)', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '16px' }}>
                <Icon size={20} />
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>{val.title}</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{val.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Core Team Section */}
      <section style={{ marginBottom: '64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div className="section-header-line"></div>
          <h3 className="serif-title" style={{ fontSize: '24px' }}>Organizers & Mentors</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {team.map((member, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-console)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '20px',
                padding: '24px',
                textAlign: 'center',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              <img
                src={member.img}
                alt={member.name}
                style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.1)', marginBottom: '16px', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}
              />
              <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{member.name}</h4>
              <span style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {member.role}
              </span>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '16px', lineHeight: '1.6' }}>
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* History Timeline */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div className="section-header-line" style={{ background: 'var(--accent-purple)' }}></div>
          <h3 className="serif-title" style={{ fontSize: '24px' }}>Our Journey</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', paddingLeft: '24px', borderLeft: '2px solid rgba(255,255,255,0.05)' }}>
          {milestones.map((ms, idx) => (
            <div key={idx} style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: '-31px',
                top: '4px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: 'var(--accent-purple)',
                border: '4px solid var(--bg-dark)'
              }}></div>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                <span className="serif-title" style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent-violet)', flexShrink: 0 }}>
                  {ms.year}
                </span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{ms.title}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{ms.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
