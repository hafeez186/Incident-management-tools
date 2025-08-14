import React from 'react';

interface SidebarProps {
  onNavigate: (page: string) => void;
  current: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, current }) => (
  <nav style={{
    width: 200,
    background: '#222',
    color: '#fff',
    height: '100vh',
    padding: 24,
    boxSizing: 'border-box',
    position: 'fixed',
    left: 0,
    top: 0
  }}>
    <h2 style={{ color: '#61dafb' }}>IM Tool</h2>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      <li style={{ margin: '16px 0' }}>
        <button style={{ width: '100%', background: current === 'tickets' ? '#444' : 'none', color: '#fff', border: 'none', padding: 8, textAlign: 'left' }} onClick={() => onNavigate('tickets')}>Tickets</button>
      </li>
      <li style={{ margin: '16px 0' }}>
        <button style={{ width: '100%', background: current === 'kb' ? '#444' : 'none', color: '#fff', border: 'none', padding: 8, textAlign: 'left' }} onClick={() => onNavigate('kb')}>Knowledge Base</button>
      </li>
      <li style={{ margin: '16px 0' }}>
        <button style={{ width: '100%', background: current === 'escalation' ? '#444' : 'none', color: '#fff', border: 'none', padding: 8, textAlign: 'left' }} onClick={() => onNavigate('escalation')}>Escalation Matrix</button>
      </li>
    </ul>
  </nav>
);

export default Sidebar;
