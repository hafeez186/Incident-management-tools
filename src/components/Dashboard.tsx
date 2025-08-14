import React from 'react';
import RecentActivity from './RecentActivity';
import MyOpenTickets from './MyOpenTickets';
import HighPriorityTickets from './HighPriorityTickets';
import RecentlyClosedTickets from './RecentlyClosedTickets';
import QuickLinks from './QuickLinks';

const Dashboard: React.FC<{
  total: number;
  open: number;
  closed: number;
  onCreate: () => void;
  tickets: any[];
}> = ({ total, open, closed, onCreate, tickets }) => (
  <div style={{ marginLeft: 220, padding: 24 }}>
    <h2>Dashboard</h2>
    <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
      <div style={{ background: '#fff', color: '#222', borderRadius: 8, padding: 24, minWidth: 150, boxShadow: '0 2px 8px #0001' }}>
        <h3>Total Tickets</h3>
        <p style={{ fontSize: 32, margin: 0 }}>{total}</p>
      </div>
      <div style={{ background: '#fff', color: '#222', borderRadius: 8, padding: 24, minWidth: 150, boxShadow: '0 2px 8px #0001' }}>
        <h3>Open</h3>
        <p style={{ fontSize: 32, margin: 0 }}>{open}</p>
      </div>
      <div style={{ background: '#fff', color: '#222', borderRadius: 8, padding: 24, minWidth: 150, boxShadow: '0 2px 8px #0001' }}>
        <h3>Closed</h3>
        <p style={{ fontSize: 32, margin: 0 }}>{closed}</p>
      </div>
    </div>
    <button onClick={onCreate} style={{ padding: '12px 24px', fontSize: 16, borderRadius: 6, background: '#61dafb', color: '#222', border: 'none' }}>+ Create New Ticket</button>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <QuickLinks />
      <RecentActivity tickets={tickets} />
      <MyOpenTickets tickets={tickets} user="John Doe" />
      <HighPriorityTickets tickets={tickets} />
      <RecentlyClosedTickets tickets={tickets} />
    </div>
  </div>
);

export default Dashboard;
