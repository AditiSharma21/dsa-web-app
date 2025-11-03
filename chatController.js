const { askGemini } = require('../utils/geminiChat');

exports.chat = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ message: 'Missing prompt' });
    const resp = await askGemini(prompt);
    res.json({ text: resp.text || JSON.stringify(resp) });
  } catch (err) {
    console.error(err);
    res.status(500).send('Chat error');
  }
};
