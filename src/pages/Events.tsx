import React, { useState } from 'react';
import { Search, Calendar, Monitor, Users, Layers, Send, Link, FileCode, CheckCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

import { RegistrationModal } from '../components/RegistrationModal';

export const Events: React.FC = () => {
  const { events, user, toggleTaskCompletion, submitProject } = useApp();
  
  // Navigation State: 'meetups' | 'competitions' | 'my-participation'
  const [activeTab, setActiveTab] = useState<'meetups' | 'competitions' | 'my-participation'>('meetups');
  
  // Searching & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Detail views
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);

  // Registered Event Console states
  const [consoleSubTab, setConsoleSubTab] = useState<'summary' | 'updates' | 'tasks' | 'submission' | 'resources'>('summary');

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
    <div style={{ display: 'flex', gap: '40px' }}>
      
      {/* Mini Inner Sidebar (Meetups / Competitions / My Participation) */}
      <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '8px', borderRight: '1px solid rgba(255,255,255,0.05)', paddingRight: '20px' }}>
        {[
          { id: 'meetups', name: 'Meetups' },
          { id: 'competitions', name: 'Competitions' },
          { id: 'my-participation', name: 'My Participation' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id as any);
              setSelectedEventId(null);
            }}
            style={{
              padding: '12px 16px',
              borderRadius: '8px',
              border: 'none',
              textAlign: 'left',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === item.id ? 'rgba(255,255,255,0.05)' : 'transparent',
              color: activeTab === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              transition: 'var(--transition-smooth)'
            }}
          >
            {item.name}
            {item.id === 'my-participation' && registeredEvents.length > 0 && (
              <span style={{ marginLeft: '8px', background: 'var(--accent-blue)', color: '#FFF', fontSize: '11px', borderRadius: '999px', padding: '2px 8px' }}>
                {registeredEvents.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Workspace content */}
      <div style={{ flex: 1 }}>
        {selectedEventId && selectedEvent ? (
          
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
              
              /* POST-REGISTRATION WORKSPACE CONSOLE */
              <div style={{ display: 'flex', gap: '32px' }}>
                {/* Console Sidebar Navigation */}
                <div style={{ width: '180px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { id: 'summary', name: 'Overview / Summary' },
                    { id: 'updates', name: 'Live Updates' },
                    { id: 'tasks', name: selectedEvent.type === 'meetup' ? 'Prerequisite Tasks' : 'To-Do Milestones' },
                    ...(selectedEvent.type === 'competition' ? [{ id: 'submission', name: 'Project Submission' }] : []),
                    { id: 'resources', name: 'Resource Center' }
                  ].map((subTab) => (
                    <button
                      key={subTab.id}
                      onClick={() => setConsoleSubTab(subTab.id as any)}
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: 'none',
                        textAlign: 'left',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        background: consoleSubTab === subTab.id ? 'rgba(0, 119, 255, 0.1)' : 'transparent',
                        color: consoleSubTab === subTab.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      {subTab.name}
                    </button>
                  ))}
                </div>

                {/* Console Subtab Contents */}
                <div style={{ flex: 1, background: 'var(--bg-console)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '32px' }}>
                  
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
                    <div>
                      <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>
                        {selectedEvent.type === 'meetup' ? 'Preparatory Prerequisites' : 'Milestone Checklist'}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                        Complete these items to prepare for verification checks and awards.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {(selectedEvent.type === 'meetup' ? selectedEvent.prereqTasks : selectedEvent.todos || []).map((task, idx) => {
                          const isCompleted = getRegistrationDetails(selectedEvent.id)?.completedTasks.includes(task);
                          return (
                            <label
                              key={idx}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '16px',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'var(--transition-smooth)'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}
                            >
                              <input
                                type="checkbox"
                                checked={isCompleted || false}
                                onChange={() => toggleTaskCompletion(selectedEvent.id, task)}
                                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                              />
                              <span style={{
                                fontSize: '14px',
                                textDecoration: isCompleted ? 'line-through' : 'none',
                                color: isCompleted ? 'var(--text-faded)' : 'var(--text-primary)'
                              }}>
                                {task}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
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
              />
            )}
          </div>
        ) : (
          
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
                <div className="event-grid">
                  {registeredEvents.map((evt) => (
                    <div key={evt.id} className="event-card" onClick={() => {
                      setSelectedEventId(evt.id);
                      setConsoleSubTab('summary');
                    }}>
                      <img src={evt.coverImage} alt={evt.title} className="event-card-img" />
                      <div className="event-card-content">
                        <span className="event-card-tag">{evt.type}</span>
                        <h3 className="event-card-title">{evt.title}</h3>
                        
                        {/* Task completion progress bar */}
                        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                            <span>Workspace Tasks</span>
                            <span>
                              {getRegistrationDetails(evt.id)?.completedTasks.length || 0}/
                              {evt.type === 'meetup' ? evt.prereqTasks.length : evt.todos?.length || 0}
                            </span>
                          </div>
                          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '999px', overflow: 'hidden' }}>
                            <div style={{
                              height: '100%',
                              background: 'var(--accent-cyan)',
                              width: `${((getRegistrationDetails(evt.id)?.completedTasks.length || 0) / (evt.type === 'meetup' ? evt.prereqTasks.length : evt.todos?.length || 1)) * 100}%`
                            }}></div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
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

    </div>
  );
};
