import React from 'react';
import type { Ticket } from './TicketForm';
import TicketHealth from './TicketHealth';

interface TicketListProps {
  tickets: Ticket[];
  onSelect: (ticket: Ticket) => void;
  filter: string;
  setFilter: (f: string) => void;
}

const TicketList: React.FC<TicketListProps> = ({ tickets, onSelect, filter, setFilter }) => (
  <div>
    <div style={{ marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Filter by title, status, or priority..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        style={{ marginRight: 8 }}
      />
    </div>
    <table style={{ width: '100%', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #0001' }}>
      <thead>
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Assignee</th>
          <th>Category</th>
          <th>Health</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map(t => (
          <tr key={t.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(t)}>
            <td>{t.title}</td>
            <td>{t.status || 'Open'}</td>
            <td>{t.priority || 'Normal'}</td>
            <td>{t.assignee || '-'}</td>
            <td>{t.category || 'General'}</td>
            <td><TicketHealth ticket={t} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default TicketList;
