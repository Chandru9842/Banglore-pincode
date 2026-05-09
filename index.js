const express = require('express');
const cors = require('cors');
const path = require('path');
const pincodes = require('./data/pincodes.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

app.get('/api/pincode/:code', (req, res) => {
  const { code } = req.params;
  if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Pincode must be exactly 6 digits.' });
  const info = pincodes[code];
  if (!info) return res.status(404).json({ error: `No area found for pincode ${code}.` });
  res.json({ pincode: code, ...info });
});

app.get('/api/area', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  if (!q) return res.status(400).json({ error: 'Query parameter "q" is required.' });
  const results = [];
  const seen = new Set();
  for (const [code, info] of Object.entries(pincodes)) {
    const haystack = [info.area, ...(info.localities || [])].join(' ').toLowerCase();
    if (haystack.includes(q) && !seen.has(code)) {
      seen.add(code);
      results.push({ pincode: code, ...info });
    }
  }
  if (results.length === 0) return res.status(404).json({ error: `No pincodes found matching "${req.query.q}".` });
  results.sort((a, b) => {
    const aStarts = a.area.toLowerCase().startsWith(q) ? 0 : 1;
    const bStarts = b.area.toLowerCase().startsWith(q) ? 0 : 1;
    return aStarts - bStarts || a.area.localeCompare(b.area);
  });
  res.json({ query: req.query.q, count: results.length, results });
});

app.get('/api/all', (_req, res) => {
  const all = Object.entries(pincodes).map(([code, info]) => ({ pincode: code, ...info }));
  res.json({ count: all.length, results: all });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n Bangalore Pincode Explorer`);
  console.log(`   Running at: http://localhost:${PORT}\n`);
});
