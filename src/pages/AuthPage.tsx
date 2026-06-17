import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const { login } = useApp();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoginTab) {
      if (email) {
        // Mock login: use email username as name
        const userName = email.split('@')[0];
        login(userName.charAt(0).toUpperCase() + userName.slice(1), email, '+91 99999 88888');
        onSuccess();
      }
    } else {
      if (name && email && phone) {
        login(name, email, phone);
        onSuccess();
      }
    }
  };

  return (
    <div style={{ maxWidth: '440px', margin: '60px auto', background: 'var(--bg-console)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
      
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '32px' }}>
        <button
          onClick={() => setIsLoginTab(true)}
          style={{
            flex: 1,
            padding: '12px',
            background: 'transparent',
            border: 'none',
            borderBottom: isLoginTab ? '2px solid var(--accent-blue)' : '2px solid transparent',
            color: isLoginTab ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
        >
          Log In
        </button>
        <button
          onClick={() => setIsLoginTab(false)}
          style={{
            flex: 1,
            padding: '12px',
            background: 'transparent',
            border: 'none',
            borderBottom: !isLoginTab ? '2px solid var(--accent-blue)' : '2px solid transparent',
            color: !isLoginTab ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 className="serif-title" style={{ fontSize: '24px', textAlign: 'center', marginBottom: '8px' }}>
          {isLoginTab ? 'Welcome back' : 'Create account'}
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '16px' }}>
          {isLoginTab ? 'Enter your credentials to unlock workspace consoles.' : 'Join to build verified portfolios and access workshops.'}
        </p>

        {!isLoginTab && (
          <div className="underline-input-group">
            <label className="underline-label" style={{ color: 'var(--text-secondary)' }}>Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="underline-input"
              style={{ color: '#FFF', borderBottomColor: 'rgba(255,255,255,0.15)' }}
              onFocus={(e) => e.target.style.borderBottomColor = 'var(--accent-blue)'}
              onBlur={(e) => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
            />
          </div>
        )}

        <div className="underline-input-group">
          <label className="underline-label" style={{ color: 'var(--text-secondary)' }}>Email Address</label>
          <input
            type="email"
            required
            placeholder="e.g. john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="underline-input"
            style={{ color: '#FFF', borderBottomColor: 'rgba(255,255,255,0.15)' }}
            onFocus={(e) => e.target.style.borderBottomColor = 'var(--accent-blue)'}
            onBlur={(e) => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
          />
        </div>

        {!isLoginTab && (
          <div className="underline-input-group">
            <label className="underline-label" style={{ color: 'var(--text-secondary)' }}>Phone Number</label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="underline-input"
              style={{ color: '#FFF', borderBottomColor: 'rgba(255,255,255,0.15)' }}
              onFocus={(e) => e.target.style.borderBottomColor = 'var(--accent-blue)'}
              onBlur={(e) => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
            />
          </div>
        )}

        <button
          type="submit"
          className="sidebar-btn-outline"
          style={{
            width: '100%',
            marginTop: '16px',
            background: 'var(--accent-blue)',
            border: 'none',
            padding: '14px',
            fontSize: '14px',
            fontWeight: '700'
          }}
        >
          {isLoginTab ? 'Sign In' : 'Register Now'}
        </button>
      </form>
    </div>
  );
};
