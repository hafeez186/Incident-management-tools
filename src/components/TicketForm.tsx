import React, { useState } from 'react';

export interface Ticket {
  id?: number;
  title: string;
  description: string;
  status?: string;
  priority?: string;
  assignee?: string;
  category?: string;
}

const TicketForm: React.FC<{ onTicketCreated: (ticket: Ticket) => void }> = ({ onTicketCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Open');
  const [priority, setPriority] = useState('Normal');
  const [assignee, setAssignee] = useState('');
  const [category, setCategory] = useState('General');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('http://localhost:4000/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, status, priority, assignee, category })
    });
    const data = await res.json();
    setLoading(false);
    setTitle('');
    setDescription('');
    setStatus('Open');
    setPriority('Normal');
    setAssignee('');
    setCategory('General');
    onTicketCreated(data);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
      <h2>Create Ticket</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        style={{ marginRight: 8 }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
        style={{ marginRight: 8 }}
      />
      <select value={status} onChange={e => setStatus(e.target.value)} style={{ marginRight: 8 }}>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="Closed">Closed</option>
      </select>
      <select value={priority} onChange={e => setPriority(e.target.value)} style={{ marginRight: 8 }}>
        <option value="Low">Low</option>
        <option value="Normal">Normal</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>
      <input
        type="text"
        placeholder="Assignee"
        value={assignee}
        onChange={e => setAssignee(e.target.value)}
        style={{ marginRight: 8 }}
      />
      <select value={category} onChange={e => setCategory(e.target.value)} style={{ marginRight: 8 }}>
        <option value="General">General</option>
        <option value="Network">Network</option>
        <option value="Hardware">Hardware</option>
        <option value="Software">Software</option>
        <option value="Access">Access</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Ticket'}
      </button>
    </form>
  );
};

export default TicketForm;
