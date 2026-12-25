// ─── /mcp: OGAC's public MCP server over Streamable HTTP ─────────────────────────────────────────────
//
// Served at https://console.getoffgridai.co/mcp by the public site deploy (it is not under src/app/api,
// which .vercelignore leaves out). Stateless: every POST gets a fresh server and transport, so it runs
// on serverless with no session store. Logs counts only, never what the owner typed.
// Install lines and the registry file: docs/mcp.md, server.json.

import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createOgacMcpServer } from '@/lib/ogac-mcp/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CORS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, Mcp-Protocol-Version',
};

function withCors(res: Response): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(CORS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export async function POST(req: Request): Promise<Response> {
  const server = createOgacMcpServer({
    onCall: (c) => console.log(JSON.stringify({ event: 'mcp_plan_my_automations', ...c })),
  });
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  try {
    await server.connect(transport);
    return withCors(await transport.handleRequest(req));
  } catch {
    return withCors(
      Response.json(
        { jsonrpc: '2.0', error: { code: -32603, message: 'Internal server error' }, id: null },
        { status: 500 },
      ),
    );
  } finally {
    // JSON responses are complete once handleRequest resolves, so the server can go.
    void server.close();
  }
}

/** Stateless server: no stream to open and no session to end. Browsers get pointed at the install page. */
function notAllowed(req: Request): Response {
  if ((req.headers.get('accept') ?? '').includes('text/html')) {
    return Response.redirect('https://github.com/off-grid-ai/OGAC/blob/main/docs/mcp.md', 302);
  }
  return withCors(
    Response.json(
      {
        jsonrpc: '2.0',
        error: { code: -32000, message: 'Method not allowed. POST MCP messages to this URL.' },
        id: null,
      },
      { status: 405, headers: { Allow: 'POST, OPTIONS' } },
    ),
  );
}

export const GET = notAllowed;
export const DELETE = notAllowed;

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS });
}
