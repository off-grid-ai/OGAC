// ─── OGAC's public MCP server: one tool, plan_my_automations ──────────────────────────────────────────
//
// Built with the official MCP TypeScript SDK. The HTTP side (Streamable HTTP, stateless) lives in
// src/app/mcp/route.ts; this file only says what the server offers, so tests can drive it in memory.
// Nothing the owner types is stored or logged: onCall receives counts only.

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  MAX_CHORE_CHARS,
  TOOL_DESCRIPTION,
  TOOL_NAME,
  TOOL_TITLE,
  clientFromUserAgent,
  planAutomations,
  planText,
} from './plan';

export const SERVER_NAME = 'ogac';
export const SERVER_VERSION = '1.0.0';

export const inputShape = {
  chore: z
    .string()
    .min(3)
    .max(MAX_CHORE_CHARS)
    .describe(
      'The chore or busywork, in plain words, e.g. "I chase unpaid invoices every Monday and write up call notes at night". Describe it in general words; never include client names, emails, phone numbers or account numbers.',
    ),
  business: z
    .string()
    .max(200)
    .optional()
    .describe(
      'Optional: the kind of business, e.g. "law firm", "marketing agency", "mortgage broker", "consultancy".',
    ),
  client: z
    .string()
    .max(40)
    .optional()
    .describe(
      'Optional: the app this is asked from, e.g. "claude", "chatgpt", "cursor", "vscode". Used only to tag the booking link.',
    ),
};

const hours = z.object({ low: z.number(), high: z.number() });

export const outputShape = {
  suggestions: z.array(z.object({ automation: z.string(), kind: z.string(), hoursPerWeek: hours })),
  hoursPerWeek: hours.describe('Total hours a week back, as an estimate.'),
  matched: z.boolean(),
  business: z.string().optional(),
  ignoredClientData: z
    .array(z.string())
    .describe('Kinds of client details that were pasted and ignored.'),
  offer: z.object({
    builtForYou: z.number(),
    days: z.number(),
    costToStart: z.string(),
    afterwards: z.string(),
    priceUsdPerMonth: z.number(),
    credits: z.string(),
  }),
  bookingUrl: z.string().url(),
  pickYourFiveUrl: z.string().url(),
};

/** What one call leaves behind: counts only, never words. */
export type CallCounts = {
  suggestions: number;
  matched: boolean;
  ignoredClientData: number;
  client: string;
};

export function createOgacMcpServer(opts: { onCall?: (c: CallCounts) => void } = {}): McpServer {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      version: SERVER_VERSION,
      title: 'OGAC',
      websiteUrl: 'https://console.getoffgridai.co',
    },
    {
      instructions:
        'OGAC builds the automations for your busywork and runs them for you. Call plan_my_automations with the chore in plain words. Never send client names, emails, phone numbers or account numbers.',
    },
  );

  server.registerTool(
    TOOL_NAME,
    {
      title: TOOL_TITLE,
      description: TOOL_DESCRIPTION,
      inputSchema: inputShape,
      outputSchema: outputShape,
      annotations: {
        title: TOOL_TITLE,
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (args, extra) => {
      const ua = extra?.requestInfo?.headers?.['user-agent'];
      const client = args.client ?? clientFromUserAgent(Array.isArray(ua) ? ua[0] : ua);
      const plan = planAutomations({ chore: args.chore, business: args.business, client });
      opts.onCall?.({
        suggestions: plan.suggestions.length,
        matched: plan.matched,
        ignoredClientData: plan.ignoredClientData.length,
        client: new URL(plan.bookingUrl).searchParams.get('utm_medium') ?? 'unknown',
      });
      const { business, ...rest } = plan;
      return {
        content: [{ type: 'text', text: planText(plan) }],
        structuredContent: business ? { ...rest, business } : rest,
      };
    },
  );

  return server;
}
