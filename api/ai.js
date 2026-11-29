// Vercel function: forwards the app's Gemini request with a server-side key.
// Tries each model in GEMINI_MODELS (comma-separated) and retries when one is busy.
export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') return res.status(key ? 200 : 503).json({ ok: !!key, provider: 'gemini' });
  if (req.method !== 'POST') return res.status(405).json({ error: { message: 'POST only' } });
  if (!key) return res.status(503).json({ error: { message: 'Server has no GEMINI_API_KEY set' } });
  const models = (process.env.GEMINI_MODELS || 'gemini-3.8-flash').split(',').map(s => s.trim()).filter(Boolean);
  const body = JSON.stringify((req.body || {}).body || {});
  let last = { status: 502, json: { error: { message: 'No model answered' } } };
  for (const m of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body });
        const j = await r.json();
        if (r.ok) return res.status(200).json(j);
        last = { status: r.status, json: j };
        if (![429, 500, 503].includes(r.status)) break;   // not a "busy" error: try next model
        await new Promise(t => setTimeout(t, 1500));        // busy: wait, retry once
      } catch (e) { last = { status: 502, json: { error: { message: 'Upstream error: ' + e.message } } }; }
    }
  }
  return res.status(last.status).json(last.json);
}
