import React, { useEffect, useState } from 'react';
import TicketForm from './components/TicketForm';
import type { Ticket } from './components/TicketForm';
import Sidebar from './components/Sidebar';
import KnowledgeBase from './components/KnowledgeBase';
import EscalationPage from './components/EscalationPage';
import TicketDetailsModal from './components/TicketDetailsModal';
import Dashboard from './components/Dashboard';
import TicketList from './components/TicketList';
import UserProfile from './components/UserProfile';
import Notifications from './components/Notifications';
import ThemeToggle from './components/ThemeToggle';
import AIChatbox from './components/AIChatbox';
import TopTabs from './components/TopTabs';
import EscalationMatrix from './components/EscalationMatrix';
import KBSuggestions from './components/KBSuggestions';
import CollaborationChannel from './components/CollaborationChannel';
import './App.css';

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [page, setPage] = useState<'dashboard' | 'tickets' | 'kb' | 'escalation' | 'collab'>('dashboard');
  const [modalTicket, setModalTicket] = useState<Ticket | null>(null);
  const [filter, setFilter] = useState('');
  const [alerts, setAlerts] = useState<string[]>([]);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [showEscalation, setShowEscalation] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState('');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    fetch('http://localhost:4000/api/tickets')
      .then(res => res.json())
      .then(setTickets);
  }, []);

  useEffect(() => {
    // Automatically navigate to tickets tab on load
    setPage('tickets');
  }, []);

  const handleTicketCreated = (ticket: Ticket) => {
    setTickets([ticket, ...tickets]);
    setShowEscalation(true);
    setSelectedDescription(ticket.description);
    setPage('tickets'); // Ensure user is on Tickets tab
  };

  const handleNavigate = (p: string) => {
    if (p === 'dashboard' || p === 'tickets' || p === 'kb' || p === 'escalation' || p === 'collab') setPage(p);
  };

  const handleAIChatCreateTicket = (title: string, description: string) => {
    // Create a ticket with default fields
    fetch('http://localhost:4000/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, status: 'Open', priority: 'Normal', assignee: 'John Doe', category: 'General' })
    })
      .then(res => res.json())
      .then(ticket => setTickets([ticket, ...tickets]));
    setAlerts([`AI created ticket: ${title}`, ...alerts]);
  };

  const handleUpdateTicket = (update: Partial<Ticket>) => {
    if (!modalTicket?.id) return;
    fetch(`http://localhost:4000/api/tickets/${modalTicket.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(update)
    })
      .then(res => res.json())
      .then(updated => {
        setTickets(tickets.map(t => t.id === updated.id ? updated : t));
        setModalTicket(updated);
      });
  };

  const handleDeleteTicket = () => {
    if (!modalTicket?.id) return;
    if (!window.confirm('Delete this ticket?')) return;
    fetch(`http://localhost:4000/api/tickets/${modalTicket.id}`, { method: 'DELETE' })
      .then(() => {
        setTickets(tickets.filter(t => t.id !== modalTicket.id));
        setModalTicket(null);
      });
  };

  const filteredTickets = tickets.filter(t =>
    t.title.toLowerCase().includes(filter.toLowerCase()) ||
    (t.status || '').toLowerCase().includes(filter.toLowerCase()) ||
    (t.priority || '').toLowerCase().includes(filter.toLowerCase())
  );

  const openCount = tickets.filter(t => t.status !== 'Closed').length;
  const closedCount = tickets.filter(t => t.status === 'Closed').length;

  return (
    <div style={{ display: 'flex' }}>
      <UserProfile />
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <Notifications alerts={alerts} />
      <Sidebar onNavigate={handleNavigate} current={page} />
      <TopTabs current={page} onTab={handleNavigate} />
      {page === 'dashboard' && (
        <div style={{ marginLeft: 220, marginTop: 56, padding: 24 }}>
          <Dashboard total={tickets.length} open={openCount} closed={closedCount} onCreate={() => { setPage('tickets'); setShowTicketForm(true); }} tickets={tickets} />
        </div>
      )}
      {page === 'tickets' && (
        <div style={{ marginLeft: 220, marginTop: 56, padding: 24, width: '100%' }}>
          <h1>Tickets</h1>
          {showEscalation && (
            <>
              <KBSuggestions description={selectedDescription} />
              <EscalationMatrix show={true} />
            </>
          )}
          {showTicketForm && <TicketForm onTicketCreated={handleTicketCreated} />}
          <button onClick={() => setShowTicketForm(v => !v)} style={{ marginBottom: 16 }}>{showTicketForm ? 'Hide' : 'New Ticket'}</button>
          <TicketList tickets={filteredTickets} onSelect={setModalTicket} filter={filter} setFilter={setFilter} />
          <TicketDetailsModal ticket={modalTicket} onClose={() => setModalTicket(null)} onUpdate={handleUpdateTicket} onDelete={handleDeleteTicket} />
        </div>
      )}
      {page === 'kb' && <div style={{ marginLeft: 220, marginTop: 56 }}><KnowledgeBase /></div>}
      {page === 'escalation' && <div style={{ marginLeft: 220, marginTop: 56 }}><EscalationPage /></div>}
      {page === 'collab' && <CollaborationChannel />}
      <AIChatbox onCreateTicket={handleAIChatCreateTicket} />
    </div>
  );
}

export default App;
