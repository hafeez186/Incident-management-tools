import React from 'react';
import type { Ticket } from './TicketForm';

const RecentActivity: React.FC<{ tickets: Ticket[] }> = ({ tickets }) => (
  <div style={{ background: '#fff', color: '#222', borderRadius: 8, padding: 24, minWidth: 300, boxShadow: '0 2px 8px #0001', marginTop: 32 }}>
    <h3>Recent Activity</h3>
    <ul>
      {tickets.slice(0, 5).map(t => (
        <li key={t.id}><strong>{t.title}</strong> ({t.status || 'Open'})</li>
      ))}
    </ul>
  </div>
);

export default RecentActivity;
