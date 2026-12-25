// ─── plan_my_automations: a chore in plain words → what OGAC would build, the 14-day offer, a booking link ──
//
// The one tool on OGAC's public MCP server (src/app/mcp/route.ts, served at console.getoffgridai.co/mcp).
// An owner describes their busywork inside Claude, ChatGPT, Cursor or VS Code and gets back the
// automations we'd build first, the time each gives back (an estimate), the 14-day offer and a Book a
// call link tagged utm_source=mcp so PostHog shows where the booking came from.
//
// Rules-based on purpose: the chores come from the "Pick your first five" menu (first-five-copy.json),
// matched to the nearest kinds of busywork by keyword. No paid model is called, and nothing the owner
// types is kept, logged or echoed back. Pasted client details (emails, phone numbers, account numbers)
// are stripped before matching and the reply says so.
//
// Pure: strings in, a plan out. The words obey the owner copy rules (test/ogac-mcp-plan.test.ts).

import { FIRST_FIVE, FIRST_FIVE_PATH } from '../first-five-copy';
import { LANDING } from '../landing-copy';
import { MANAGED_PER, MANAGED_PRICE } from '../price';
import { SITE_URL } from '../site-meta';

export const TOOL_NAME = 'plan_my_automations';
export const MAX_CHORE_CHARS = 2000;
export const MAX_SUGGESTIONS = 5;

// ── The chores, straight from the first-five menu (so the page and the tool never disagree) ─────────

type GroupId = (typeof FIRST_FIVE.menu.groups)[number]['id'];

/** The menu chore in `group` that starts with `start`. Throws at load if the menu changed under us. */
function chore(group: GroupId, start: string): string {
  const g = FIRST_FIVE.menu.groups.find((x) => x.id === group);
  const c = g?.chores.find((x) => x.startsWith(start));
  if (!c) throw new Error(`first-five menu has no "${start}…" chore in ${group}`);
  return c;
}

/** Hours a week one automation of this kind gives back. Always shown as an estimate. */
type Hours = { low: number; high: number };

type BusyworkKind = {
  id: string;
  /** Words an owner uses when they describe this kind of busywork. Matched as whole words or phrases. */
  words: readonly string[];
  hours: Hours;
  /** Menu chores of this kind, with the kind of business each belongs to. */
  chores: readonly { group: GroupId; text: string }[];
};

export const BUSYWORK_KINDS: readonly BusyworkKind[] = [
  {
    id: 'invoices',
    words: [
      'invoice',
      'invoices',
      'invoicing',
      'unpaid',
      'overdue',
      'payment',
      'payments',
      'billing',
      'bill',
      'bills',
      'paid',
      'receivable',
      'receivables',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'every-business', text: chore('every-business', 'Chase every unpaid invoice') },
      { group: 'consultancies', text: chore('consultancies', "Pull each client's hours") },
    ],
  },
  {
    id: 'inbox',
    words: ['inbox', 'email', 'emails', 'mail', 'reply', 'replies', 'thread', 'threads'],
    hours: { low: 2, high: 5 },
    chores: [
      { group: 'every-business', text: chore('every-business', 'Sort your inbox') },
      { group: 'lawyers', text: chore('lawyers', 'Sum up a long email thread') },
    ],
  },
  {
    id: 'follow-ups',
    words: [
      'follow up',
      'follow-up',
      'follow-ups',
      'followup',
      'notes',
      'meeting notes',
      'call notes',
      'minutes',
      'write up',
      'write-up',
      'action items',
      'to-do',
      'todo',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'every-business', text: chore('every-business', 'Draft the follow-up email') },
      { group: 'every-business', text: chore('every-business', 'Turn meeting notes') },
      { group: 'financial-planners', text: chore('financial-planners', 'Write up meeting notes') },
    ],
  },
  {
    id: 'reports',
    words: [
      'report',
      'reports',
      'reporting',
      'numbers',
      'metrics',
      'kpi',
      'kpis',
      'dashboard',
      'update',
      'updates',
      'status',
      'analytics',
      'traffic',
      'ads',
    ],
    hours: { low: 1, high: 4 },
    chores: [
      {
        group: 'every-business',
        text: chore('every-business', "Send the team last week's numbers"),
      },
      { group: 'agencies', text: chore('agencies', "Build each client's monthly ads") },
      { group: 'consultancies', text: chore('consultancies', 'Send each client a weekly update') },
      { group: 'brokers', text: chore('brokers', 'Send clients an update at every step') },
      {
        group: 'financial-planners',
        text: chore('financial-planners', "Prepare each client's review pack"),
      },
    ],
  },
  {
    id: 'intake',
    words: [
      'intake',
      'onboarding',
      'onboard',
      'new client',
      'new clients',
      'enquiry',
      'enquiries',
      'inquiry',
      'inquiries',
      'lead',
      'leads',
      'conflict',
      'conflicts',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'lawyers', text: chore('lawyers', 'Turn a new enquiry') },
      { group: 'lawyers', text: chore('lawyers', 'Draft the engagement letter') },
      { group: 'brokers', text: chore('brokers', 'Collect the papers for each application') },
    ],
  },
  {
    id: 'chasing',
    words: [
      'chase',
      'chasing',
      'documents',
      'document',
      'paperwork',
      'papers',
      'forms',
      'statements',
      'missing',
      'sign-off',
      'signoff',
      'approval',
      'approvals',
      'quotes',
      'nudge',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'lawyers', text: chore('lawyers', 'Chase clients for missing documents') },
      {
        group: 'financial-planners',
        text: chore('financial-planners', 'Chase clients for the forms'),
      },
      { group: 'agencies', text: chore('agencies', 'Chase client sign-off') },
      { group: 'brokers', text: chore('brokers', 'Chase lenders and insurers') },
      { group: 'agencies', text: chore('agencies', "Collect the week's content") },
    ],
  },
  {
    id: 'reminders',
    words: [
      'remind',
      'reminder',
      'reminders',
      'calendar',
      'schedule',
      'scheduling',
      'meeting',
      'meetings',
      'appointment',
      'appointments',
      'booking',
      'bookings',
      'renewal',
      'renewals',
      'deadline',
      'deadlines',
      'court',
      'filing',
      'review',
      'reviews',
      'birthday',
      'birthdays',
      'anniversary',
    ],
    hours: { low: 1, high: 2 },
    chores: [
      { group: 'every-business', text: chore('every-business', 'Remind clients the day before') },
      { group: 'lawyers', text: chore('lawyers', 'Remind you of every court') },
      {
        group: 'financial-planners',
        text: chore('financial-planners', 'Book every annual review'),
      },
      { group: 'brokers', text: chore('brokers', 'Remind clients of renewals') },
      {
        group: 'financial-planners',
        text: chore('financial-planners', "Send a note on each client's birthday"),
      },
    ],
  },
  {
    id: 'timesheets',
    words: [
      'timesheet',
      'timesheets',
      'time sheet',
      'time sheets',
      'hours',
      'time tracking',
      'billable',
      'retainer',
      'retainers',
    ],
    hours: { low: 1, high: 2 },
    chores: [
      { group: 'consultancies', text: chore('consultancies', 'Fill in timesheets') },
      { group: 'agencies', text: chore('agencies', 'Tell you when a retainer') },
      { group: 'consultancies', text: chore('consultancies', "Pull each client's hours") },
    ],
  },
  {
    id: 'proposals',
    words: [
      'proposal',
      'proposals',
      'quote',
      'pitch',
      'pitches',
      'contract',
      'contracts',
      'engagement letter',
      'sow',
      'scope',
      'discovery',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'consultancies', text: chore('consultancies', 'Turn a discovery call') },
      { group: 'lawyers', text: chore('lawyers', 'Draft the engagement letter') },
      { group: 'consultancies', text: chore('consultancies', 'File every signed contract') },
    ],
  },
  {
    id: 'records',
    words: [
      'crm',
      'log',
      'logging',
      'data entry',
      'copy paste',
      'copy-paste',
      'copying',
      'spreadsheet',
      'spreadsheets',
      'records',
      'file',
      'filing',
      'folders',
      'admin',
    ],
    hours: { low: 1, high: 3 },
    chores: [
      { group: 'brokers', text: chore('brokers', 'Log every call and email') },
      { group: 'consultancies', text: chore('consultancies', 'File every signed contract') },
      { group: 'lawyers', text: chore('lawyers', 'Sum up a long email thread') },
    ],
  },
  {
    id: 'tasks',
    words: ['brief', 'briefs', 'tasks', 'task', 'project', 'projects', 'assign', 'team'],
    hours: { low: 1, high: 2 },
    chores: [
      { group: 'agencies', text: chore('agencies', "Turn a client's brief") },
      { group: 'every-business', text: chore('every-business', 'Turn meeting notes') },
    ],
  },
];

/** Hours for a chore that came in only as padding (no keyword matched it). */
const DEFAULT_HOURS: Hours = { low: 1, high: 2 };

// ── Kinds of business → the menu group that is theirs ────────────────────────────────────────────────

const BUSINESS_WORDS: readonly { group: GroupId; words: readonly string[] }[] = [
  {
    group: 'lawyers',
    words: [
      'law',
      'lawyer',
      'lawyers',
      'legal',
      'attorney',
      'attorneys',
      'solicitor',
      'solicitors',
      'firm of solicitors',
      'paralegal',
    ],
  },
  {
    group: 'financial-planners',
    words: [
      'financial planner',
      'financial planners',
      'financial planning',
      'financial adviser',
      'financial advisor',
      'adviser',
      'advisor',
      'wealth',
      'planner',
      'planners',
      'ria',
    ],
  },
  {
    group: 'brokers',
    words: [
      'broker',
      'brokers',
      'brokerage',
      'mortgage',
      'mortgages',
      'insurance',
      'insurer',
      'lender',
      'lenders',
    ],
  },
  {
    group: 'agencies',
    words: [
      'agency',
      'agencies',
      'marketing',
      'design',
      'creative',
      'studio',
      'ads',
      'advertising',
      'social media',
      'seo',
    ],
  },
  {
    group: 'consultancies',
    words: [
      'consultancy',
      'consultancies',
      'consulting',
      'consultant',
      'consultants',
      'software',
      'dev shop',
      'development',
      'freelance',
      'freelancer',
      'accountant',
      'accounting',
      'bookkeeping',
      'bookkeeper',
    ],
  },
];

// ── Client data: never asked for, never kept, never used ─────────────────────────────────────────────

const CLIENT_DATA: readonly { kind: string; re: RegExp }[] = [
  { kind: 'an email address', re: /[\w.+-]+@[\w-]+(\.[\w-]+)+/g },
  { kind: 'an IBAN or account number', re: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}\b/g },
  { kind: 'a card number', re: /\b(?:\d[ -]?){13,19}\b/g },
  { kind: 'an ID number', re: /\b\d{3}-\d{2}-\d{4}\b/g },
  {
    kind: 'a phone number',
    re: /(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?)?\d{3,4}[\s.-]\d{3,4}(?:[\s.-]\d{2,4})?/g,
  },
  { kind: 'an account or reference number', re: /\b\d{7,}\b/g },
  {
    kind: 'a postal address',
    re: /\b\d{1,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Boulevard|Blvd|Way|Court|Ct)\b\.?/g,
  },
];

/** Strip anything that looks like a client's details. Returns the clean text and what kinds were found. */
export function stripClientData(text: string): { clean: string; found: string[] } {
  let clean = text;
  const found: string[] = [];
  for (const { kind, re } of CLIENT_DATA) {
    const next = clean.replace(re, ' ');
    if (next !== clean && !found.includes(kind)) found.push(kind);
    clean = next;
  }
  return { clean, found };
}

// ── The booking link ─────────────────────────────────────────────────────────────────────────────────

/** A safe utm_medium from whatever we know of the client app: lower-case slug, or "unknown". */
export function clientSlug(raw: string | undefined | null): string {
  const s = (raw ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/, '');
  return s.length > 0 ? s : 'unknown';
}

/**
 * The app the owner is in, from the HTTP User-Agent, when they didn't say. Known apps get their plain
 * name so PostHog groups them; anything else gets the product token of the agent (before the "/").
 */
export function clientFromUserAgent(ua: string | undefined | null): string | undefined {
  const u = (ua ?? '').toLowerCase();
  if (!u) return undefined;
  const known: [RegExp, string][] = [
    [/claude[- ]?code/, 'claude-code'],
    [/claude/, 'claude'],
    [/anthropic/, 'claude'],
    [/chatgpt|openai/, 'chatgpt'],
    [/cursor/, 'cursor'],
    [/vs ?code|visual studio code/, 'vscode'],
    [/windsurf|codeium/, 'windsurf'],
    [/mcp-inspector|inspector/, 'mcp-inspector'],
  ];
  for (const [re, name] of known) if (re.test(u)) return name;
  return undefined;
}

/** The Book a call link: the home page with the booking calendar open, tagged for PostHog. */
export function bookingUrl(client: string | undefined | null): string {
  const u = new URL('/', SITE_URL);
  u.searchParams.set('book', '1');
  u.searchParams.set('utm_source', 'mcp');
  u.searchParams.set('utm_medium', clientSlug(client));
  u.searchParams.set('utm_campaign', TOOL_NAME);
  return u.toString();
}

// ── Matching ─────────────────────────────────────────────────────────────────────────────────────────

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** How many of `words` appear in `text` as whole words or phrases. */
function hits(text: string, words: readonly string[]): number {
  let n = 0;
  for (const w of words)
    if (new RegExp(`(^|[^a-z0-9])${escapeRe(w)}([^a-z0-9]|$)`, 'i').test(text)) n += 1;
  return n;
}

const STOP = new Set([
  'the',
  'and',
  'for',
  'every',
  'each',
  'with',
  'your',
  'you',
  'into',
  'from',
  'that',
  'what',
  'them',
  'they',
  'this',
  'their',
  'our',
  'about',
  'before',
  'after',
  'week',
  'day',
]);

/** The meaningful words in a text, lower-case, with a plural "s" dropped so "invoices" meets "invoice". */
function words(text: string): Set<string> {
  const out = new Set<string>();
  for (const w of text.toLowerCase().match(/[a-z][a-z'-]+/g) ?? []) {
    if (w.length < 3 || STOP.has(w)) continue;
    out.add(w.replace(/'s$/, '').replace(/s$/, ''));
  }
  return out;
}

/** The menu group for a kind of business, from what the owner said (business field first, then the chore). */
export function businessGroup(business: string | undefined, chore: string): GroupId | undefined {
  for (const source of [business ?? '', chore]) {
    let best: { group: GroupId; n: number } | undefined;
    for (const b of BUSINESS_WORDS) {
      const n = hits(source, b.words);
      if (n > 0 && (!best || n > best.n)) best = { group: b.group, n };
    }
    if (best) return best.group;
  }
  return undefined;
}

export type Suggestion = {
  /** The automation, in the owner's words, from the first-five menu. */
  automation: string;
  /** The kind of busywork it matched. */
  kind: string;
  /** Hours a week it gives back. An estimate: it depends on how often the chore comes round. */
  hoursPerWeek: Hours;
};

export type Plan = {
  suggestions: Suggestion[];
  /** Total hours a week back across the suggestions, as an estimate. */
  hoursPerWeek: Hours;
  /** Whether anything in the owner's words matched a kind of busywork (false = the starter five). */
  matched: boolean;
  business: GroupId | undefined;
  /** Kinds of client details that were pasted and ignored. Empty when there were none. */
  ignoredClientData: string[];
  offer: {
    builtForYou: number;
    days: number;
    costToStart: string;
    then: string;
    priceUsdPerMonth: number;
    credits: string;
  };
  bookingUrl: string;
  pickYourFiveUrl: string;
};

export type PlanInput = { chore: string; business?: string; client?: string };

/** The plan for one chore. Pure and deterministic. */
export function planAutomations(input: PlanInput): Plan {
  const raw = (input.chore ?? '').slice(0, MAX_CHORE_CHARS);
  const { clean, found } = stripClientData(raw);
  const businessText = stripClientData((input.business ?? '').slice(0, 200)).clean;
  const group = businessGroup(businessText, clean);

  // Score each kind by its keyword hits; best first, ties keep the list order.
  const scored = BUSYWORK_KINDS.map((k, i) => ({ k, i, n: hits(clean, k.words) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.i - b.i);

  const picked: Suggestion[] = [];
  const seen = new Set<string>();
  const add = (text: string, kind: string, hours: Hours) => {
    if (picked.length >= MAX_SUGGESTIONS || seen.has(text)) return;
    seen.add(text);
    picked.push({ automation: text, kind, hoursPerWeek: hours });
  };

  // Within a kind, the chore closest to the owner's own words comes first, then their kind of business.
  const said = words(clean);
  const overlap = (text: string) => [...words(text)].filter((w) => said.has(w)).length;
  const ordered = (k: BusyworkKind) =>
    [...k.chores].sort(
      (a, b) =>
        overlap(b.text) - overlap(a.text) || Number(b.group === group) - Number(a.group === group),
    );
  // Round one: the best chore of each matched kind.
  // A chore from another kind of firm only leads when it matches the owner's words closely.
  const fits = (c: { group: GroupId; text: string }) =>
    !group || c.group === group || c.group === 'every-business' || overlap(c.text) >= 2;
  for (const { k } of scored) {
    const first = ordered(k).find((c) => !seen.has(c.text) && fits(c));
    if (first) add(first.text, k.id, k.hours);
  }
  // Round two: the rest of each matched kind's chores that fit this business (or every business).
  for (const { k } of scored)
    for (const c of ordered(k))
      if (!group || c.group === group || c.group === 'every-business') add(c.text, k.id, k.hours);
  // Pad to five from their kind of business, then the chores every business has.
  const pad = (g: GroupId | undefined) => {
    const grp = FIRST_FIVE.menu.groups.find((x) => x.id === g);
    for (const text of grp?.chores ?? []) add(text, 'starter', DEFAULT_HOURS);
  };
  pad(group);
  pad('every-business');

  const hoursPerWeek = picked.reduce(
    (t, s) => ({ low: t.low + s.hoursPerWeek.low, high: t.high + s.hoursPerWeek.high }),
    { low: 0, high: 0 },
  );

  return {
    suggestions: picked,
    hoursPerWeek,
    matched: scored.length > 0,
    business: group,
    ignoredClientData: found,
    offer: {
      builtForYou: 5,
      days: 14,
      costToStart: 'no cost',
      then: `${MANAGED_PRICE} ${MANAGED_PER}, flat`,
      priceUsdPerMonth: Number(MANAGED_PRICE.replace(/[^0-9.]/g, '')),
      credits: 'none, the price never moves with how much it runs',
    },
    bookingUrl: bookingUrl(input.client),
    pickYourFiveUrl: `${SITE_URL}${FIRST_FIVE_PATH}`,
  };
}

// ── The reply the owner reads ────────────────────────────────────────────────────────────────────────

function hoursText(h: Hours): string {
  return h.low === h.high
    ? `about ${h.low} hours a week`
    : `about ${h.low} to ${h.high} hours a week`;
}

const STEPS = FIRST_FIVE.happens.steps;

/** The plan as text the chat app shows the owner. Never repeats what they typed. */
export function planText(plan: Plan): string {
  const lines: string[] = [];
  if (plan.ignoredClientData.length > 0) {
    lines.push(
      `You pasted what looks like client details (${plan.ignoredClientData.join(', ')}). OGAC didn't keep them or use them. Describe the chore in general words and it works just as well.`,
      '',
    );
  }
  lines.push(
    plan.matched
      ? "Here's what OGAC would build for you first:"
      : "Here are five chores most owners hand to OGAC first. Tell me more about yours and I'll match them closer:",
    '',
  );
  plan.suggestions.forEach((s, i) => {
    lines.push(`${i + 1}. ${s.automation} Time back: ${hoursText(s.hoursPerWeek)} (our estimate).`);
  });
  lines.push(
    '',
    `Together that's ${hoursText(plan.hoursPerWeek)} back, as our estimate.`,
    '',
    `How you get them: book a call and walk us through how you do these today. ${STEPS[1].body} ${STEPS[2].body} ${LANDING.trustLine}`,
    '',
    LANDING.reasons.items.find((r) => r.name.startsWith('Private'))?.body ?? '',
    '',
    `${LANDING.cta}: ${plan.bookingUrl}`,
    `More chores to pick from: ${plan.pickYourFiveUrl}`,
  );
  return lines.join('\n');
}

export const TOOL_TITLE = 'Plan my automations';

export const TOOL_DESCRIPTION =
  "Describe a chore or busywork you keep doing by hand, in plain words, and get back the automations OGAC would build for it, the time each gives back (an estimate), and a link to book a call. OGAC builds your first five in 14 days at no cost, then it's " +
  `${MANAGED_PRICE} ${MANAGED_PER} flat, with no credits. Don't paste client names, emails or numbers: describe the chore in general words.`;
