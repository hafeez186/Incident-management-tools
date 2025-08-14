import React from 'react';
import type { Ticket } from './TicketForm';

const TicketTimeline: React.FC<{ ticket: Ticket }> = ({ ticket }) => {
  // For demo, just show creation event. In real app, fetch timeline from backend.
  return (
    <div style={{ marginTop: 24 }}>
      <h4>Activity Timeline</h4>
      <ul style={{ paddingLeft: 16 }}>
        <li>Ticket created: {ticket.title}</li>
        {/* Add more events here as needed */}
      </ul>
    </div>
  );
};

export default TicketTimeline;
