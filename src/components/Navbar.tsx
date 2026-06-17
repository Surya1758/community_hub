import React from 'react';
import { Home, Calendar, BookOpen, HelpCircle, Info, User, LogOut, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage, onOpenAuth }) => {
  const { user, logout } = useApp();

  const menuItems = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'events', name: 'Events', icon: Calendar },
    { id: 'learn', name: 'Learn', icon: BookOpen },
    { id: 'faq', name: 'FAQs', icon: HelpCircle },
    { id: 'about', name: 'About Us', icon: Info },
  ];

  return (
    <nav className="sidebar">
      {/* Logo */}
      <a href="#" className="sidebar-logo" onClick={() => setActivePage('home')}>
        <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 'bold' }}>Community</span>
        <span className="text-gradient">Hub</span>
      </a>

      {/* Menu links */}
      <div className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
              style={{ background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left', border: activePage === item.id ? undefined : '1px solid transparent' }}
            >
              <Icon />
              <span>{item.name}</span>
            </button>
          );
        })}

        {/* Profile Link (only if logged in) */}
        {user && (
          <button
            onClick={() => setActivePage('profile')}
            className={`sidebar-link ${activePage === 'profile' ? 'active' : ''}`}
            style={{ background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left', border: activePage === 'profile' ? undefined : '1px solid transparent' }}
          >
            <User />
            <span>My Profile</span>
          </button>
        )}

        {/* Mock Admin Portal (always visible in MVP for demo purposes) */}
        <button
          onClick={() => setActivePage('admin')}
          className={`sidebar-link ${activePage === 'admin' ? 'active' : ''}`}
          style={{ background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left', border: activePage === 'admin' ? undefined : '1px solid transparent', color: 'rgba(239, 68, 68, 0.9)' }}
        >
          <ShieldAlert />
          <span>Admin Portal</span>
        </button>
      </div>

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
            Join Community
          </button>
        )}
      </div>
    </nav>
  );
};
