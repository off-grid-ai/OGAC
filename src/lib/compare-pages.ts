// ─── The comparison pages: one list, and the shape every "OGAC vs ..." page shares ──────────────────
//
// Four pages for owners already shopping a rival: Lindy, Gumloop, Zapier Agents, and Replit and Lovable
// for internal tools. Each one links to the other three from this list (CompareLinks in
// src/app/_landing/vs-page.tsx), so adding a page here links it from all of them.
// The Gumloop, Zapier Agents and Replit/Lovable pages render from VsCopy with the shared VsPage layout.
// The Lindy page keeps its own layout (src/app/ogac-vs-lindy/page.tsx) and is being reworked separately
// for the Boost credits pricing; it picks up <CompareLinks> in that rework.

import type { ArticlePageCopy } from './article-jsonld';
import { MANAGED_PRICE, SELF_INSTALL_FREE_UP_TO } from './price';

export const COMPARE_PAGES = [
  { path: '/ogac-vs-lindy', label: 'OGAC vs Lindy', rival: 'Lindy' },
  { path: '/ogac-vs-gumloop', label: 'OGAC vs Gumloop', rival: 'Gumloop' },
  { path: '/ogac-vs-zapier-agents', label: 'OGAC vs Zapier Agents', rival: 'Zapier Agents' },
  {
    path: '/ogac-vs-replit-and-lovable',
    label: 'OGAC vs Replit and Lovable',
    rival: 'Replit and Lovable',
  },
] as const;

export type ComparePath = (typeof COMPARE_PAGES)[number]['path'];

export const COMPARE_LINKS_HEADING = 'Comparing other tools?';

/** The other comparison pages, for the links at the foot of one of them. */
export function otherComparisons(path: string) {
  return COMPARE_PAGES.filter((p) => p.path !== path);
}

export type VsRow = { topic: string; ours: string; rival: string };
export type MonthCard = { label: string; price: string; note: string };

/** Everything a shared "OGAC vs ..." page renders. */
export type VsCopy = ArticlePageCopy & {
  path: ComparePath;
  /** The rival as the page names it in the nav, the table and the "when it fits" card. */
  rival: string;
  month: { heading: string; suffix: string; ours: MonthCard; rivals: readonly MonthCard[] };
  compare: {
    heading: string;
    intro: string;
    columns: readonly [string, string, string];
    rows: readonly VsRow[];
    sourceLead: string;
    sources: ReadonlyArray<{ label: string; href: string }>;
    more: { label: string; href: string };
  };
  why: { heading: string; points: ReadonlyArray<{ name: string; body: string }> };
  rivalWins: { heading: string; intro: string; items: readonly string[]; outro: string };
};

// ─── What every comparison page says the same way ──────────────────────────────────────────────────
// Managed is a flat monthly fee for building, hosting and keeping it running; the AI runs on Boost,
// paid for in Boost credits. The pages lead with built for you, private to the AI, nothing to look after.

/** What OGAC costs, said the same way on every comparison page. */
export const OGAC_PAYS = `${MANAGED_PRICE} a month on Managed for building, hosting and keeping it running. The AI runs on Boost, paid for in Boost credits.`;

/** The private-AI row and tile, the same on every page. */
export const OGAC_PRIVATE = {
  row: 'Boost, our private AI, with zero data retention, in a workspace walled off from every other customer. No model provider keeps or trains on what your clients tell you.',
  selfInstall: `Free for up to ${SELF_INSTALL_FREE_UP_TO} people, with the code public on GitHub`,
  point: {
    name: "Your clients' data stays private, all the way to the AI",
    body: `Your workspace is walled off from every other customer, and the AI runs on Boost with zero data retention. Need it on your own server for a client who asks? Self-install is free for up to ${SELF_INSTALL_FREE_UP_TO} people.`,
  },
} as const;

export const VS_HAPPENS = {
  heading: 'What happens when you book a call',
  intro: 'You go from a chat about your week to five automations doing the work, in 14 days.',
  steps: [
    {
      name: 'You tell us your busywork',
      body: "On a short call, tell us the chores you'd hand over first, like chasing invoices, client intake or the Friday numbers.",
    },
    {
      name: 'Your first five go live',
      body: "Within 14 days they're running on your real work, at no cost to you.",
    },
    {
      name: 'We keep them running',
      body: `Stay on Managed for ${MANAGED_PRICE} a month. We host your automations, keep them working and build more when you describe them, and the AI runs privately on Boost credits.`,
    },
  ],
} as const;

export const VS_CLOSE = {
  heading: 'Get your first five automations built in 14 days, at no cost',
  body: 'Book a call and tell us the busywork you want gone. Your first five are built for you, and you see the hours come back before you pay a thing.',
  homeLink: 'See how OGAC works',
} as const;

/** Where the table's second link goes: picking the chores to hand over first. */
export const VS_MORE = {
  label: "Pick the five chores you'd hand over first",
  href: '/pick-your-first-five',
} as const;
