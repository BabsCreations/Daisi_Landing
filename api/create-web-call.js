// Vercel serverless function: creates a Retell web call and returns the browser connection details.
// Your API key stays on the server; it is never sent to the browser.
const hits = new Map(); // best-effort per-IP limit (resets when the function restarts)

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const key = process.env.RETELL_API_KEY;
  const agent = process.env.RETELL_AGENT_ID;
  if (!key || !agent) return res.status(500).json({ error: "The demo isn’t configured yet." });

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  if (recent.length >= 6) return res.status(429).json({ error: "Demo limit reached. Please try again in an hour or book a call." });
  hits.set(ip, [...recent, now]);

  try {
    const r = await fetch("https://api.retellai.com/v3/create-web-call", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ agent_id: agent }),
    });
    const d = await r.json();
    if (!r.ok) return res.status(502).json({ error: "Couldn’t start the demo call." });
    return res.status(200).json({
      call_id: d.call_id,
      access_token: d.access_token,
      transport: d.transport,
      ice_servers: d.ice_servers,
    });
  } catch (e) {
    return res.status(502).json({ error: "Couldn’t reach the voice service." });
  }
};
