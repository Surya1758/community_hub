import React, { useState } from 'react';
import { Search, Calendar, Monitor, Users, Layers, Send, Link, FileCode, CheckCircle, Info, Play, Check, ChevronLeft, ChevronRight, BookOpen, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

import { RegistrationModal } from '../components/RegistrationModal';

const MODULE_LESSONS: Record<number, { title: string; type: 'video' | 'reading' | 'assignment'; duration: string; content: string }[]> = {
  1: [
    { title: 'Introduction to Product Management', type: 'video', duration: '15 mins', content: 'In this video lesson, we will cover the core principles of Product Management, the lifecycle of a product, and the role of a PM in coordinating cross-functional teams.' },
    { title: 'The Daily Life of a Product Manager', type: 'video', duration: '20 mins', content: 'What does a PM actually do all day? Learn about standups, backlog grooming, stakeholder management, and customer interviews.' },
    { title: 'Understanding User Pain Points', type: 'reading', duration: '15 mins', content: 'Read this article to learn how to identify, categorize, and prioritize user pain points using user journey mapping and empathy mapping frameworks.' },
    { title: 'Module 1 Assignment: User Persona & Journey Map', type: 'assignment', duration: '30 mins', content: 'Create a user persona and journey map for a new mobile banking app targetting Gen-Z. Submit a PDF or Figma link of your work.' }
  ],
  2: [
    { title: 'Defining Key Metrics & KPIs', type: 'video', duration: '25 mins', content: 'Learn the difference between leading and lagging indicators, vanity and sanity metrics, and how to define metrics that map to business value.' },
    { title: 'The North Star Metric Framework', type: 'video', duration: '30 mins', content: 'Dive deep into the North Star Metric framework. Study real-world examples from Spotify, Airbnb, and Slack.' },
    { title: 'A/B Testing Foundations', type: 'reading', duration: '20 mins', content: 'Read this guide on the statistical foundations of A/B testing, setting statistical significance, and avoiding common validation pitfalls.' },
    { title: 'Module 2 Assignment: Metric Dashboard Design', type: 'assignment', duration: '40 mins', content: 'Choose a product you use daily and design a metrics dashboard for its primary growth loop.' }
  ],
  3: [
    { title: 'Collaborating with Engineering & Design', type: 'video', duration: '20 mins', content: 'Learn how to write effective PRDs (Product Requirement Documents), run sprint planning meetings, and communicate technical constraints.' },
    { title: 'UX/UI Basics for Product Managers', type: 'reading', duration: '25 mins', content: 'A guide to wireframing, understanding user flows, heuristics evaluation, and working with Figma prototypes.' },
    { title: 'Module 3 Assignment: PRD Writing', type: 'assignment', duration: '45 mins', content: 'Write a PRD for a new dark mode feature on a popular social media web platform.' }
  ],
  4: [
    { title: 'Product Launch Strategies', type: 'video', duration: '30 mins', content: 'How to successfully launch a product. We cover alpha/beta testing, release notes, and coordination with marketing and sales.' },
    { title: 'Feedback Loops and Iteration', type: 'reading', duration: '20 mins', content: 'Learn how to collect post-launch feedback, parse NPS scores, and prioritize bugs vs features for the next release.' },
    { title: 'Module 4 Assignment: Go-To-Market Plan', type: 'assignment', duration: '35 mins', content: 'Write a 1-page GTM (Go-To-Market) plan for a new collaborative document editing tool.' }
  ],
  5: [
    { title: 'Growth Loops and Virality', type: 'video', duration: '30 mins', content: 'Explore how growth loops differ from traditional funnels, and how to build organic viral coefficients into your core user experience.' },
    { title: 'Activation & Engagement Strategies', type: 'reading', duration: '25 mins', content: 'Read about retention cohorts, onboarding UX patterns, and how to get users to their "aha!" moment faster.' },
    { title: 'Module 5 Assignment: Growth Loop Analysis', type: 'assignment', duration: '40 mins', content: 'Analyze the growth loop of a popular SaaS tool of your choice and recommend 3 optimization tests.' }
  ],
  6: [
    { title: 'Tech Stack & APIs for PMs', type: 'video', duration: '35 mins', content: 'Gain a conceptual understanding of database schemas, client-server models, RESTful APIs, and cloud services (AWS/GCP).' },
    { title: 'SQL Basics for Data Analytics', type: 'reading', duration: '30 mins', content: 'A quick intro to SQL queries, SELECT, JOIN, GROUP BY, and how to query analytical databases to make product decisions.' },
    { title: 'Module 6 Assignment: Database Schema Design', type: 'assignment', duration: '40 mins', content: 'Design a simple entity-relationship database schema for an e-commerce platform.' }
  ],
  7: [
    { title: 'Final Capstone Project Briefing', type: 'video', duration: '15 mins', content: 'Watch this overview of the Capstone project expectations, evaluation rubric, and presentation guidelines.' },
    { title: 'Figma to Code Workflow', type: 'reading', duration: '20 mins', content: 'Learn how to translate your high-fidelity mockups into functional HTML/CSS/React components efficiently.' },
    { title: 'Module 7 Capstone Assignment: End-to-End Product Build', type: 'assignment', duration: '60 mins', content: 'Submit your end-to-end product design mockup, prototype, and PRD for evaluation. This capstone project unlocks your verified PM badge!' }
  ]
};

interface EventsProps {
  activeTab: 'meetups' | 'competitions' | 'my-participation';
  setActiveTab: (tab: 'meetups' | 'competitions' | 'my-participation') => void;
  consoleSubTab: 'summary' | 'updates' | 'tasks' | 'submission' | 'resources';
  setConsoleSubTab: (tab: 'summary' | 'updates' | 'tasks' | 'submission' | 'resources') => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
}

export const Events: React.FC<EventsProps> = ({ 
  activeTab, setActiveTab, consoleSubTab, setConsoleSubTab, selectedEventId, setSelectedEventId 
}) => {
  const { events, user, toggleTaskCompletion, submitProject } = useApp();
  
  // Searching & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Detail views
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [openedLearningModule, setOpenedLearningModule] = useState<number | null>(null);
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);

  // Submission form states
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [projectLink, setProjectLink] = useState('');

  const selectedEvent = events.find(e => e.id === selectedEventId);

  // List of cities for the monument row
  const cities = [
    { name: 'Bengaluru', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Mumbai', img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'New Delhi', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Chennai', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Hyderabad', img: 'https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=150&h=150&q=80' }
  ];

  const categories = ['All', 'AI', 'PM', 'UI/UX', 'Growth'];

  // Registered events list
  const registeredEvents = events.filter(evt => 
    user?.registeredEvents.some(reg => reg.eventId === evt.id)
  );

  // Filtering logic
  const filteredEvents = events.filter(evt => {
    // Correct event type filter
    if (activeTab === 'meetups' && evt.type !== 'meetup') return false;
    if (activeTab === 'competitions' && evt.type !== 'competition') return false;
    
    // Search query
    const matchQuery = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       evt.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // City filter
    const matchCity = selectedCity ? evt.city === selectedCity : true;

    // Category filter
    const matchCategory = selectedCategory === 'All' ? true : evt.category === selectedCategory;

    return matchQuery && matchCity && matchCategory;
  });

  const getRegistrationDetails = (eventId: string) => {
    return user?.registeredEvents.find(reg => reg.eventId === eventId);
  };

  const handleOpenRegistration = () => {
    if (!user) {
      alert('Please join the community/login first using the sidebar CTA!');
      return;
    }
    setIsRegModalOpen(true);
  };

  const handleProjectSubmit = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!projectTitle || !projectLink) {
      alert('Project Title and Repository/Prototype Link are required.');
      return;
    }
    submitProject(eventId, {
      title: projectTitle,
      description: projectDesc,
      link: projectLink
    });
    setProjectTitle('');
    setProjectDesc('');
    setProjectLink('');
  };

  return (
    <div>
      {selectedEventId && selectedEvent ? (
        openedLearningModule !== null ? (
          /* LEARNING MODULE VIEWER */
          <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', minHeight: '600px', color: '#FFF', background: '#0F0F12', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
            {/* Top Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#111827' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <button onClick={() => setOpenedLearningModule(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background='none'}>
                  ← Back to Console
                </button>
                <span>/</span>
                <span>{selectedEvent.title}</span>
                <span>/</span>
                <span style={{ color: '#FFF' }}>Module {openedLearningModule}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button style={{ background: '#FFF', color: '#000', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Lessons</button>
                <button style={{ background: 'transparent', color: '#FFF', border: 'none', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }} onClick={() => alert('Notes tab clicked (Dummy feature)')}>Notes</button>
              </div>
            </div>

            {/* Split Content Area */}
            {(() => {
              const lessons = MODULE_LESSONS[openedLearningModule] || [];
              const activeLesson = lessons[activeLessonIndex] || { title: 'Unknown Lesson', type: 'video', duration: '0m', content: '' };
              const isLastLesson = activeLessonIndex === lessons.length - 1;

              return (
                <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                  {/* Left Column: Lesson Content */}
                  <div style={{ flex: 1, padding: '40px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ 
                        background: activeLesson.type === 'video' ? 'rgba(56, 189, 248, 0.1)' : activeLesson.type === 'reading' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(234, 179, 8, 0.1)', 
                        color: activeLesson.type === 'video' ? 'var(--accent-cyan)' : activeLesson.type === 'reading' ? 'var(--accent-violet)' : '#EAB308', 
                        padding: '6px 12px', 
                        borderRadius: '999px', 
                        fontSize: '12px', 
                        fontWeight: '700', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.05em' 
                      }}>
                        {activeLesson.type === 'video' ? 'Video Lesson' : activeLesson.type === 'reading' ? 'Reading Material' : 'Required Assignment'}
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{activeLesson.duration}</span>
                    </div>

                    <h1 style={{ fontSize: '32px', fontWeight: '800', lineHeight: '1.2', color: '#FFF' }}>{activeLesson.title}</h1>

                    {/* Lesson Content Area */}
                    <div style={{ flex: 1 }}>
                      {activeLesson.type === 'video' && (
                        <div style={{ 
                          width: '100%', 
                          aspectRatio: '16/9', 
                          background: 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)', 
                          borderRadius: '16px', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          cursor: 'pointer', 
                          position: 'relative', 
                          overflow: 'hidden',
                          boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                        }}
                        onClick={() => alert('Playing video... (Dummy interaction)')}
                        >
                          <div style={{ 
                            width: '80px', 
                            height: '80px', 
                            borderRadius: '50%', 
                            background: '#FFF', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            boxShadow: '0 0 30px rgba(255,255,255,0.3)', 
                            zIndex: 2
                          }}>
                            <Play size={32} style={{ color: '#000', marginLeft: '4px' }} />
                          </div>
                          <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', zIndex: 2, display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <span style={{ fontSize: '13px', fontWeight: '600' }}>0:00 / {activeLesson.duration}</span>
                            <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '999px', overflow: 'hidden' }}>
                              <div style={{ width: '0%', height: '100%', background: 'var(--accent-cyan)' }}></div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeLesson.type === 'reading' && (
                        <div style={{ 
                          background: 'rgba(255,255,255,0.02)', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          borderRadius: '16px', 
                          padding: '32px', 
                          lineHeight: '1.8', 
                          fontSize: '16px', 
                          color: '#E5E7EB',
                          boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                        }}>
                          <p style={{ marginBottom: '20px' }}>{activeLesson.content}</p>
                          <p style={{ marginBottom: '20px' }}>
                            Effective reading and assimilation of resources is key to implementing standard frameworks. Product management decisions are highly context-dependent, and the tools you use should match the needs of your engineering, design, and marketing counterparts.
                          </p>
                          <p>
                            Take notes as you read. Once you have absorbed the main ideas, proceed to the assignment task to demonstrate your knowledge in practice.
                          </p>
                        </div>
                      )}

                      {activeLesson.type === 'assignment' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                          <div style={{ 
                            background: 'rgba(255,255,255,0.02)', 
                            border: '1px solid rgba(255,255,255,0.05)', 
                            borderRadius: '16px', 
                            padding: '32px', 
                            lineHeight: '1.8', 
                            fontSize: '16px', 
                            color: '#E5E7EB'
                          }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#FFF', marginBottom: '12px' }}>Assignment Overview</h3>
                            <p style={{ marginBottom: '20px' }}>{activeLesson.content}</p>
                            <div style={{ padding: '16px', background: 'rgba(255, 193, 7, 0.05)', border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                              <Info size={20} style={{ color: '#FFC107', flexShrink: 0, marginTop: '2px' }} />
                              <div style={{ fontSize: '14px', color: '#E9C46A' }}>
                                This assignment must be submitted to unlock the next module in your checklist. Our evaluation team will review your submission and award your completion certificate upon verification.
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)' }}>Figma or GitHub submission link</label>
                            <input 
                              type="url" 
                              placeholder="https://figma.com/file/... or https://github.com/..." 
                              style={{ width: '100%', padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#FFF', outline: 'none', fontSize: '14px' }}
                              defaultValue=""
                              id="assignment-submission-url"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Navigation Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <button 
                        disabled={activeLessonIndex === 0}
                        onClick={() => setActiveLessonIndex(activeLessonIndex - 1)}
                        style={{ 
                          background: 'rgba(255,255,255,0.05)', 
                          border: '1px solid rgba(255,255,255,0.1)', 
                          color: activeLessonIndex === 0 ? 'rgba(255,255,255,0.2)' : '#FFF', 
                          padding: '12px 24px', 
                          borderRadius: '10px', 
                          fontSize: '14px', 
                          fontWeight: '600', 
                          cursor: activeLessonIndex === 0 ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <ChevronLeft size={16} /> Previous
                      </button>

                      {isLastLesson ? (
                        <button 
                          onClick={() => {
                            if (!completedModules.includes(openedLearningModule)) {
                              setCompletedModules([...completedModules, openedLearningModule]);
                            }
                            alert(`Module ${openedLearningModule} completed! Next module unlocked.`);
                            setOpenedLearningModule(null);
                          }}
                          style={{ 
                            background: 'var(--gradient-primary)', 
                            border: 'none', 
                            color: '#000', 
                            padding: '14px 28px', 
                            borderRadius: '10px', 
                            fontSize: '14px', 
                            fontWeight: '700', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)'
                          }}
                        >
                          Submit & Unlock Next Module <Check size={16} />
                        </button>
                      ) : (
                        <button 
                          onClick={() => setActiveLessonIndex(activeLessonIndex + 1)}
                          style={{ 
                            background: 'rgba(255,255,255,0.1)', 
                            border: '1px solid transparent', 
                            color: '#FFF', 
                            padding: '12px 28px', 
                            borderRadius: '10px', 
                            fontSize: '14px', 
                            fontWeight: '600', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          Next Lesson <ChevronRight size={16} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Syllabus Sidebar */}
                  <div style={{ width: '320px', borderLeft: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                    <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-faded)', fontWeight: '700' }}>Module Syllabus</h4>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px', color: '#FFF' }}>Course Checklist</h3>
                    </div>
                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {lessons.map((lesson, idx) => {
                        const isActive = idx === activeLessonIndex;
                        return (
                          <div 
                            key={idx}
                            onClick={() => setActiveLessonIndex(idx)}
                            style={{ 
                              padding: '16px', 
                              borderRadius: '12px', 
                              background: isActive ? 'rgba(255,255,255,0.05)' : 'transparent', 
                              border: isActive ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
                              cursor: 'pointer',
                              display: 'flex',
                              gap: '12px',
                              alignItems: 'flex-start',
                              transition: 'all 0.2s'
                            }}
                          >
                            <div style={{ marginTop: '2px', color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)' }}>
                              {lesson.type === 'video' ? <Play size={16} /> : lesson.type === 'reading' ? <BookOpen size={16} /> : <FileText size={16} />}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '13px', fontWeight: isActive ? '700' : '500', color: isActive ? '#FFF' : 'var(--text-secondary)' }}>
                                {lesson.title}
                              </div>
                              <div style={{ fontSize: '11px', color: 'var(--text-faded)', marginTop: '4px' }}>
                                {lesson.duration}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        ) : (
          /* DETAILED EVENTS WORKSPACE */
          <div>
          {/* Breadcrumbs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            <button onClick={() => setSelectedEventId(null)} style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer' }}>
              Events
            </button>
            <span>/</span>
            <span>{selectedEvent.title}</span>
          </div>

          {/* If registered and in 'My Participation' mode, show Registered Event Console */}
          {activeTab === 'my-participation' && getRegistrationDetails(selectedEvent.id) ? (
            
            /* POST-REGISTRATION WORKSPACE CONSOLE — No inner sidebar, just the content panel */
            <div style={{ background: 'var(--bg-console)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '32px' }}>
              
              {/* Console: Summary */}
              {consoleSubTab === 'summary' && (
                <div>
                  <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '16px' }}>About the {selectedEvent.type}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '24px' }}>
                    {selectedEvent.about}
                  </p>
                  
                  <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Event Agenda</h4>
                  {selectedEvent.formatDetails ? (
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedEvent.formatDetails.map((detail, idx) => (
                        <li key={idx} style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ width: '6px', height: '6px', background: 'var(--accent-blue)', borderRadius: '50%' }}></span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: '14px', color: 'var(--text-faded)' }}>Review rules and updates for schedule blocks.</p>
                  )}
                </div>
              )}

              {/* Console: Live Updates */}
              {consoleSubTab === 'updates' && (
                <div>
                  <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '24px' }}>Announcements Board</h3>
                  {selectedEvent.updates.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {selectedEvent.updates.map((update, idx) => (
                        <div key={idx} style={{ borderLeft: '3px solid var(--accent-cyan)', paddingLeft: '16px', padding: '4px 0' }}>
                          <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {update.date}
                          </div>
                          <p style={{ fontSize: '14px', color: 'var(--text-primary)', marginTop: '4px', lineHeight: '1.5' }}>
                            {update.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '14px', color: 'var(--text-faded)', textAlign: 'center', padding: '40px 0' }}>
                      No updates posted yet by organizers. Check back closer to the date!
                    </p>
                  )}
                </div>
              )}

              {/* Console: Tasks Checklist */}
              {consoleSubTab === 'tasks' && (
                <>
                  <div style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.05)', 
                  borderRadius: '24px', 
                  padding: '40px',
                  display: 'flex',
                  gap: '48px',
                  flexWrap: 'wrap'
                }}>
                  {/* Left Intro Block */}
                  <div style={{ flex: '1 1 280px', maxWidth: '320px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '999px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                      <span style={{ color: '#FCD34D' }}>✦</span> Recommended for your goal
                    </div>
                    <h3 className="serif-title" style={{ fontSize: '32px', marginBottom: '16px', lineHeight: '1.2' }}>
                      {selectedEvent.type === 'meetup' ? 'Preparatory Prerequisites' : 'Milestone Checklist'}
                    </h3>
                    <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '24px' }}>
                      Follow a proven path to complete your event requirements and secure your verification.
                    </p>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                      <span>Edit goal</span>
                      <span style={{ fontSize: '12px' }}>✎</span>
                    </div>
                  </div>

                  {/* Right Timeline Block */}
                  <div style={{ flex: '2 1 500px', display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '16px' }}>
                    {(selectedEvent.type === 'meetup' ? selectedEvent.prereqTasks : selectedEvent.todos || []).map((task, idx) => {
                      const isCompleted = getRegistrationDetails(selectedEvent.id)?.completedTasks.includes(task);
                      return (
                        <div key={idx} style={{ flex: '0 0 240px', display: 'flex', flexDirection: 'column' }}>
                          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                            Step {idx + 1}
                          </div>
                          {/* Timeline Graphics */}
                          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: isCompleted ? '#FFF' : 'var(--bg-console)', border: isCompleted ? '2px solid #FFF' : '2px solid rgba(255,255,255,0.2)', flexShrink: 0, zIndex: 1, boxShadow: isCompleted ? '0 0 10px rgba(255,255,255,0.5)' : 'none' }}></div>
                            <div style={{ flex: 1, height: '1px', borderBottom: '1px dashed rgba(255,255,255,0.2)', marginLeft: '-6px', zIndex: 0 }}></div>
                          </div>
                          
                          {/* Content */}
                          <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px', color: isCompleted ? 'var(--text-secondary)' : '#FFF', textDecoration: isCompleted ? 'line-through' : 'none', lineHeight: '1.3' }}>
                            {task}
                          </h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '24px', flex: 1 }}>
                            Complete this action item to unlock the next phase of your journey.
                          </p>
                          
                          <button
                            onClick={() => toggleTaskCompletion(selectedEvent.id, task)}
                            style={{
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: isCompleted ? 'var(--text-secondary)' : '#FFF',
                              padding: '10px 16px',
                              borderRadius: '8px',
                              fontSize: '13px',
                              fontWeight: '600',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                              transition: 'var(--transition-smooth)',
                              marginTop: 'auto'
                            }}
                            onMouseEnter={(e) => { if(!isCompleted) e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
                            onMouseLeave={(e) => { if(!isCompleted) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                          >
                            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                            {!isCompleted && <span>→</span>}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Vertical Timeline Modules Section */}
                <div style={{ marginTop: '48px' }}>
                  <div style={{ marginBottom: '32px' }}>
                    <h3 className="serif-title" style={{ fontSize: '28px', marginBottom: '8px' }}>Learning Modules</h3>
                    <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>Complete these modules sequentially to unlock the final assignment.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {[
                      { id: 1, title: 'Foundations of the Role', time: '1 hr 20 mins', loc: 'Video Lessons', guests: 'Module 1', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=300&q=80', unlocked: true },
                      { id: 2, title: 'Core Functions & Metrics', time: '2 hr 15 mins', loc: 'Interactive Session', guests: 'Module 2', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80', unlocked: false },
                      { id: 3, title: 'Navigating Org Structures', time: '45 mins', loc: 'Reading & Quiz', guests: 'Module 3', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80', unlocked: false },
                      { id: 4, title: 'Stage-by-Stage Breakdown', time: '1 hr 10 mins', loc: 'Video Lessons', guests: 'Module 4', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=300&q=80', unlocked: false },
                      { id: 5, title: 'Executing the Playbook', time: '2 hr 0 mins', loc: 'Case Study', guests: 'Module 5', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=300&q=80', unlocked: false },
                      { id: 6, title: 'Tooling & Automation', time: '1 hr 30 mins', loc: 'Hands-on Lab', guests: 'Module 6', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80', unlocked: false },
                      { id: 7, title: 'Final Assignment & Review', time: '3 hr 0 mins', loc: 'Assignment', guests: 'Module 7', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=300&q=80', unlocked: false }
                    ].map((mod) => {
                      const isUnlocked = mod.id === 1 || completedModules.includes(mod.id - 1);
                      const isCompleted = completedModules.includes(mod.id);
                      return (
                      <div key={mod.id} style={{ display: 'flex', gap: '32px', opacity: isUnlocked ? 1 : 0.4 }}>
                        <div style={{ flex: '0 0 80px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '16px' }}>
                          <div style={{ fontSize: '16px', fontWeight: '700', color: '#FFF' }}>{mod.guests}</div>
                          <div style={{ fontSize: '13px', color: isCompleted ? 'var(--accent-cyan)' : 'var(--text-secondary)', marginTop: '4px', fontWeight: '600' }}>
                            {isCompleted ? 'Completed' : 'Required'}
                          </div>
                        </div>

                        {/* Vertical Dashed Line */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: isCompleted ? 'var(--accent-cyan)' : (isUnlocked ? '#FFF' : '#333'), border: isCompleted ? '2px solid var(--accent-cyan)' : '2px solid #000', marginTop: '20px', zIndex: 2, boxShadow: isUnlocked ? '0 0 10px rgba(255,255,255,0.2)' : 'none' }}></div>
                          <div style={{ width: '2px', flex: 1, background: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.15) 0, rgba(255,255,255,0.15) 6px, transparent 6px, transparent 12px)', marginTop: '8px', marginBottom: '-40px' }}></div>
                        </div>

                        {/* Right Card */}
                        <div style={{ flex: 1, background: '#1A1A1C', border: isUnlocked ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.02)', borderRadius: '16px', display: 'flex', overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s', cursor: isUnlocked ? 'pointer' : 'not-allowed' }} 
                             onMouseEnter={(e) => { if(isUnlocked) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'; } }} 
                             onMouseLeave={(e) => { if(isUnlocked) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; } }}
                             onClick={() => {
                               if(isUnlocked) {
                                 setOpenedLearningModule(mod.id);
                                 setActiveLessonIndex(0);
                               }
                             }}
                        >
                          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '500' }}>{mod.time}</div>
                            <h4 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px', color: isUnlocked ? '#FFF' : 'var(--text-secondary)' }}>{mod.title}</h4>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                              <span style={{ fontSize: '16px' }}>📍</span> {mod.loc}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                              <span style={{ fontSize: '16px' }}>👥</span> Core Requirement
                            </div>

                            <button style={{ 
                              background: isCompleted ? 'rgba(56, 189, 248, 0.1)' : (isUnlocked ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)'), 
                              border: isCompleted ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent', 
                              color: isCompleted ? 'var(--accent-cyan)' : (isUnlocked ? '#FFF' : 'var(--text-faded)'), 
                              padding: '10px 24px', 
                              borderRadius: '8px', 
                              fontSize: '13px', 
                              fontWeight: '600', 
                              cursor: isUnlocked ? 'pointer' : 'not-allowed', 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '8px',
                              alignSelf: 'flex-start',
                              marginTop: 'auto',
                              transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => { if(isUnlocked && !isCompleted) e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
                            onMouseLeave={(e) => { if(isUnlocked && !isCompleted) e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                            >
                              <span>{isCompleted ? 'Completed' : (isUnlocked ? 'Start Module' : 'Locked')}</span>
                              {isUnlocked && !isCompleted && <span>→</span>}
                              {isCompleted && <span>✓</span>}
                            </button>
                          </div>
                          
                          {/* Card Image */}
                          <div style={{ width: '220px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={mod.img} alt={mod.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', opacity: isUnlocked ? 1 : 0.5, filter: isUnlocked ? 'none' : 'grayscale(100%)' }} />
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

              {/* Console: Resource Center */}
              {consoleSubTab === 'resources' && (
                <div>
                  <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>Reference Materials</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Slide decks, Figma templates, datasets, and post-event recordings.
                  </p>

                  {selectedEvent.resources.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                      {selectedEvent.resources.map((res, idx) => (
                        <a
                          key={idx}
                          href={res.link}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: '16px',
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '12px',
                            textDecoration: 'none',
                            color: 'var(--text-primary)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            transition: 'var(--transition-smooth)'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
                          onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}
                        >
                          <FileCode size={24} className="text-gradient" />
                          <span style={{ fontSize: '14px', fontWeight: '600' }}>{res.title}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                            {res.type}
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '14px', color: 'var(--text-faded)', textAlign: 'center', padding: '40px 0' }}>
                      No learning assets uploaded yet. Organizers post these during and after the session!
                    </p>
                  )}
                </div>
              )}

              {/* Console: Project Submission */}
              {consoleSubTab === 'submission' && (
                <div>
                  <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>Final Deliverable</h3>
                  
                  {/* Submission status banner */}
                  {getRegistrationDetails(selectedEvent.id)?.submission ? (
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10B981', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={20} />
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700' }}>Project Successfully Submitted!</div>
                        <div style={{ fontSize: '12px', opacity: 0.8 }}>
                          Submitted on: {getRegistrationDetails(selectedEvent.id)?.submission?.submittedAt}. Currently: **Under Evaluation**.
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)', color: '#F59E0B', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Info size={20} />
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700' }}>Deliverable Pending</div>
                        <div style={{ fontSize: '12px', opacity: 0.8 }}>Please submit your GitHub repository/Figma prototype links.</div>
                      </div>
                    </div>
                  )}

                  {/* submission detail or submission form */}
                  {getRegistrationDetails(selectedEvent.id)?.submission ? (
                    <div style={{ padding: '16px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Project Title</div>
                      <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>{getRegistrationDetails(selectedEvent.id)?.submission?.title}</div>
                      
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Description</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>{getRegistrationDetails(selectedEvent.id)?.submission?.description}</div>

                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Repository / Prototype Link</div>
                      <a href={getRegistrationDetails(selectedEvent.id)?.submission?.link} target="_blank" rel="noreferrer" style={{ fontSize: '14px', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                        <Link size={14} />
                        <span>View Submitted Assets</span>
                      </a>
                    </div>
                  ) : (
                    <form onSubmit={(e) => handleProjectSubmit(e, selectedEvent.id)}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                            Project Title
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. NeoSave - Savings App for GenZ"
                            value={projectTitle}
                            onChange={(e) => setProjectTitle(e.target.value)}
                            style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
                            required
                          />
                        </div>
                        
                        <div>
                          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                            Short Description
                          </label>
                          <textarea
                            placeholder="Describe the solution core, user flows, and features built..."
                            value={projectDesc}
                            onChange={(e) => setProjectDesc(e.target.value)}
                            style={{ width: '100%', height: '100px', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', fontFamily: 'inherit', resize: 'none' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                            Prototype / Repository URL
                          </label>
                          <input
                            type="url"
                            placeholder="e.g. https://github.com/my-profile/repo or figma.com/file"
                            value={projectLink}
                            onChange={(e) => setProjectLink(e.target.value)}
                            style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
                            required
                          />
                        </div>

                        <button type="submit" className="sidebar-btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'max-content', padding: '12px 24px', background: '#0077FF', border: 'none', alignSelf: 'flex-start' }}>
                          <Send size={14} />
                          <span>Submit Project</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

            </div>
          ) : (
            
            /* PRE-REGISTRATION DETAILS PAGE (ASYMMETRIC COLUMNS) */
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'flex-start' }}>
              {/* Left Column - Cover, Registration, Host Details */}
              <div style={{ flex: '1 1 300px', maxWidth: '360px', position: 'sticky', top: '100px' }}>
                <img
                  src={selectedEvent.coverImage}
                  alt={selectedEvent.title}
                  style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}
                />

                {/* Host profile */}
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={selectedEvent.speaker.avatar}
                    alt={selectedEvent.speaker.name}
                    style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>HOSTED BY</div>
                    <div style={{ fontSize: '15px', fontWeight: '700' }}>{selectedEvent.speaker.name}</div>
                  </div>
                </div>

                {/* Register Button */}
                {user?.registeredEvents.some(r => r.eventId === selectedEvent.id) ? (
                  <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '16px', borderRadius: '9999px', textAlign: 'center', fontWeight: '700', fontSize: '14px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    ✓ Enrolled & Paid
                  </div>
                ) : (
                  <button onClick={handleOpenRegistration} className="sidebar-btn-outline" style={{ background: '#0077FF', border: 'none', padding: '16px' }}>
                    Register for Event →
                  </button>
                )}
              </div>

              {/* Right Column - Core Descriptions */}
              <div style={{ flex: '2 1 480px' }}>
                <h1 className="serif-title" style={{ fontSize: '36px', lineHeight: '1.25', marginBottom: '24px' }}>
                  {selectedEvent.title}
                </h1>

                {/* Grid info cards (2x2 widgets) */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '40px' }}>
                  {[
                    { label: 'Date / Time', val: selectedEvent.date, icon: Calendar },
                    { label: 'Platform Medium', val: `${selectedEvent.format} Meeting`, icon: Monitor },
                    { label: 'Audience Group', val: selectedEvent.audience, icon: Users },
                    { label: 'Career Category', val: `${selectedEvent.category} Domain`, icon: Layers }
                  ].map((widget, idx) => {
                    const Icon = widget.icon;
                    return (
                      <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '8px', color: 'var(--accent-cyan)' }}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{widget.label}</div>
                          <div style={{ fontSize: '13px', fontWeight: '600' }}>{widget.val}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Speaker Details card */}
                <div style={{ background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px', marginBottom: '40px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                    <img
                      src={selectedEvent.speaker.avatar}
                      alt={selectedEvent.speaker.name}
                      style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '700' }}>{selectedEvent.speaker.name}</h4>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{selectedEvent.speaker.role}</p>
                    </div>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {selectedEvent.speaker.bio}
                  </p>
                </div>

                <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '12px' }}>Event Outline</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '32px' }}>
                  {selectedEvent.about}
                </p>

                {selectedEvent.formatDetails && (
                  <>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Session Breakdown</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {selectedEvent.formatDetails.map((step, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', flexShrink: 0 }}>
                            {idx + 1}
                          </div>
                          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{step}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

              </div>
            </div>
          )}

          {/* Registration Modal Integration */}
          {isRegModalOpen && (
            <RegistrationModal
              event={selectedEvent}
              isOpen={isRegModalOpen}
              onClose={() => setIsRegModalOpen(false)}
              onSuccess={() => {
                setIsRegModalOpen(false);
                setActiveTab('my-participation');
                setConsoleSubTab('summary');
              }}
            />
          )}
        </div>
      )) : (
        
        /* BROWSE DIRECTORY VIEW */
        <div>
          {/* Header controls */}
          <div className="app-header">
            <div>
              <h2 className="serif-title" style={{ fontSize: '32px', marginBottom: '4px' }}>
                {activeTab === 'meetups' ? 'Upcoming Meetups' : activeTab === 'competitions' ? 'Live Competitions' : 'My Registered Events'}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                {activeTab === 'my-participation' ? 'Review active tasks, updates, and templates for enrolled sprints.' : 'Acquire practical skills and build real-world project portfolios.'}
              </p>
            </div>

            {activeTab !== 'my-participation' && (
              <div className="search-input-wrapper">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
            )}
          </div>

          {/* City monument filter row (Only for Browse) */}
          {activeTab !== 'my-participation' && (
            <div>
              <h4 style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--text-faded)', marginBottom: '16px' }}>
                Filter by Location
              </h4>
              <div className="cities-row">
                <div
                  onClick={() => setSelectedCity(null)}
                  className="city-card"
                  style={{ border: !selectedCity ? '1px solid var(--accent-cyan)' : undefined }}
                >
                  <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=150&h=150&q=80" alt="All Cities" />
                  <div className="city-card-overlay">
                    <div className="city-card-name">All Locations</div>
                  </div>
                </div>

                {cities.map((city) => (
                  <div
                    key={city.name}
                    onClick={() => setSelectedCity(city.name)}
                    className="city-card"
                    style={{ border: selectedCity === city.name ? '1px solid var(--accent-cyan)' : undefined }}
                  >
                    <img src={city.img} alt={city.name} />
                    <div className="city-card-overlay">
                      <div className="city-card-name">{city.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Categorical pills (Only for Browse) */}
          {activeTab !== 'my-participation' && (
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                >
                  <span>{cat} Sprints</span>
                </button>
              ))}
            </div>
          )}

          {/* Event List Grids */}
          {activeTab === 'my-participation' ? (
            registeredEvents.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' }}>
                {registeredEvents.map((evt) => {
                  const totalTasks = evt.type === 'meetup' ? evt.prereqTasks.length : evt.todos?.length || 1;
                  const completedTasks = getRegistrationDetails(evt.id)?.completedTasks.length || 0;
                  const progressPct = (completedTasks / totalTasks) * 100;
                  
                  return (
                    <div 
                      key={evt.id} 
                      onClick={() => {
                        setSelectedEventId(evt.id);
                        setConsoleSubTab('summary');
                      }}
                      style={{ 
                        background: 'linear-gradient(180deg, #F9FAFB 0%, #E5E7EB 100%)',
                        borderRadius: '20px',
                        padding: '24px',
                        color: '#111827',
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                      }}
                    >
                      {/* Top row: Icon + Stats Box */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                        {/* Icon Box */}
                        <div style={{ width: '72px', height: '72px', background: 'linear-gradient(135deg, #FFFFFF 0%, #F3F4F6 100%)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', flexShrink: 0, overflow: 'hidden' }}>
                          <img src={evt.coverImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        
                        {/* Stats Pill */}
                        <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                          <div style={{ display: 'flex', gap: '16px' }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>0 mins</div>
                              <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px', fontWeight: '500' }}>Your watch time</div>
                            </div>
                            <div style={{ width: '1px', background: '#F3F4F6' }}></div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>{completedTasks}/{totalTasks}</div>
                              <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px', fontWeight: '500' }}>Tasks completed</div>
                            </div>
                          </div>
                          {/* Progress Bar inside Stats Box */}
                          <div style={{ background: '#F3F4F6', height: '6px', borderRadius: '999px', overflow: 'hidden', width: '100%' }}>
                            <div style={{ background: '#D1D5DB', height: '100%', width: `${progressPct}%`, borderRadius: '999px', transition: 'width 0.5s ease' }}></div>
                          </div>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div style={{ marginTop: '8px' }}>
                        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px', color: '#111827', letterSpacing: '-0.02em' }}>{evt.title}</h3>
                        <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {evt.description}
                        </p>
                      </div>

                      {/* Bottom row: Resume Button */}
                      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', paddingTop: '12px' }}>
                        <button style={{ background: '#000000', color: '#FFFFFF', border: 'none', padding: '12px 24px', borderRadius: '9999px', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#1F2937'} onMouseLeave={(e) => e.currentTarget.style.background = '#000000'}>
                          <span>Resume</span>
                          <span style={{ fontSize: '16px' }}>→</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px 40px', background: 'rgba(255,255,255,0.01)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>No registrations found</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  You have not registered for any meetups or competitions yet. Explore upcoming events!
                </p>
                <button onClick={() => setActiveTab('meetups')} className="sidebar-btn-outline" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>
                  Explore Meetups
                </button>
              </div>
            )
          ) : (
            filteredEvents.length > 0 ? (
              <div className="event-grid">
                {filteredEvents.map((evt) => (
                  <div key={evt.id} className="event-card" onClick={() => setSelectedEventId(evt.id)}>
                    <img src={evt.coverImage} alt={evt.title} className="event-card-img" />
                    <div className="event-card-content">
                      <span className="event-card-tag">{evt.type}</span>
                      <h3 className="event-card-title">{evt.title}</h3>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {evt.description}
                      </p>
                      <div className="event-card-meta">
                        <span>{evt.format} ({evt.category})</span>
                        <span>{evt.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-faded)' }}>
                No events match your criteria. Try resetting search filters or city queries!
              </div>
            )
          )}

        </div>
      )}

    </div>
  );
};
