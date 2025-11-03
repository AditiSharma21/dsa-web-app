// Placeholder Gemini integration util.
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

async function askGemini(prompt) {
  if (!GEMINI_API_KEY) {
    return { text: "Gemini API key not set. Set GEMINI_API_KEY to get real responses." };
  }
  const endpoint = 'https://api.gemini.example/v1/generate'; // placeholder
  const payload = { prompt, max_tokens: 300 };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GEMINI_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Gemini API error: ${res.status} ${txt}`);
  }
  const data = await res.json();
  return data;
}

module.exports = { askGemini };
