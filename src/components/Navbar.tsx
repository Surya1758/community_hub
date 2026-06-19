import React from 'react';
import { Home, Calendar, BookOpen, HelpCircle, Info, User, LogOut, ShieldAlert, ArrowLeft, Film, Trophy, Star, LayoutDashboard, Radio, ListChecks, Send, FolderOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppEvent } from '../types';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenAuth: () => void;
  // Events-level navigation
  eventsTab: 'meetups' | 'competitions' | 'my-participation';
  setEventsTab: (tab: 'meetups' | 'competitions' | 'my-participation') => void;
  // Console-level navigation
  consoleSubTab: 'summary' | 'updates' | 'tasks' | 'submission' | 'resources';
  setConsoleSubTab: (tab: 'summary' | 'updates' | 'tasks' | 'submission' | 'resources') => void;
  selectedEvent: AppEvent | null;
  onBackFromConsole: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onOpenAuth,
  eventsTab,
  setEventsTab,
  consoleSubTab,
  setConsoleSubTab,
  selectedEvent,
  onBackFromConsole,
}) => {
  const { user, logout, events } = useApp();

  // Calculate registered events count for badge
  const registeredEvents = events.filter(evt =>
    user?.registeredEvents.some(reg => reg.eventId === evt.id)
  );

  // Determine navigation depth
  const isEventsPage = activePage === 'events';
  const isConsoleView = isEventsPage && selectedEvent && eventsTab === 'my-participation' &&
    user?.registeredEvents.some(reg => reg.eventId === selectedEvent.id);

  // Main page menu items
  const mainMenuItems = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'events', name: 'Events', icon: Calendar },
    { id: 'learn', name: 'Learn', icon: BookOpen },
    { id: 'faq', name: 'FAQs', icon: HelpCircle },
    { id: 'about', name: 'About Us', icon: Info },
  ];

  // Events sub-menu items
  const eventsMenuItems = [
    { id: 'meetups', name: 'Meetups', icon: Film },
    { id: 'competitions', name: 'Competitions', icon: Trophy },
    { id: 'my-participation', name: 'My Participation', icon: Star, badge: registeredEvents.length > 0 ? registeredEvents.length : undefined },
  ];

  // Console sub-menu items (dynamic based on event type)
  const getConsoleMenuItems = () => {
    if (!selectedEvent) return [];
    return [
      { id: 'summary', name: 'Overview', icon: LayoutDashboard },
      { id: 'updates', name: 'Live Updates', icon: Radio },
      { id: 'tasks', name: selectedEvent.type === 'meetup' ? 'Prerequisite Tasks' : 'To-Do Milestones', icon: ListChecks },
      ...(selectedEvent.type === 'competition' ? [{ id: 'submission', name: 'Project Submission', icon: Send }] : []),
      { id: 'resources', name: 'Resource Center', icon: FolderOpen },
    ];
  };

  // Render menu items with consistent styling
  const renderMenuItem = (
    item: { id: string; name: string; icon: React.ElementType; badge?: number },
    isActive: boolean,
    onClick: () => void
  ) => {
    const Icon = item.icon;
    return (
      <button
        key={item.id}
        onClick={onClick}
        className={`sidebar-link ${isActive ? 'active' : ''}`}
        style={{
          background: 'transparent',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
          border: isActive ? undefined : '1px solid transparent',
        }}
      >
        <Icon />
        <span>{item.name}</span>
        {item.badge !== undefined && (
          <span className="sidebar-badge">{item.badge}</span>
        )}
      </button>
    );
  };

  return (
    <nav className="sidebar">
      {/* Logo */}
      <a href="#" className="sidebar-logo" onClick={() => setActivePage('home')}>
        <span style={{ fontWeight: 600, letterSpacing: '-0.02em', color: '#FFF' }}>Growth</span>
        <span style={{ color: '#0077FF', fontWeight: 600 }}>X</span>
      </a>

      {/* ─── LEVEL 2: Console Sub-Menu (registered event workspace) ─── */}
      {isConsoleView ? (
        <div className="sidebar-menu-inner" key="console">
          {/* Back button → returns to My Participation list */}
          <button className="sidebar-back-btn" onClick={onBackFromConsole}>
            <ArrowLeft />
            <span>My Participation</span>
          </button>

          <div className="sidebar-divider" />

          {/* Event title as section label */}
          <div className="sidebar-section-label">
            {selectedEvent!.title.length > 28
              ? selectedEvent!.title.substring(0, 28) + '…'
              : selectedEvent!.title}
          </div>

          {/* Console nav items */}
          {getConsoleMenuItems().map((item) =>
            renderMenuItem(
              item,
              consoleSubTab === item.id,
              () => setConsoleSubTab(item.id as any)
            )
          )}
        </div>
      ) : isEventsPage ? (
        /* ─── LEVEL 1: Events Sub-Menu ─── */
        <div className="sidebar-menu-inner" key="events">
          {/* Back button → returns to main menu / Home */}
          <button className="sidebar-back-btn" onClick={() => setActivePage('home')}>
            <ArrowLeft />
            <span>Home</span>
          </button>

          <div className="sidebar-divider" />
          <div className="sidebar-section-label">Events</div>

          {/* Events sub-tabs */}
          {eventsMenuItems.map((item) =>
            renderMenuItem(
              item,
              eventsTab === item.id,
              () => setEventsTab(item.id as any)
            )
          )}
        </div>
      ) : (
        /* ─── LEVEL 0: Main Menu ─── */
        <div className="sidebar-menu-inner" key="main">
          {mainMenuItems.map((item) =>
            renderMenuItem(
              item,
              activePage === item.id,
              () => setActivePage(item.id)
            )
          )}

          {/* Profile Link (only if logged in) */}
          {user && renderMenuItem(
            { id: 'profile', name: 'My Profile', icon: User },
            activePage === 'profile',
            () => setActivePage('profile')
          )}

          {/* Mock Admin Portal */}
          <button
            onClick={() => setActivePage('admin')}
            className={`sidebar-link ${activePage === 'admin' ? 'active' : ''}`}
            style={{
              background: 'transparent',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              border: activePage === 'admin' ? undefined : '1px solid transparent',
              color: 'rgba(239, 68, 68, 0.9)',
            }}
          >
            <ShieldAlert />
            <span>Admin Portal</span>
          </button>
        </div>
      )}

      {/* Footer controls inside sidebar */}
      <div className="sidebar-footer">
        {user ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 8px' }}>
              <img
                src={user.avatar}
                alt={user.name}
                style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.name}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.email}
                </div>
              </div>
            </div>
            
            <button
              onClick={() => {
                logout();
                setActivePage('home');
              }}
              className="sidebar-link"
              style={{ background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left', border: '1px solid transparent', color: '#EF4444' }}
            >
              <LogOut />
              <span>Log out</span>
            </button>
          </div>
        ) : (
          <button onClick={onOpenAuth} className="sidebar-btn-outline">
            Check Eligibility
          </button>
        )}
      </div>
    </nav>
  );
};
