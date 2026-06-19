import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Events } from './pages/Events';
import { Learn } from './pages/Learn';
import { FAQ } from './pages/FAQ';
import { AboutUs } from './pages/AboutUs';
import { Profile } from './pages/Profile';
import { AuthPage } from './pages/AuthPage';
import { AdminDashboard } from './pages/AdminDashboard';

function AppContent() {
  const [activePage, setActivePage] = useState<string>('home');
  const { events } = useApp();

  // Events page navigation state (lifted up for sidebar integration)
  const [eventsTab, setEventsTab] = useState<'meetups' | 'competitions' | 'my-participation'>('meetups');
  const [consoleSubTab, setConsoleSubTab] = useState<'summary' | 'updates' | 'tasks' | 'submission' | 'resources'>('summary');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const selectedEvent = events.find(e => e.id === selectedEventId) || null;

  // When navigating away from Events, reset sub-states
  const handleSetActivePage = (page: string) => {
    if (page !== 'events') {
      setEventsTab('meetups');
      setConsoleSubTab('summary');
      setSelectedEventId(null);
    }
    setActivePage(page);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={handleSetActivePage} onOpenAuth={() => handleSetActivePage('auth')} />;
      case 'events':
        return (
          <Events
            activeTab={eventsTab}
            setActiveTab={setEventsTab}
            consoleSubTab={consoleSubTab}
            setConsoleSubTab={setConsoleSubTab}
            selectedEventId={selectedEventId}
            setSelectedEventId={setSelectedEventId}
          />
        );
      case 'learn':
        return <Learn />;
      case 'faq':
        return <FAQ />;
      case 'about':
        return <AboutUs />;
      case 'profile':
        return <Profile />;
      case 'admin':
        return <AdminDashboard />;
      case 'auth':
        return <AuthPage onSuccess={() => handleSetActivePage('home')} />;
      default:
        return <Home setActivePage={handleSetActivePage} onOpenAuth={() => handleSetActivePage('auth')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Left persistent sidebar navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={handleSetActivePage}
        onOpenAuth={() => handleSetActivePage('auth')}
        eventsTab={eventsTab}
        setEventsTab={(tab) => {
          setEventsTab(tab);
          setSelectedEventId(null);
          setConsoleSubTab('summary');
        }}
        consoleSubTab={consoleSubTab}
        setConsoleSubTab={setConsoleSubTab}
        selectedEvent={selectedEvent}
        onBackFromConsole={() => {
          setSelectedEventId(null);
          setConsoleSubTab('summary');
        }}
      />

      {/* Right Content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-dark)' }}>
        <main className="main-content" style={{ flex: 1 }}>
          {renderPage()}
        </main>
        
        {/* Mega Footer at bottom */}
        <Footer setActivePage={handleSetActivePage} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
