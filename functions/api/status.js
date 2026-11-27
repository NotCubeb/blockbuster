// Cloudflare Pages Function: GET /api/status
// A harmless server-side health check for the Blockbuster project.
export function onRequestGet() {
  return Response.json({
    ok: true,
    app: "blockbuster",
    message: "Cloudflare Function is running.",
    version: "0.7",
    time: new Date().toISOString()
  }, {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
