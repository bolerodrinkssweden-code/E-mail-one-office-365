import { getStore } from "@netlify/blobs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function cleanId(raw) {
  return (raw || "demo")
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .slice(0, 64);
}

export default async (req) => {
  const url = new URL(req.url);
  const id = cleanId(url.searchParams.get("id"));
  const store = getStore({ name: "checklist-progress", consistency: "strong" });
  const key = `checklist-${id}`;

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }

  if (req.method === "GET") {
    const data = await store.get(key, { type: "json" });
    return new Response(
      JSON.stringify(data || { checked: {}, updatedAt: null }),
      { status: 200, headers: { "Content-Type": "application/json", ...CORS } }
    );
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Ogiltig data" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...CORS },
      });
    }
    const payload = {
      checked: body.checked && typeof body.checked === "object" ? body.checked : {},
      updatedAt: new Date().toISOString(),
    };
    await store.setJSON(key, payload);
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "Content-Type": "application/json", ...CORS },
    });
  }

  return new Response("Method not allowed", { status: 405, headers: CORS });
};

export const config = { path: "/api/progress" };
