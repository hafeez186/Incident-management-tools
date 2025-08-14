import React, { useState } from 'react';

const AIChatbox: React.FC<{ onCreateTicket: (title: string, description: string) => void }> = ({ onCreateTicket }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: 'user' | 'ai'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: 'user', text: input }]);
    setLoading(true);
    // Simulate AI response
    let aiText = '';
    if (input.toLowerCase().includes('create ticket')) {
      const title = 'AI Ticket';
      const description = input;
      onCreateTicket(title, description);
      aiText = 'A new ticket has been created for you!';
    } else if (input.toLowerCase().includes('reset password')) {
      aiText = 'To reset your password, go to the login page and click "Forgot Password".';
    } else {
      aiText = 'How can I assist you further?';
    }
    setTimeout(() => {
      setMessages(m => [...m, { from: 'ai', text: aiText }]);
      setLoading(false);
    }, 1000);
    setInput('');
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2000 }}>
      {open ? (
        <div style={{ width: 320, background: '#fff', color: '#222', borderRadius: 12, boxShadow: '0 2px 16px #0003', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>AI Support</strong>
            <button onClick={() => setOpen(false)} style={{ border: 'none', background: 'none', fontSize: 18 }}>×</button>
          </div>
          <div style={{ height: 200, overflowY: 'auto', margin: '12px 0', background: '#f5f5f5', borderRadius: 8, padding: 8 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ textAlign: m.from === 'user' ? 'right' : 'left', margin: '6px 0' }}>
                <span style={{ background: m.from === 'user' ? '#61dafb' : '#eee', color: '#222', borderRadius: 8, padding: '4px 8px', display: 'inline-block' }}>{m.text}</span>
              </div>
            ))}
            {loading && <div style={{ color: '#aaa' }}>AI is typing...</div>}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} style={{ flex: 1 }} placeholder="Type your question..." />
            <button onClick={sendMessage} disabled={loading}>Send</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} style={{ background: '#61dafb', color: '#222', border: 'none', borderRadius: 24, padding: '12px 24px', fontWeight: 600, fontSize: 16, boxShadow: '0 2px 8px #0002' }}>AI Chat</button>
      )}
    </div>
  );
};

export default AIChatbox;
