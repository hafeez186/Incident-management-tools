import React from 'react';

const ThemeToggle: React.FC<{ theme: string; setTheme: (t: string) => void }> = ({ theme, setTheme }) => (
  <button
    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    style={{ position: 'fixed', top: 16, right: 90, zIndex: 101, background: '#222', color: '#fff', border: 'none', borderRadius: 20, padding: '8px 16px', cursor: 'pointer' }}
  >
    {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
  </button>
);

export default ThemeToggle;
