import React from 'react';
import type { Ticket } from './TicketForm';
import TicketTimeline from './TicketTimeline';
import TicketComments from './TicketComments';
import SLATimer from './SLATimer';
import TicketActions from './TicketActions';
import TicketHealth from './TicketHealth';

const TicketDetailsModal: React.FC<{
  ticket: Ticket | null;
  onClose: () => void;
  onUpdate: (t: Partial<Ticket>) => void;
  onDelete: () => void;
}> = ({ ticket, onClose, onUpdate, onDelete }) => {
  if (!ticket) return null;
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{ background: '#fff', color: '#222', padding: 32, borderRadius: 8, minWidth: 300, maxWidth: 500 }}>
        <h2>Ticket Details</h2>
        <p><strong>Title:</strong> {ticket.title}</p>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Status:</strong> {ticket.status || 'Open'}</p>
        <p><strong>Priority:</strong> {ticket.priority || 'Normal'}</p>
        <p><strong>Assignee:</strong> {ticket.assignee || '-'}</p>
        <p><strong>Category:</strong> {ticket.category || 'General'}</p>
        <SLATimer ticket={ticket} />
        <TicketActions ticket={ticket} onUpdate={onUpdate} onDelete={onDelete} />
        <TicketTimeline ticket={ticket} />
        <TicketComments ticket={ticket} />
        <TicketHealth ticket={ticket} />
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default TicketDetailsModal;
