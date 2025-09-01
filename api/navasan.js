
export default async function handler(req, res) {
  try {
    const key = process.env.NAVASAN_KEY;
    if (!key) return res.status(500).json({ error: "NAVASAN_KEY is not set" });
    const { fn = "latest", item, start, end } = req.query || {};
    let url;
    if (fn === "ohlcSearch") {
      if (!item || !start || !end) return res.status(400).json({ error: "Missing item/start/end" });
      url = `http://api.navasan.tech/ohlcSearch/?api_key=${encodeURIComponent(key)}&item=${encodeURIComponent(item)}&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`;
    } else {
      url = `http://api.navasan.tech/latest/?api_key=${encodeURIComponent(key)}`;
    }
    const r = await fetch(url);
    const text = await r.text();
    try { const json = JSON.parse(text); res.status(r.ok?200:r.status).json(json); }
    catch { res.status(r.ok?200:r.status).send(text); }
  } catch (e) { res.status(500).json({ error: e?.message || "Unknown error" }); }
}
