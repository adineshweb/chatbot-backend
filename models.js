const fs = require('fs');
const fetch = global.fetch;
async function t() {
  const r = await fetch('https://openrouter.ai/api/v1/models');
  const d = await r.json();
  const arr = d.data.filter(m=>m.pricing.prompt==='0'||m.pricing.prompt===0).map(m=>m.id);
  const gemini = arr.filter(id => id.includes('gemini'));
  const mistral = arr.filter(id => id.includes('mistral'));
  fs.writeFileSync('models.txt', JSON.stringify({ gemini, mistral }, null, 2));
}
t();
