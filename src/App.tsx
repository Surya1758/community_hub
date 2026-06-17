import { useState } from 'react';
import { AppProvider } from './context/AppContext';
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

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} onOpenAuth={() => setActivePage('auth')} />;
      case 'events':
        return <Events />;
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
        return <AuthPage onSuccess={() => setActivePage('home')} />;
      default:
        return <Home setActivePage={setActivePage} onOpenAuth={() => setActivePage('auth')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Left persistent sidebar navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAuth={() => setActivePage('auth')}
      />

      {/* Right Content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-dark)' }}>
        <main className="main-content" style={{ flex: 1 }}>
          {renderPage()}
        </main>
        
        {/* Mega Footer at bottom */}
        <Footer setActivePage={setActivePage} />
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
