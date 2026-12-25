import assert from 'node:assert/strict';
import test from 'node:test';
import { DELETE, GET, OPTIONS, POST } from '../src/app/mcp/route.ts';

// /mcp over Streamable HTTP, stateless: each POST stands alone, so it runs on serverless with no
// session store. Driven through the real route handler with Web Request objects.

const URL_ = 'https://console.getoffgridai.co/mcp';
const HEADERS = {
  'content-type': 'application/json',
  accept: 'application/json, text/event-stream',
  'mcp-protocol-version': '2025-06-18',
};

async function rpc(body: unknown, headers: Record<string, string> = {}) {
  const res = await POST(
    new Request(URL_, {
      method: 'POST',
      headers: { ...HEADERS, ...headers },
      body: JSON.stringify(body),
    }),
  );
  return { res, json: res.status === 200 ? await res.json() : null };
}

test('initialize answers as the OGAC server with tools, and sets no session', async () => {
  const { res, json } = await rpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 't', version: '1' },
    },
  });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('mcp-session-id'), null);
  assert.equal(res.headers.get('access-control-allow-origin'), '*');
  assert.equal(json.result.serverInfo.name, 'ogac');
  assert.ok(json.result.capabilities.tools);
});

test('tools/list and tools/call work without a session; the User-Agent tags the booking link', async () => {
  const list = await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.deepEqual(
    list.json.result.tools.map((t: { name: string }) => t.name),
    ['plan_my_automations'],
  );
  const call = await rpc(
    {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'plan_my_automations',
        arguments: { chore: 'I chase unpaid invoices every Monday' },
      },
    },
    { 'user-agent': 'claude-code/2.1.0' },
  );
  const url = new URL(call.json.result.structuredContent.bookingUrl);
  assert.equal(url.searchParams.get('utm_source'), 'mcp');
  assert.equal(url.searchParams.get('utm_medium'), 'claude-code');
});

test('GET and DELETE are refused (stateless), a browser is sent to the install page, OPTIONS allows CORS', async () => {
  assert.equal(
    (await GET(new Request(URL_, { headers: { accept: 'text/event-stream' } }))).status,
    405,
  );
  assert.equal((await DELETE(new Request(URL_, { method: 'DELETE' }))).status, 405);
  const html = await GET(new Request(URL_, { headers: { accept: 'text/html' } }));
  assert.equal(html.status, 302);
  assert.match(html.headers.get('location') ?? '', /docs\/mcp\.md$/);
  const pre = OPTIONS();
  assert.equal(pre.status, 204);
  assert.match(pre.headers.get('access-control-allow-headers') ?? '', /Mcp-Protocol-Version/);
});
