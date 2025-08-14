import React, { useEffect, useState } from 'react';
import type { Ticket } from './TicketForm';

const TicketComments: React.FC<{ ticket: Ticket | null }> = ({ ticket }) => {
  const [comments, setComments] = useState<{ text: string; date: string }[]>([]);
  const [input, setInput] = useState('');
  useEffect(() => {
    if (ticket?.id) {
      fetch(`http://localhost:4000/api/tickets/${ticket.id}/comments`)
        .then(res => res.json())
        .then(setComments);
    }
  }, [ticket]);
  const handleAdd = () => {
    if (input.trim() && ticket?.id) {
      fetch(`http://localhost:4000/api/tickets/${ticket.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input })
      })
        .then(res => res.json())
        .then(setComments);
      setInput('');
    }
  };
  if (!ticket) return null;
  return (
    <div style={{ marginTop: 24 }}>
      <h4>Comments</h4>
      <div style={{ marginBottom: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Add a comment..." style={{ width: '80%', marginRight: 8 }} />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul>
        {comments.map((c, i) => <li key={i}>{c.text} <span style={{ color: '#888', fontSize: 12 }}>({new Date(c.date).toLocaleString()})</span></li>)}
      </ul>
    </div>
  );
};

export default TicketComments;
