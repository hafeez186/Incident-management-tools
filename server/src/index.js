import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// In-memory stores for demo
const tickets = [
  {
    id: Date.now() - 100000,
    title: 'VPN not connecting',
    description: 'User cannot connect to VPN from home. Error: Connection timed out.',
    status: 'Open',
    priority: 'High',
    assignee: 'John Doe',
    category: 'Network'
  },
  {
    id: Date.now() - 50000,
    title: 'Outlook not syncing',
    description: 'Outlook is not syncing emails for user. Tried restarting, no effect.',
    status: 'Open',
    priority: 'Normal',
    assignee: 'Jane Smith',
    category: 'Software'
  },
  {
    id: Date.now() - 25000,
    title: 'Printer not working',
    description: 'Office printer is showing paper jam error but there is no jam.',
    status: 'Open',
    priority: 'Low',
    assignee: 'Support Team',
    category: 'Hardware'
  }
];
const knowledgeBase = [
  { id: 1, title: 'Reset Password', content: 'Steps to reset your password...' },
  { id: 2, title: 'Network Issue', content: 'Troubleshooting network issues...' }
];
const escalationMatrix = [
  { level: 1, contact: 'Support Team', email: 'support@example.com' },
  { level: 2, contact: 'IT Manager', email: 'itmanager@example.com' },
  { level: 3, contact: 'CTO', email: 'cto@example.com' }
];

// Ticket routes
app.get('/api/tickets', (req, res) => res.json(tickets));
app.post('/api/tickets', (req, res) => {
  const ticket = { ...req.body, id: Date.now() };
  tickets.push(ticket);
  res.status(201).json(ticket);
});
// Update ticket
app.put('/api/tickets/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  tickets[idx] = { ...tickets[idx], ...req.body };
  res.json(tickets[idx]);
});
// Delete ticket
app.delete('/api/tickets/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  tickets.splice(idx, 1);
  res.status(204).end();
});

// Escalation matrix
app.get('/api/escalation-matrix', (req, res) => res.json(escalationMatrix));

// Knowledge base
app.get('/api/kb', (req, res) => res.json(knowledgeBase));

// AI suggestion endpoint (mock)
app.post('/api/ai/suggest', (req, res) => {
  const { description } = req.body;
  // Simple keyword match for demo
  const suggestions = knowledgeBase.filter(kb =>
    description.toLowerCase().includes(kb.title.toLowerCase())
  );
  res.json({ suggestions });
});

// Ticket comments (in-memory)
const ticketComments = {};
app.get('/api/tickets/:id/comments', (req, res) => {
  const id = req.params.id;
  res.json(ticketComments[id] || []);
});
app.post('/api/tickets/:id/comments', (req, res) => {
  const id = req.params.id;
  if (!ticketComments[id]) ticketComments[id] = [];
  ticketComments[id].push({ text: req.body.text, date: new Date() });
  res.status(201).json(ticketComments[id]);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
