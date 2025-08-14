import React from 'react';

const TABS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'tickets', label: 'Tickets' },
  { key: 'kb', label: 'Knowledge Base' },
  { key: 'escalation', label: 'Escalation Matrix' },
  { key: 'collab', label: 'Collaboration' }
];

const TopTabs: React.FC<{ current: string; onTab: (tab: string) => void }> = ({ current, onTab }) => (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 56,
    background: 'var(--color-card)',
    display: 'flex',
    alignItems: 'center',
    zIndex: 100,
    boxShadow: '0 2px 8px #0001',
    paddingLeft: 220
  }}>
    {TABS.map(tab => (
      <button
        key={tab.key}
        onClick={() => onTab(tab.key)}
        style={{
          background: current === tab.key ? '#61dafb' : 'transparent',
          color: current === tab.key ? '#222' : 'var(--color-card-text)',
          border: 'none',
          borderBottom: current === tab.key ? '3px solid #222' : '3px solid transparent',
          fontWeight: 600,
          fontSize: 16,
          padding: '12px 24px',
          marginRight: 8,
          cursor: 'pointer',
          borderRadius: 0,
          outline: 'none',
          transition: 'background 0.2s'
        }}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default TopTabs;
