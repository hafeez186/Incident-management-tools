import React, { useState } from 'react';

interface KBArticle {
  id: number;
  title: string;
  content: string;
}

const KBSuggestions: React.FC<{ description: string }> = ({ description }) => {
  const [suggestions, setSuggestions] = useState<KBArticle[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSuggestions = async () => {
    setLoading(true);
    const res = await fetch('http://localhost:4000/api/ai/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description })
    });
    const data = await res.json();
    setSuggestions(data.suggestions);
    setLoading(false);
  };

  return (
    <div style={{ marginBottom: 24 }}>
      <button onClick={fetchSuggestions} disabled={loading || !description}>
        {loading ? 'Loading...' : 'Suggest KB Articles'}
      </button>
      {suggestions.length > 0 && (
        <div>
          <h3>Relevant Knowledge Base Articles</h3>
          <ul>
            {suggestions.map(kb => (
              <li key={kb.id}>
                <strong>{kb.title}</strong>: {kb.content}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default KBSuggestions;
