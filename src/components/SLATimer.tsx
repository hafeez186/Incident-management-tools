import React, { useEffect, useState } from 'react';
import type { Ticket } from './TicketForm';

const SLATimer: React.FC<{ ticket: Ticket }> = ({ ticket }) => {
  // For demo, SLA is 2 hours from creation (use id as timestamp for mock)
  const created = ticket.id ? new Date(ticket.id) : new Date();
  const deadline = new Date(created.getTime() + 2 * 60 * 60 * 1000);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  const diff = Math.max(0, deadline.getTime() - now.getTime());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return (
    <div style={{ margin: '16px 0', color: diff === 0 ? 'red' : '#222' }}>
      <strong>SLA Time Left:</strong> {hours}:{mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}
      {diff === 0 && ' (Breached!)'}
    </div>
  );
};

export default SLATimer;
