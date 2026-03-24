const fetch = global.fetch;

async function check() {
  const res = await fetch('https://openrouter.ai/api/v1/models');
  const data = await res.json();
  const freeModels = data.data.filter(m => m.pricing.prompt === "0" || m.pricing.prompt === 0);
  const matched = freeModels.filter(m => m.id.includes('gemini') || m.id.includes('mistral'));
  console.log('Available free gemini/mistral models:', matched.map(m => m.id));
}
check();
