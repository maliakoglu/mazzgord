import pathlib, sys

p = pathlib.Path("worker.js")
s = p.read_text(encoding="utf-8")

if "MCP_UPSTREAM" in s:
    sys.exit("Zaten uygulanmis.")

helper = '''
// --- WebMCP bridge -> Cloudflare AI Search public endpoint ---
const MCP_UPSTREAM = "https://9ea1bcb8-ffb2-43e6-82a1-d06fcd8eff22.search.ai.cloudflare.com/mcp";

async function handleMcpProxy(request) {
  if (request.method !== "POST" && request.method !== "GET" && request.method !== "DELETE") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const headers = new Headers();
  const ct = request.headers.get("content-type");
  if (ct) headers.set("content-type", ct);
  headers.set("accept", request.headers.get("accept") || "application/json, text/event-stream");

  const sessionId = request.headers.get("mcp-session-id");
  if (sessionId) headers.set("mcp-session-id", sessionId);

  const proto = request.headers.get("mcp-protocol-version");
  if (proto) headers.set("mcp-protocol-version", proto);

  const upstream = await fetch(MCP_UPSTREAM, {
    method: request.method,
    headers,
    body: request.method === "POST" ? request.body : undefined,
  });

  const outHeaders = new Headers(upstream.headers);
  outHeaders.delete("content-length");
  outHeaders.set("access-control-allow-origin", "*");
  return new Response(upstream.body, { status: upstream.status, headers: outHeaders });
}

'''

a1 = "\nexport default {"
if a1 not in s:
    sys.exit("HATA: export default bulunamadi.")
s = s.replace(a1, "\n" + helper + "export default {", 1)

a2 = '''    const rateLimitResponse = await checkRateLimit(request, env, path);
    if (rateLimitResponse) return rateLimitResponse;
'''
if a2 not in s:
    sys.exit("HATA: rate limit blogu bulunamadi.")
s = s.replace(a2, a2 + '''
    // WebMCP bridge -> AI Search MCP endpoint (CSRF kontrolunden once)
    if (path === "/mcp") {
      return handleMcpProxy(request);
    }
''', 1)

p.write_text(s, encoding="utf-8")
print("OK - /mcp proxy eklendi")
