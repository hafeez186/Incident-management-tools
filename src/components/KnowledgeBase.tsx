import React, { useEffect, useState } from 'react';

interface KBArticle {
  id: number;
  title: string;
  content: string;
}

const KnowledgeBase: React.FC = () => {
  const [articles, setArticles] = useState<KBArticle[]>([]);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<KBArticle[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetch('http://localhost:4000/api/kb')
      .then(res => res.json())
      .then(setArticles);
  }, []);

  const handleSearch = () => {
    if (!search) return setResults([]);
    setResults(articles.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.content.toLowerCase().includes(search.toLowerCase())
    ));
  };

  const handleAISuggest = async () => {
    setAiLoading(true);
    const res = await fetch('http://localhost:4000/api/ai/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: search })
    });
    const data = await res.json();
    setResults(data.suggestions);
    setAiLoading(false);
  };

  return (
    <div style={{ marginLeft: 220, padding: 24 }}>
      <h2>Knowledge Base</h2>
      <input
        type="text"
        placeholder="Search KB..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginRight: 8 }}
      />
      <button onClick={handleSearch} style={{ marginRight: 8 }}>Search</button>
      <button onClick={handleAISuggest} disabled={aiLoading}>
        {aiLoading ? 'AI Suggesting...' : 'AI Suggest' }
      </button>
      <ul>
        {results.map(a => (
          <li key={a.id}><strong>{a.title}</strong>: {a.content}</li>
        ))}
      </ul>
    </div>
  );
};

export default KnowledgeBase;
