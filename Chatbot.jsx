import React, { useState } from 'react';
import { api } from '../api';

export default function Chatbot(){
  const [q, setQ] = useState('');
  const [resp, setResp] = useState('');

  const ask = async () => {
    try {
      const r = await api.post('/chat', { prompt: q });
      setResp(r.data.text || JSON.stringify(r.data));
    } catch (err) {
      setResp('Chat not available (configure GEMINI_API_KEY in backend).');
    }
  };

  return (
    <div className="card">
      <h3>Chatbot (Gemini)</h3>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Ask about a question..." />
      <button onClick={ask}>Ask</button>
      <pre>{resp}</pre>
    </div>
  );
}
