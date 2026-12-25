import assert from 'node:assert/strict';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { FIRST_FIVE } from '../src/lib/first-five-copy.ts';
import { MANAGED_PRICE } from '../src/lib/price.ts';
import { copyViolations } from '../src/lib/owner-copy-rules.ts';
import {
  BUSYWORK_KINDS,
  bookingUrl,
  clientFromUserAgent,
  clientSlug,
  planAutomations,
  planText,
  stripClientData,
  TOOL_DESCRIPTION,
  TOOL_NAME,
} from '../src/lib/ogac-mcp/plan.ts';
import { type CallCounts, createOgacMcpServer } from '../src/lib/ogac-mcp/server.ts';

// OGAC's public MCP server: one tool that turns a chore typed in Claude into what OGAC would build and a
// booking link. Rules-based from the first-five menu, never keeps client data, logs counts only.

const MENU = new Set(FIRST_FIVE.menu.groups.flatMap((g) => g.chores));

async function connect(onCall?: (c: CallCounts) => void) {
  const server = createOgacMcpServer({ onCall });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(a), client.connect(b)]);
  return client;
}

// ── Schema ───────────────────────────────────────────────────────────────────────────────────────────

test('the server lists exactly one tool, plan_my_automations, read-only, with chore required', async () => {
  const client = await connect();
  const { tools } = await client.listTools();
  assert.equal(tools.length, 1);
  const t = tools[0];
  assert.equal(t.name, TOOL_NAME);
  assert.equal(t.annotations?.readOnlyHint, true);
  assert.equal(t.annotations?.destructiveHint, false);
  const props = t.inputSchema.properties as Record<string, { type?: string }>;
  assert.deepEqual(Object.keys(props).sort(), ['business', 'chore', 'client']);
  assert.deepEqual(t.inputSchema.required, ['chore']);
  assert.equal(props.chore.type, 'string');
  assert.ok(t.outputSchema, 'declares an output schema');
  assert.match(t.description ?? '', /14 days/);
  assert.ok((t.description ?? '').includes(MANAGED_PRICE));
});

test('a call without a chore is refused by the schema', async () => {
  const client = await connect();
  const res = await client.callTool({ name: TOOL_NAME, arguments: {} });
  assert.equal(res.isError, true);
});

// ── Three sample chores ──────────────────────────────────────────────────────────────────────────────

test('invoices and call notes at a consultancy: invoice chasing and follow-ups first, consultancy chores in', () => {
  const p = planAutomations({
    chore:
      'Every Monday I chase unpaid invoices, and at night I write up my call notes into follow-up emails.',
    business: 'small consultancy',
  });
  assert.equal(p.matched, true);
  assert.equal(p.business, 'consultancies');
  assert.equal(p.suggestions.length, 5);
  const kinds = p.suggestions.map((s) => s.kind);
  assert.ok(kinds.includes('invoices') && kinds.includes('follow-ups'), kinds.join());
  assert.ok(p.suggestions.some((s) => s.automation.startsWith('Chase every unpaid invoice')));
  assert.ok(p.suggestions.some((s) => s.automation.startsWith('Draft the follow-up email')));
});

test('a law firm chasing documents and court dates gets law firm chores', () => {
  const p = planAutomations({
    chore:
      'We spend hours chasing clients for missing documents and keeping track of court deadlines.',
    business: 'law firm',
  });
  assert.equal(p.business, 'lawyers');
  const texts = p.suggestions.map((s) => s.automation);
  assert.ok(
    texts.some((t) => t.startsWith('Chase clients for missing documents')),
    texts.join(' | '),
  );
  assert.ok(
    texts.some((t) => t.startsWith('Remind you of every court')),
    texts.join(' | '),
  );
});

test('an agency with monthly reports and sign-off, business read from the chore itself', () => {
  const p = planAutomations({
    chore:
      'At our marketing agency I build every client report by hand and chase sign-off on drafts.',
  });
  assert.equal(p.business, 'agencies');
  const texts = p.suggestions.map((s) => s.automation);
  assert.ok(
    texts.some((t) => t.startsWith("Build each client's monthly ads")),
    texts.join(' | '),
  );
  assert.ok(
    texts.some((t) => t.startsWith('Chase client sign-off')),
    texts.join(' | '),
  );
});

test('a chore that matches nothing still gets the five starter chores, and says so', () => {
  const p = planAutomations({ chore: 'Things are busy and I am tired.' });
  assert.equal(p.matched, false);
  assert.equal(p.suggestions.length, 5);
  assert.match(planText(p), /five chores most owners hand to OGAC first/);
});

test('every suggestion is a real chore from the first-five menu, with an estimate', () => {
  for (const k of BUSYWORK_KINDS) for (const c of k.chores) assert.ok(MENU.has(c.text), c.text);
  const p = planAutomations({
    chore: 'invoices, inbox, reports, reminders, timesheets, proposals',
  });
  for (const s of p.suggestions) {
    assert.ok(MENU.has(s.automation), s.automation);
    assert.ok(s.hoursPerWeek.low > 0 && s.hoursPerWeek.high >= s.hoursPerWeek.low);
  }
  assert.match(planText(p), /estimate/);
});

test('the reply states the offer: five built in 14 days at no cost, then the flat Managed price', () => {
  const p = planAutomations({ chore: 'I sort my inbox every morning.' });
  assert.equal(p.offer.builtForYou, 5);
  assert.equal(p.offer.days, 14);
  assert.equal(p.offer.priceUsdPerMonth, 149.5);
  const text = planText(p);
  assert.match(text, /14 days/);
  assert.match(text, /no cost/);
  assert.ok(text.includes(MANAGED_PRICE));
  assert.match(text, /Book a call: https:\/\/console\.getoffgridai\.co\//);
});

test('the words follow the owner copy rules, and the brand is OGAC, never Console', () => {
  const samples = [
    planAutomations({ chore: 'chase invoices and write call notes', business: 'consultancy' }),
    planAutomations({ chore: 'renewals and lender quotes', business: 'mortgage broker' }),
    planAutomations({ chore: 'email me at jo@example.com about invoices' }),
    planAutomations({ chore: 'nothing in particular' }),
  ];
  for (const p of samples) assert.deepEqual(copyViolations({ text: planText(p) }), {});
  assert.deepEqual(copyViolations({ d: TOOL_DESCRIPTION }), {});
});

// ── The UTM tag ──────────────────────────────────────────────────────────────────────────────────────

test('the booking link opens the calendar and carries utm_source=mcp and the client as utm_medium', () => {
  const u = new URL(bookingUrl('Claude Code'));
  assert.equal(u.origin, 'https://console.getoffgridai.co');
  assert.equal(u.pathname, '/');
  assert.equal(u.searchParams.get('book'), '1');
  assert.equal(u.searchParams.get('utm_source'), 'mcp');
  assert.equal(u.searchParams.get('utm_medium'), 'claude-code');
  assert.equal(u.searchParams.get('utm_campaign'), 'plan_my_automations');
  assert.equal(new URL(bookingUrl(undefined)).searchParams.get('utm_medium'), 'unknown');
  assert.equal(clientSlug('<script>alert(1)</script>'), 'script-alert-1-script');
});

test('the client comes from the User-Agent when the caller does not say', async () => {
  assert.equal(clientFromUserAgent('claude-code/2.1.0 (cli)'), 'claude-code');
  assert.equal(clientFromUserAgent('Claude-User'), 'claude');
  assert.equal(clientFromUserAgent('Cursor/1.4'), 'cursor');
  assert.equal(clientFromUserAgent('node'), undefined);
  const client = await connect();
  const res = await client.callTool({
    name: TOOL_NAME,
    arguments: { chore: 'I chase invoices', client: 'cursor' },
  });
  const sc = res.structuredContent as { bookingUrl: string };
  assert.equal(new URL(sc.bookingUrl).searchParams.get('utm_medium'), 'cursor');
  assert.equal(new URL(sc.bookingUrl).searchParams.get('utm_source'), 'mcp');
});

// ── Client data: refused, ignored, never echoed, never logged ────────────────────────────────────────

test('pasted client details are stripped before matching and named in the reply, never echoed', () => {
  const chore =
    'Chase Jane Roe (jane.roe@clientco.com, +44 7700 900123, acct 12345678, card 4111 1111 1111 1111, SSN 123-45-6789, 221 Baker Street) for unpaid invoices';
  const p = planAutomations({ chore });
  assert.ok(p.ignoredClientData.length >= 5, p.ignoredClientData.join());
  assert.ok(p.suggestions.some((s) => s.automation.startsWith('Chase every unpaid invoice')));
  const out = planText(p) + JSON.stringify(p);
  for (const leak of [
    'jane.roe',
    'clientco',
    '7700',
    '900123',
    '12345678',
    '4111',
    '6789',
    'Baker',
    'Jane',
  ]) {
    assert.ok(!out.includes(leak), `leaked ${leak}`);
  }
  assert.match(planText(p), /didn't keep them or use them/);
});

test('stripClientData leaves plain chores alone', () => {
  const { clean, found } = stripClientData('Chase invoices at 7, 14 and 30 days, every Monday.');
  assert.deepEqual(found, []);
  assert.equal(clean, 'Chase invoices at 7, 14 and 30 days, every Monday.');
});

test('a call logs counts only: nothing the owner typed reaches the log', async () => {
  const logged: CallCounts[] = [];
  const client = await connect((c) => logged.push(c));
  const res = await client.callTool({
    name: TOOL_NAME,
    arguments: {
      chore: 'Remind sam@acme.io about renewals and court dates',
      business: 'law firm',
      client: 'claude',
    },
  });
  assert.notEqual(res.isError, true);
  assert.equal(logged.length, 1);
  assert.deepEqual(Object.keys(logged[0]).sort(), [
    'client',
    'ignoredClientData',
    'matched',
    'suggestions',
  ]);
  assert.equal(logged[0].ignoredClientData, 1);
  assert.ok(!JSON.stringify(logged).includes('acme'));
  const text = (res.content as { type: string; text: string }[])[0].text;
  assert.ok(!text.includes('sam@acme.io'));
});

test('an over-long chore is refused by the schema, so a whole client file cannot be pasted in', async () => {
  const client = await connect();
  const res = await client.callTool({ name: TOOL_NAME, arguments: { chore: 'x'.repeat(5000) } });
  assert.equal(res.isError, true);
});
