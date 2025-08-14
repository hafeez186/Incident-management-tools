import React from 'react';
import type { Ticket } from './TicketForm';

const TicketActions: React.FC<{
  ticket: Ticket;
  onUpdate: (t: Partial<Ticket>) => void;
  onDelete: () => void;
}> = ({ ticket, onUpdate, onDelete }) => (
  <div style={{ margin: '16px 0', display: 'flex', gap: 8 }}>
    <select value={ticket.status} onChange={e => onUpdate({ status: e.target.value })}>
      <option value="Open">Open</option>
      <option value="In Progress">In Progress</option>
      <option value="Resolved">Resolved</option>
      <option value="Closed">Closed</option>
    </select>
    <button onClick={() => onUpdate({ assignee: prompt('Assign to:', ticket.assignee) || ticket.assignee })}>Reassign</button>
    <button onClick={onDelete} style={{ color: 'red' }}>Delete</button>
  </div>
);

export default TicketActions;
