import React, { useEffect, useState } from 'react';
import type { Ticket } from './TicketForm';

function calculateHealth(ticket: Ticket, comments: { text: string }[]): { score: number; color: string; label: string } {
  let score = 100;
  if (ticket.priority === 'High' || ticket.priority === 'Critical') score -= 20;
  if (ticket.status !== 'Closed' && ticket.status !== 'Resolved') {
    const ageHours = (Date.now() - (ticket.id || Date.now())) / (1000 * 60 * 60);
    if (ageHours > 24) score -= 30;
    else if (ageHours > 4) score -= 10;
  }
  // Simple sentiment: if any comment contains 'urgent', 'angry', 'not happy', lower score
  if (comments.some(c => /urgent|angry|not happy|asap/i.test(c.text))) score -= 30;
  if (score > 80) return { score, color: 'green', label: 'Healthy' };
  if (score > 50) return { score, color: 'orange', label: 'Attention' };
  return { score, color: 'red', label: 'Critical' };
}

const TicketHealth: React.FC<{ ticket: Ticket }> = ({ ticket }) => {
  const [comments, setComments] = useState<{ text: string }[]>([]);
  useEffect(() => {
    if (ticket.id)
      fetch(`http://localhost:4000/api/tickets/${ticket.id}/comments`).then(r => r.json()).then(setComments);
  }, [ticket.id]);
  const { score, color, label } = calculateHealth(ticket, comments);
  return (
    <span style={{
      display: 'inline-block',
      background: color,
      color: '#fff',
      borderRadius: 8,
      padding: '2px 10px',
      fontWeight: 600,
      marginLeft: 8
    }} title={`Health: ${score}/100 - ${label}`}>
      {label} ({score})
    </span>
  );
};

export default TicketHealth;
