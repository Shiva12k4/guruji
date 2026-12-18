// Receives the Contact form and forwards it to a Google Sheet (via an Apps Script web app).
// The Apps Script URL and secret stay on the server (env vars), never in the browser.

const MAX = { name: 100, email: 150, phone: 30, subject: 150, message: 2000 };

// Best-effort rate limit (per server instance). Stops simple spam bursts; not a hard guarantee on serverless.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "Bahut zyada requests. Kuch der baad dobara koshish karein." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success so bots don't retry.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const data = {
    name: clean(body.name, MAX.name),
    email: clean(body.email, MAX.email),
    phone: clean(body.phone, MAX.phone),
    subject: clean(body.subject, MAX.subject),
    message: clean(body.message, MAX.message),
  };

  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ error: "Naam, sahi email aur message zaroori hain." }, { status: 400 });
  }

  const url = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;
  if (!url || !secret) {
    console.error("Contact form: GOOGLE_SCRIPT_URL / GOOGLE_SCRIPT_SECRET not set");
    return Response.json({ error: "Server abhi configure nahi hai." }, { status: 500 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...data, secret }),
      redirect: "follow",
    });
    const result = await res.json().catch(() => null);
    if (!res.ok || !result?.ok) {
      console.error("Contact form: Apps Script rejected", res.status, result);
      return Response.json({ error: "Message save nahi ho paya. Dobara koshish karein." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: request to Apps Script failed", err);
    return Response.json({ error: "Message save nahi ho paya. Dobara koshish karein." }, { status: 502 });
  }
}
