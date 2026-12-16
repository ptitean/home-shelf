// Home Shelf: a tiny pass-through to the BoardGameGeek XML API.
// It keeps the BGG token secret (stored in Supabase as BGG_TOKEN) and adds CORS so the app can call it.
// Only "search" and "thing" requests are allowed.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const u = new URL(req.url);
  const path = u.searchParams.get("path");
  const qs = new URLSearchParams();
  if (path === "search") {
    const q = (u.searchParams.get("query") || "").slice(0, 120);
    if (!q) return new Response("missing query", { status: 400, headers: CORS });
    qs.set("query", q);
    qs.set("type", u.searchParams.get("type") === "videogame" ? "videogame" : "boardgame");
  } else if (path === "thing") {
    // One id, or up to 20 ids separated by commas
    const id = (u.searchParams.get("id") || "").replace(/[^0-9,]/g, "").split(",").filter(Boolean).slice(0, 20).join(",");
    if (!id) return new Response("missing id", { status: 400, headers: CORS });
    qs.set("id", id);
    qs.set("stats", "1");
  } else {
    return new Response("not allowed", { status: 400, headers: CORS });
  }
  const r = await fetch(`https://boardgamegeek.com/xmlapi2/${path}?${qs}`, {
    headers: { Authorization: `Bearer ${Deno.env.get("BGG_TOKEN") ?? ""}` },
  });
  return new Response(await r.text(), {
    status: r.status,
    headers: { ...CORS, "Content-Type": "text/xml; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
});
