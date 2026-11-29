// Vercel serverless function: forwards the app's Gemini request with a key kept on the server.
// Set GEMINI_API_KEY in Vercel → Project → Settings → Environment Variables.
export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') return res.status(key ? 200 : 503).json({ ok: !!key, provider: 'gemini' });
  if (req.method !== 'POST') return res.status(405).json({ error: { message: 'POST only' } });
  if (!key) return res.status(503).json({ error: { message: 'Server has no GEMINI_API_KEY set' } });
  const { model, body } = req.body || {};
  const m = /^[a-z0-9.\-]{3,60}$/i.test(model || '') ? model : 'gemini-2.5-flash';
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body || {}),
    });
    const j = await r.json();
    return res.status(r.status).json(j);
  } catch (e) {
    return res.status(502).json({ error: { message: 'Upstream error: ' + e.message } });
  }
}
