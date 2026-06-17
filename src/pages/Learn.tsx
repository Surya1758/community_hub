import React, { useState } from 'react';
import { ArrowRight, CheckSquare } from 'lucide-react';

export const Learn: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('AI');

  const roadmapSteps = [
    {
      step: 'Step 1',
      title: 'Problem Framing & Research',
      desc: 'Understand market needs, define target personas, and conduct competitive analysis.',
      action: 'Explore Guides',
      status: 'completed'
    },
    {
      step: 'Step 2',
      title: 'Wireframes & Low-Fi Mockups',
      desc: 'Map user journeys and translate specifications into clean interactive outlines.',
      action: 'View Figma Templates',
      status: 'active'
    },
    {
      step: 'Step 3',
      title: 'High-Fidelity Code & Shipping',
      desc: 'Scaffold applications, connect AI models, and publish work to GitHub repositories.',
      action: 'Access Starters',
      status: 'upcoming'
    }
  ];

  const courses = [
    {
      id: 1,
      title: 'The 10x AI Generalist Playbook',
      duration: '1hr 26min',
      category: 'AI',
      instructor: 'Dhaval Chokshi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      company: 'Opella'
    },
    {
      id: 2,
      title: 'Build With Claude: Hands-On Sprint',
      duration: '1hr 34min',
      category: 'AI',
      instructor: 'Surbhi Maheshwari',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      company: 'Framer'
    },
    {
      id: 3,
      title: 'Product Tech For Leaders: APIs & DBs',
      duration: '2hr 12min',
      category: 'PM',
      instructor: 'Pratik Renuse',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      company: 'GrowthX'
    },
    {
      id: 4,
      title: 'Figma Mastery: Design System Tokens',
      duration: '1hr 45min',
      category: 'UI/UX',
      instructor: 'Apurva Rao',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      company: 'GrowthX'
    },
    {
      id: 5,
      title: 'Launch a Brand Campaign: Swiggy case',
      duration: '1hr 15min',
      category: 'Growth',
      instructor: 'Ashley Gonzalez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
      company: 'Swiggy'
    }
  ];

  const filteredCourses = courses.filter(c => 
    selectedCategory === 'All' ? true : c.category === selectedCategory
  );

  return (
    <div>
      {/* Header */}
      <div className="app-header" style={{ marginBottom: '32px' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '32px', marginBottom: '4px' }}>Curated learning assets</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Deep dives, live workshops, and hands-on resource guides designed by industry experts.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="filter-pills" style={{ marginBottom: '40px' }}>
        {['All', 'AI', 'PM', 'UI/UX', 'Growth'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
          >
            <span>{cat} Tracks</span>
          </button>
        ))}
      </div>

      {/* Interactive connection timeline roadmap */}
      <section style={{ background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '32px', marginBottom: '56px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div className="section-header-line"></div>
          <h3 className="serif-title" style={{ fontSize: '22px' }}>Recommended career sprint roadmap</h3>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {roadmapSteps.map((step, idx) => (
            <div key={idx} className={`timeline-step ${step.status}`}>
              <div className="timeline-node">
                {step.status === 'completed' && <CheckSquare size={12} color="#000" />}
              </div>
              <div className="timeline-step-content">
                <div style={{ fontSize: '11px', color: 'var(--accent-cyan)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>
                  {step.step}
                </div>
                <h4 className="timeline-step-title">{step.title}</h4>
                <p className="timeline-step-desc">{step.desc}</p>
                <button style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  margin: '0 auto'
                }}>
                  <span>{step.action}</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Course Cards Grid */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div className="section-header-line" style={{ background: 'var(--accent-purple)' }}></div>
          <h3 className="serif-title" style={{ fontSize: '24px' }}>Structured courses ({selectedCategory})</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              style={{
                background: 'var(--gradient-card)',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              {/* Text content (Left) */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', zIndex: 2, paddingRight: '20px' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Taught by {course.instructor}
                </span>
                <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', lineHeight: '1.4' }}>
                  {course.title}
                </h4>
                
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '2px 6px', fontWeight: '500' }}>
                    {course.company}
                  </span>
                </div>
              </div>

              {/* Speaker cutout image (Right) */}
              <div style={{ width: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', zIndex: 1 }}>
                <img
                  src={course.avatar}
                  alt={course.instructor}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3)'
                  }}
                />
                <span style={{
                  fontSize: '11px',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '9999px',
                  padding: '2px 8px',
                  color: 'var(--text-secondary)',
                  marginTop: '16px',
                  whiteSpace: 'nowrap'
                }}>
                  {course.duration}
                </span>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
