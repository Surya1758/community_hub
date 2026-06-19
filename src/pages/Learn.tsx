import React, { useState } from 'react';
import { ArrowRight, CheckSquare, ChevronRight, Play, Plus, Minus, Home } from 'lucide-react';

export const Learn: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTrackId, setSelectedTrackId] = useState<number | null>(null);
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const categories = ['All', 'Product Management', 'UI/UX', 'Tech', 'AI Playground', 'Business Analyst', 'Marketing'];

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

  const tracks = [
    {
      id: 1,
      type: 'foundation',
      title: 'AI Product Manager',
      category: 'Product Management',
      duration: '2hr 30min',
      instructor: 'GrowthX Core',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      company: 'GrowthX',
      description: 'Everyone\'s talking about AI PMs — but no one really explains what they do. Is it just product with new buzzwords? Do you need to know how models work? Is this even a role that fits your strengths? This course helps you unpack all of that — without hype. You\'ll explore what AI PMs actually do in different types of companies, how the role blends product thinking with systems-level ambiguity, and whether it\'s the kind of work you\'d want to lead. If it is, you\'ll also learn how to apply and prep for interviews with context — not guesswork.',
      whoIsFor: ['Product Manager', 'Engineering Manager', 'Associate Product Manager'],
      outcomes: [
        'Understand what this role actually involves',
        'Figure out if this role fits how you think and work',
        'Tailor your applications and interview prep'
      ],
      modules: [
        { title: 'Start here', id: 1 },
        { title: 'Get clarity about the role', id: 2 },
        { title: 'Land the job', id: 3 },
        { title: 'The decision module: Are you ready?', id: 4 }
      ],
      faqs: [
        { q: 'Do I need to be a member to access foundations?', a: 'No, foundations are open to everyone who creates a free community account.' },
        { q: 'Will I always have access to Foundations?', a: 'Yes, once registered, you get lifetime access to the material.' },
        { q: 'How long does it take to complete a Foundation?', a: 'It usually takes about 2-3 hours of self-paced learning.' },
        { q: 'Is this for me?', a: 'If you want to transition into AI PM or understand the space, absolutely.' }
      ]
    },
    {
      id: 2,
      type: 'deepdive',
      title: 'The 10x AI Generalist Playbook + AEO Scorecard Build',
      category: 'AI Playground',
      duration: '1hr 26min',
      instructor: 'Dhaval Chokshi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      company: 'Opella',
      description: 'This is a hands-on build-along session on how AI generalists build internal tools using AI. We\'ll live-build an AEO (Ask Engine Optimization) Scorecard while learning how operators work with coding agents to automate workflows and ship tools faster.',
      discuss: [
        'What it means to be an AI generalist',
        'How to work effectively with coding agents',
        'How operators can create leverage using AI'
      ],
      prerequisites: [
        'Claude ($20 plan or above) OR GPT / Gemini / any coding agent',
        'Vercel account',
        'GitHub account',
        'Willingness to learn and build'
      ]
    },
    {
      id: 3,
      type: 'foundation',
      title: 'B2B Marketing & Lead Gen',
      category: 'Marketing',
      duration: '3hr 15min',
      instructor: 'Ashley Gonzalez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
      company: 'GrowthX',
      description: 'Master the art of B2B lead generation. We will cover cold outreach, LinkedIn inbound, and webinar funnels.',
      whoIsFor: ['Marketer', 'Founder', 'Sales Leader'],
      outcomes: ['Generate 10x more leads', 'Automate outreach sequences'],
      modules: [{ title: 'Cold Email Mastery', id: 1 }, { title: 'LinkedIn Inbound', id: 2 }],
      faqs: [{ q: 'Do I need paid tools?', a: 'We show both free and paid stacks.' }]
    },
    {
      id: 4,
      type: 'deepdive',
      title: 'Figma Mastery: Design System Tokens',
      category: 'UI/UX',
      duration: '1hr 45min',
      instructor: 'Apurva Rao',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
      company: 'GrowthX',
      description: 'Deep dive into Figma Variables and Design Tokens. Live session building a dark mode / light mode scalable system.',
      discuss: ['Figma Variables', 'Token taxonomy', 'Handoff to developers'],
      prerequisites: ['Figma account', 'Basic understanding of components']
    }
  ];

  const filteredTracks = tracks.filter(t => 
    selectedCategory === 'All' ? true : t.category === selectedCategory
  );

  const selectedTrack = tracks.find(t => t.id === selectedTrackId);

  // --- Render Detail Views ---

  if (selectedTrack) {
    return (
      <div style={{ color: '#FFF' }}>
        {/* Detail Page Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', padding: '24px 32px' }}>
          <button onClick={() => setSelectedTrackId(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Home size={14} /> Learn
          </button>
          <ChevronRight size={14} />
          <span>{selectedTrack.type === 'foundation' ? 'Foundations' : 'Deepdives'}</span>
          <ChevronRight size={14} />
          <span style={{ color: '#FFF' }}>{selectedTrack.title}</span>
        </div>

        {selectedTrack.type === 'deepdive' ? (
          /* =========================================
             DEEPDIVE VIEW (Video Hero)
             ========================================= */
          <div style={{ paddingBottom: '100px' }}>
            {/* Hero Video Section */}
            <div style={{ position: 'relative', background: '#000', padding: '60px 40px', display: 'flex', gap: '40px', alignItems: 'center', overflow: 'hidden', minHeight: '500px' }}>
              <div style={{ flex: '1', zIndex: 2 }}>
                <h1 style={{ fontSize: '56px', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.03em', marginBottom: '32px', color: '#FFF' }}>
                  {selectedTrack.title}
                </h1>
                <button style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                  <Play fill="#FFF" size={32} style={{ marginLeft: '6px' }} />
                </button>
              </div>
              <div style={{ flex: '1', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <img src={selectedTrack.avatar} alt={selectedTrack.instructor} style={{ width: '400px', height: '400px', objectFit: 'cover', borderRadius: '24px', maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }} />
                <div style={{ textAlign: 'right', marginTop: '-40px' }}>
                  <div style={{ fontSize: '20px', fontWeight: '700' }}>{selectedTrack.instructor}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{selectedTrack.company}</div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div style={{ position: 'fixed', bottom: 0, left: '280px', right: 0, background: '#111', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '16px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50 }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>{selectedTrack.title}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Free upto: <strong style={{ color: '#FFF' }}>2 mins</strong></span>
              </div>
            </div>

            {/* Body Content */}
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 24px' }}>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '40px' }}>
                {selectedTrack.description}
              </p>

              {selectedTrack.discuss && (
                <div style={{ marginBottom: '40px' }}>
                  <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>While building live, we'll also discuss:</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {selectedTrack.discuss.map((item, idx) => (
                      <li key={idx} style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: '#FFF', marginTop: '2px' }}>→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedTrack.prerequisites && (
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Pre-requisites</h4>
                  <div style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '12px' }}>Before joining:</div>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {selectedTrack.prerequisites.map((item, idx) => (
                      <li key={idx} style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: '#FFF', marginTop: '2px' }}>→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* =========================================
             FOUNDATIONS VIEW (Modules + Sticky Card)
             ========================================= */
          <div style={{ display: 'flex', gap: '60px', padding: '24px 60px 100px 60px', alignItems: 'flex-start' }}>
            
            {/* Left Content Column */}
            <div style={{ flex: '1', maxWidth: '700px' }}>
              <h1 style={{ fontSize: '48px', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.02em', marginBottom: '24px' }}>
                {selectedTrack.title}
              </h1>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '48px' }}>
                {selectedTrack.description}
              </p>

              {/* Who is this for */}
              <div style={{ marginBottom: '48px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Who is this for?</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {selectedTrack.whoIsFor?.map((role, idx) => (
                    <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: '500' }}>
                      {role}
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div style={{ marginBottom: '60px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Outcomes</h3>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.7' }}>
                  {selectedTrack.outcomes?.map((outcome, idx) => (
                    <li key={idx} style={{ marginBottom: '12px' }}>{outcome}</li>
                  ))}
                </ul>
              </div>

              {/* Modules Accordion */}
              <div style={{ marginBottom: '60px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>What will you learn?</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedTrack.modules?.map((mod, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setExpandedModule(expandedModule === idx ? null : idx)}
                      style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px', cursor: 'pointer', transition: 'border-color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                            MODULE {idx + 1}
                          </div>
                          <div style={{ fontSize: '16px', fontWeight: '600' }}>{mod.title}</div>
                        </div>
                        {expandedModule === idx ? <Minus size={20} color="#888" /> : <Plus size={20} color="#888" />}
                      </div>
                      {expandedModule === idx && (
                        <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                          Detailed lessons for this module will be revealed upon registration.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Frequently Asked Questions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedTrack.faqs?.map((faq, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '16px', fontWeight: '500' }}>{faq.q}</div>
                        {expandedFaq === idx ? <Minus size={20} color="#888" /> : <Plus size={20} color="#888" />}
                      </div>
                      {expandedFaq === idx && (
                        <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Card */}
            <div style={{ flex: '0 0 380px', position: 'sticky', top: '40px' }}>
              <div style={{ background: '#F8F9FA', borderRadius: '16px', overflow: 'hidden', color: '#000', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                {/* Abstract Graphic Area */}
                <div style={{ height: '240px', background: '#F8F9FA', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ position: 'absolute', top: '24px', left: '24px', border: '1px solid #000', borderRadius: '999px', padding: '4px 12px', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
                    CAREER STACK
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0 40px', marginTop: '20px' }}>
                    <div style={{ fontSize: '32px', fontWeight: '800', lineHeight: '1.1', maxWidth: '140px', fontFamily: 'var(--font-serif)' }}>
                      {selectedTrack.title}
                    </div>
                    {/* Abstract overlapping ovals */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '-10px' }}>
                      <div style={{ width: '80px', height: '30px', border: '1px solid #848A25', borderRadius: '50%', marginBottom: '-10px', zIndex: 3 }}></div>
                      <div style={{ width: '90px', height: '40px', background: '#848A25', borderRadius: '50%', zIndex: 2 }}></div>
                      <div style={{ width: '80px', height: '30px', border: '1px solid #848A25', borderRadius: '50%', marginTop: '-10px', zIndex: 1, alignSelf: 'center' }}></div>
                    </div>
                  </div>
                </div>

                {/* Info Area */}
                <div style={{ padding: '32px' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>{selectedTrack.title}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                    <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', marginBottom: '16px', color: '#4B5563', fontWeight: '500' }}>
                      <CheckSquare size={16} color="#000" /> Find out if the role fits
                    </li>
                    <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', marginBottom: '16px', color: '#4B5563', fontWeight: '500' }}>
                      <CheckSquare size={16} color="#000" /> Prep anytime, anywhere
                    </li>
                    <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', color: '#4B5563', fontWeight: '500' }}>
                      <CheckSquare size={16} color="#000" /> Get confident in interviews
                    </li>
                  </ul>

                  <button style={{ width: '100%', background: '#000', color: '#FFF', border: 'none', padding: '16px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <span>Sign up for free</span>
                    <ArrowRight size={16} />
                  </button>
                  <div style={{ textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#4B5563', marginTop: '16px' }}>
                    No payment required
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- Render Directory View ---

  return (
    <div style={{ padding: '40px' }}>
      {/* Header */}
      <div className="app-header" style={{ marginBottom: '40px' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '36px', marginBottom: '8px' }}>Learn directory</h2>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
            Foundations, deep dives, and live workshops designed by industry experts.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="filter-pills" style={{ marginBottom: '48px', overflowX: 'auto', paddingBottom: '8px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Interactive connection timeline roadmap */}
      <section style={{ background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '40px', marginBottom: '64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
          <div className="section-header-line"></div>
          <h3 className="serif-title" style={{ fontSize: '28px' }}>Recommended learning roadmap</h3>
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
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div className="section-header-line" style={{ background: 'var(--accent-purple)' }}></div>
          <h3 className="serif-title" style={{ fontSize: '28px' }}>{selectedCategory === 'All' ? 'All Tracks' : `${selectedCategory} Tracks`}</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '32px' }}>
          {filteredTracks.map((course) => (
            <div
              key={course.id}
              onClick={() => setSelectedTrackId(course.id)}
              style={{
                background: 'var(--gradient-card)',
                borderRadius: '24px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '32px',
                display: 'flex',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.4)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Text content (Left) */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', zIndex: 2, paddingRight: '24px' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-cyan)', marginBottom: '12px', fontWeight: '700' }}>
                  {course.type === 'foundation' ? 'Foundation' : 'Deep Dive'}
                </span>
                <h4 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px', lineHeight: '1.3' }}>
                  {course.title}
                </h4>
                
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={course.avatar} alt={course.instructor} style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{course.instructor}</span>
                </div>
              </div>

              {/* Graphical block (Right) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', zIndex: 1 }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={20} fill="rgba(255,255,255,0.8)" color="rgba(255,255,255,0.8)" />
                </div>
                <span style={{
                  fontSize: '11px',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '9999px',
                  padding: '4px 10px',
                  color: 'var(--text-secondary)',
                  marginTop: '16px',
                  whiteSpace: 'nowrap',
                  fontWeight: '600'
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

