// The website's API. It runs on the server, so the TiDB password never reaches visitors.
// Used by Vite during development and by Cloudflare when the site is live.
import { db, isConfigured } from "./db.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const num = (v) => (v === null || v === undefined ? null : Number(v));
const text = (v) => (typeof v === "string" ? v.trim() : "");

async function listProperties() {
  const rows = await db().execute(
    "SELECT id, name, location, type, deal, price, beds, baths, sqm, garage, photo_url FROM properties ORDER BY sort_order, id LIMIT 500"
  );
  // TiDB sends DECIMAL values as text.
  return json(rows.map((r) => ({ ...r, price: num(r.price), beds: num(r.beds), baths: num(r.baths), sqm: num(r.sqm), garage: num(r.garage) })));
}

async function addLead(request) {
  const raw = await request.text();
  if (raw.length > 5000) return json({ error: "Too long" }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "Invalid request" }, 400); }
  const name = text(body?.name), mobile = text(body?.mobile), looking = text(body?.looking_for);
  const valid = name && name.length <= 120 && mobile.length >= 7 && mobile.length <= 30 && looking && looking.length <= 300;
  if (!valid) return json({ error: "Please check your details" }, 400);
  await db().execute("INSERT INTO leads (name, mobile, looking_for) VALUES (?, ?, ?)", [name, mobile, looking]);
  return json({ ok: true }, 201);
}

export async function handle(request) {
  const route = `${request.method} ${new URL(request.url).pathname}`;
  const action = { "GET /api/properties": listProperties, "POST /api/leads": addLead }[route];
  if (!action) return json({ error: "Not found" }, 404);
  if (!isConfigured()) return json({ error: "Database is not connected" }, 503);
  try {
    return await action(request);
  } catch (err) {
    console.error(`${route} failed:`, err.message);
    return json({ error: "Something went wrong" }, 500);
  }
}
