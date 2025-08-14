import React, { useState } from 'react';

const CollaborationChannel: React.FC = () => {
  const [messages, setMessages] = useState<{ user: string; text: string; time: string }[]>([]);
  const [input, setInput] = useState('');
  const send = () => {
    if (!input.trim()) return;
    setMessages([
      ...messages,
      { user: 'John Doe', text: input, time: new Date().toLocaleTimeString() }
    ]);
    setInput('');
  };
  return (
    <div style={{ marginLeft: 220, marginTop: 56, padding: 24, maxWidth: 600 }}>
      <h2>Collaboration Channel</h2>
      <div style={{ background: '#fff', borderRadius: 8, minHeight: 200, padding: 16, marginBottom: 16, boxShadow: '0 2px 8px #0001' }}>
        {messages.length === 0 && <div style={{ color: '#888' }}>No messages yet. Start the conversation!</div>}
        {messages.map((m, i) => (
          <div key={i} style={{ margin: '8px 0' }}>
            <strong>{m.user}</strong> <span style={{ color: '#aaa', fontSize: 12 }}>{m.time}</span><br />
            {m.text}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} style={{ flex: 1 }} placeholder="Type a message..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
};

export default CollaborationChannel;
