import React, { useState } from 'react';
import { Plus, Send, FileCode, List } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { events, addEvent, addUpdateToEvent, addTaskToEvent, addResourceToEvent, user } = useApp();
  
  // Tab states: 'create-event' | 'post-announcement' | 'submissions'
  const [activeTab, setActiveTab] = useState<'create-event' | 'post-announcement' | 'submissions'>('create-event');

  // Event Creation states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'meetup' | 'competition'>('meetup');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80');
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState('');
  const [format, setFormat] = useState('Virtual');
  const [city, setCity] = useState('Bengaluru');
  const [category, setCategory] = useState('AI');
  const speakerName = 'Apurva Rao';
  const speakerAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80';
  const speakerBio = 'Memberships Lead at Community Hub.';
  const [customQuestions, setCustomQuestions] = useState<string[]>(['Portfolio Link']);
  const [newQuestion, setNewQuestion] = useState('');

  // Update/Announcements/Task states
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || '');
  const [announcementText, setAnnouncementText] = useState('');
  const [taskText, setTaskText] = useState('');
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceLink, setResourceLink] = useState('');
  const [resourceType, setResourceType] = useState('document');

  // Notification banners
  const [notif, setNotif] = useState('');

  const handleAddQuestion = () => {
    if (newQuestion.trim()) {
      setCustomQuestions([...customQuestions, newQuestion.trim()]);
      setNewQuestion('');
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date || !duration) {
      alert('Fill all required event details.');
      return;
    }
    
    addEvent({
      title,
      description,
      type,
      coverImage,
      date,
      duration,
      format,
      city,
      category,
      audience: 'Public',
      speaker: {
        name: speakerName,
        avatar: speakerAvatar,
        role: type === 'meetup' ? 'Lead Speaker' : 'Judges Panel',
        bio: speakerBio
      },
      about: description,
      customQuestions,
      todos: type === 'competition' ? ['Phase 1 Solution Pitch', 'Phase 2 Prototypes'] : []
    });

    setTitle('');
    setDescription('');
    setDate('');
    setDuration('');
    setNotif('✓ Event Scaffolded Successfully!');
    setTimeout(() => setNotif(''), 3000);
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !announcementText.trim()) return;
    addUpdateToEvent(selectedEventId, announcementText.trim());
    setAnnouncementText('');
    setNotif('✓ Live Update Broadcasted to Console!');
    setTimeout(() => setNotif(''), 3000);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !taskText.trim()) return;
    addTaskToEvent(selectedEventId, taskText.trim());
    setTaskText('');
    setNotif('✓ Task Added to Event Checklist!');
    setTimeout(() => setNotif(''), 3000);
  };

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !resourceTitle || !resourceLink) return;
    addResourceToEvent(selectedEventId, {
      title: resourceTitle,
      link: resourceLink,
      type: resourceType
    });
    setResourceTitle('');
    setResourceLink('');
    setNotif('✓ Asset Link Saved in Resource Center!');
    setTimeout(() => setNotif(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="app-header" style={{ marginBottom: '32px' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '32px', marginBottom: '4px' }}>Mock Administrator Dashboard</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Configure custom fields, push announcements, add tasks, and grade participants' project submissions.
          </p>
        </div>
      </div>

      {notif && (
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10B981', color: '#10B981', padding: '12px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', marginBottom: '24px' }}>
          {notif}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '32px' }}>
        {[
          { id: 'create-event', name: 'Create Event' },
          { id: 'post-announcement', name: 'Manage Updates & Assets' },
          { id: 'submissions', name: 'Grade Submissions' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '12px 24px',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid var(--accent-blue)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* TAB 1: Create Event Form */}
      {activeTab === 'create-event' && (
        <form onSubmit={handleCreateEvent} style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Event Title</label>
              <input type="text" placeholder="e.g. Cursor & Claude Code Sprint" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }} required />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Event Type</label>
              <select value={type} onChange={(e) => setType(e.target.value as any)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}>
                <option value="meetup" style={{ color: '#000' }}>Meetup</option>
                <option value="competition" style={{ color: '#000' }}>Competition</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Description / About Event</label>
            <textarea placeholder="Write full details about scheduling, prerequisites and agenda..." value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', height: '120px', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', resize: 'none', fontFamily: 'inherit' }} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Domain Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}>
                {['AI', 'PM', 'UI/UX', 'Growth'].map(c => <option key={c} value={c} style={{ color: '#000' }}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Medium Format</label>
              <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}>
                <option value="Virtual" style={{ color: '#000' }}>Virtual</option>
                <option value="In-person" style={{ color: '#000' }}>In-person</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Duration</label>
              <input type="text" placeholder="e.g. 2 hours" value={duration} onChange={(e) => setDuration(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }} required />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>City Location</label>
              <input type="text" placeholder="e.g. Pune" value={city} onChange={(e) => setCity(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Date Statement</label>
              <input type="text" placeholder="e.g. Friday, June 19, 07:00 PM IST" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }} required />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Banner Image URL</label>
              <input type="text" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }} />
            </div>
          </div>

          {/* Dynamic Questions setup */}
          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '20px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>Custom Registration Fields</h4>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <input
                type="text"
                placeholder="Add dynamic registration question (e.g. Figma Link?)"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                style={{ flex: 1, padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '6px', color: '#FFF', outline: 'none', fontSize: '13px' }}
              />
              <button
                type="button"
                onClick={handleAddQuestion}
                style={{ padding: '0 16px', background: 'var(--accent-purple)', border: 'none', borderRadius: '6px', color: '#FFF', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
              >
                Add Field
              </button>
            </div>
            
            {/* Display questions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {customQuestions.map((q, idx) => (
                <span key={idx} style={{ fontSize: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '4px 12px', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{q}</span>
                  <button type="button" onClick={() => setCustomQuestions(customQuestions.filter(x => x !== q))} style={{ background: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer', fontWeight: '700' }}>×</button>
                </span>
              ))}
            </div>
          </div>

          <button type="submit" className="sidebar-btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'max-content', padding: '14px 28px', background: '#0077FF', border: 'none', alignSelf: 'flex-start' }}>
            <Plus size={16} />
            <span>Scaffold Event Template</span>
          </button>
        </form>
      )}

      {/* TAB 2: Post announcements/tasks/resources */}
      {activeTab === 'post-announcement' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* Target Selector */}
          <div style={{ gridColumn: '1 / -1', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
              Target Event Context
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
            >
              {events.map(e => <option key={e.id} value={e.id} style={{ color: '#000' }}>[{e.type.toUpperCase()}] {e.title}</option>)}
            </select>
          </div>

          {/* Form A: Announcements */}
          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={16} className="text-gradient" />
              <span>Broadcast Update</span>
            </h4>
            <form onSubmit={handlePostAnnouncement}>
              <textarea
                placeholder="Type update message..."
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                style={{ width: '100%', height: '80px', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', resize: 'none', marginBottom: '16px', fontFamily: 'inherit' }}
                required
              />
              <button type="submit" className="sidebar-btn-outline" style={{ background: '#0077FF', border: 'none', padding: '10px 16px', fontSize: '13px' }}>
                Post Update
              </button>
            </form>
          </div>

          {/* Form B: Tasks */}
          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <List size={16} className="text-gradient-purple" />
              <span>Add Checklist Task</span>
            </h4>
            <form onSubmit={handleAddTask}>
              <input
                type="text"
                placeholder="e.g. Install GitHub Desktop Client"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none', marginBottom: '16px' }}
                required
              />
              <button type="submit" className="sidebar-btn-outline" style={{ background: 'var(--accent-purple)', border: 'none', padding: '10px 16px', fontSize: '13px' }}>
                Add Task
              </button>
            </form>
          </div>

          {/* Form C: Resources */}
          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileCode size={16} className="text-gradient" />
              <span>Save Resource Asset</span>
            </h4>
            <form onSubmit={handleAddResource}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                <input
                  type="text"
                  placeholder="Asset Title (e.g. PM Pitch Template)"
                  value={resourceTitle}
                  onChange={(e) => setResourceTitle(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
                  required
                />
                <input
                  type="url"
                  placeholder="Asset URL (e.g. docs.google.com)"
                  value={resourceLink}
                  onChange={(e) => setResourceLink(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
                  required
                />
                <select
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#FFF', outline: 'none' }}
                >
                  <option value="document" style={{ color: '#000' }}>Document Guide</option>
                  <option value="template" style={{ color: '#000' }}>Figma/Google Template</option>
                  <option value="video" style={{ color: '#000' }}>Recording Video</option>
                </select>
              </div>
              <button type="submit" className="sidebar-btn-outline" style={{ background: '#0077FF', border: 'none', padding: '10px 16px', fontSize: '13px' }}>
                Save Asset Link
              </button>
            </form>
          </div>

        </div>
      )}

      {/* TAB 3: Grade / View Deliverables */}
      {activeTab === 'submissions' && (
        <div>
          <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '16px' }}>Participant Deliverables</h3>
          
          {user?.registeredEvents.some(r => r.submission) ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {user.registeredEvents.filter(r => r.submission).map((reg, idx) => {
                const targetEvent = events.find(e => e.id === reg.eventId);
                return (
                  <div key={idx} style={{ background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--accent-cyan)', fontWeight: '700' }}>
                          EVENT: {targetEvent?.title.split(':')[0]}
                        </span>
                        <h4 style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px' }}>
                          Submitted by: {user.name} ({user.email})
                        </h4>
                      </div>
                      <span style={{ fontSize: '12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '4px 12px', borderRadius: '4px', fontWeight: '700' }}>
                        Paid & Submitted
                      </span>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px', marginTop: '12px' }}>
                      <div style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                        Title: {reg.submission?.title}
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '12px' }}>
                        {reg.submission?.description}
                      </p>
                      <a href={reg.submission?.link} target="_blank" rel="noreferrer" style={{ fontSize: '13px', color: 'var(--accent-cyan)', display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                        <Plus size={12} />
                        <span>Launch Project Link</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ fontSize: '14px', color: 'var(--text-faded)', textAlign: 'center', padding: '40px 0' }}>
              No mock user submissions received yet. Build a project in the Events console and submit it to see it appear here!
            </p>
          )}
        </div>
      )}

    </div>
  );
};
