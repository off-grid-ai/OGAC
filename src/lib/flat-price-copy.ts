// ─── "AI automation built and run for one monthly fee" — the article's copy and structured data ─────
//
// A search page for owners comparing automation prices (Alfred Maxxed move uvr6bh4imy1n43n7). The URL
// keeps its old name so links survive. Managed is one monthly fee for building, hosting and keeping the
// automations running; the AI runs privately on Boost, paid for in Boost credits (Mac, 25 Dec 2026).
// It answers the question first, says what happens when you book, then answers the FAQ, which is also
// emitted as FAQPage JSON-LD built from the SAME items, so what Google reads and what the reader sees
// can't drift. Copy lives here, layout in src/app/ai-automation-flat-price/page.tsx. Rival prices come
// from each rival's own pricing page; the source link sits next to every one.
// test/flat-price-copy.test.ts holds it to the owner copy rules (src/lib/owner-copy-rules.ts).

import { MANAGED_PRICE } from './price';

export const FLAT_PRICE_PATH = '/ai-automation-flat-price';

export type RivalRow = {
  tool: string;
  pays: string;
  more: string;
  builtForYou: string;
  /** The same facts, short, for the side-by-side table: the monthly price, whether it is kept working
   *  for you (someone else fixes what breaks) and whether it is built for you. */
  short: { month: string; kept: boolean; built: boolean };
  source?: { label: string; href: string };
  ours?: true;
};

export const FLAT_PRICE = {
  path: FLAT_PRICE_PATH,
  meta: {
    // Under 60 characters for the search result title; 70 to 160 for the description.
    title: 'AI Automation Built and Run for One Monthly Fee',
    description: `OGAC builds, hosts and runs your automations for ${MANAGED_PRICE} a month, with private AI on Boost credits. Your first five are built in 14 days at no cost.`,
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners with a team under 10',
    headline: 'AI automation built and run for you, for one monthly fee',
    answer: `OGAC builds your automations, hosts them and keeps them running for ${MANAGED_PRICE} a month. The AI runs privately on Boost and is paid for in Boost credits, with zero data retention, so nothing your clients tell you is kept or trained on. Your first five are built for you in 14 days at no cost, so you see the hours come back before you pay a thing.`,
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  why: {
    heading: 'Why one fee for the building, hosting and upkeep pays off',
    paragraphs: [
      'On a builder tool, the price is only the start. You learn the tool, build each automation in your evenings, and fix it yourself when an app changes. The hours you meant to save go into keeping it working.',
      `With OGAC, ${MANAGED_PRICE} a month pays for all of that. You name a chore, it gets built and hosted, and when something breaks it gets fixed. The AI behind it runs on Boost, our private AI, paid for in Boost credits as your automations use it.`,
    ],
  },
  compare: {
    heading: 'What a month costs on each tool',
    intro: 'Here is what each tool charges a small team, straight from its own pricing page.',
    columns: ['Tool', 'What you pay', 'When you use more', 'Built for you'],
    rows: [
      {
        tool: 'OGAC',
        pays: `${MANAGED_PRICE} a month for your whole team, with the AI on Boost credits`,
        more: 'The monthly fee stays the same. The AI uses more Boost credits.',
        builtForYou: 'Yes, your first five in 14 days',
        short: { month: MANAGED_PRICE, kept: true, built: true },
        ours: true,
      },
      {
        tool: 'Lindy',
        pays: '$49.99 a month for each active user, with 5,000 credits each',
        more: 'Top up at $10 per 1,000 credits, or your agents pause until next month',
        builtForYou: 'No, you build them',
        short: { month: '$49.99 a user', kept: false, built: false },
        source: { label: "Lindy's pricing", href: 'https://www.lindy.ai/pricing' },
      },
      {
        tool: 'Gumloop',
        pays: '$37 a month for 20,000 credits',
        more: '$0.005 for every extra credit, plus an 8% fee on every run',
        builtForYou: 'No, you build them',
        short: { month: '$37', kept: false, built: false },
        source: {
          label: "Gumloop's credits page",
          href: 'https://docs.gumloop.com/core-concepts/credits',
        },
      },
      {
        tool: 'Zapier',
        pays: '$103.50 a month on Team, billed monthly, for 2,000 tasks',
        more: 'Extra tasks cost 2.5 times the base rate',
        builtForYou: 'No, you build them',
        short: { month: '$103.50', kept: false, built: false },
        source: { label: "Zapier's pricing", href: 'https://zapier.com/pricing' },
      },
      {
        tool: 'Relevance AI',
        pays: 'No public price. You talk to sales.',
        more: 'Custom credits, set by contract',
        builtForYou: 'No, you build them',
        short: { month: 'Ask sales', kept: false, built: false },
        source: { label: "Relevance AI's pricing", href: 'https://relevanceai.com/pricing' },
      },
    ] satisfies RivalRow[],
    table: {
      heading: 'Same chores. Who does the work?',
      rows: { month: 'A month', built: 'Built for you', kept: 'Kept working for you' },
      yes: 'Yes',
      no: 'No',
    },
    takeaway: `A five-person team on Lindy starts at about $250 a month before a single top-up, and you build every agent. On OGAC the same team pays ${MANAGED_PRICE} a month plus the AI on Boost credits, and the building and upkeep are done for you.`,
  },
  happens: {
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
        name: 'We keep them running for you',
        body: `Stay on Managed for ${MANAGED_PRICE} a month, flat, and we host them, keep them working and build the new ones you ask for. The AI runs privately on Boost credits.`,
      },
    ],
  },
  covers: {
    heading: `Everything the ${MANAGED_PRICE} covers`,
    items: [
      'Your first five automations, built for you',
      'As many automations as you add after that',
      'Your own walled-off workspace',
      'Hosting, setup and updates',
      'Fixing whatever breaks',
    ],
    ai: 'The AI runs on Boost credits, with zero data retention.',
    selfInstall: 'Rather run it on your own server? Self-install is free for up to 25 people.',
  },
  faq: {
    heading: 'Questions owners ask about the monthly fee',
    items: [
      {
        q: 'What does the monthly fee cover?',
        a: `Building your automations, hosting them, updates and fixing whatever breaks, for your whole team. Add as many automations as you like and the ${MANAGED_PRICE} stays the same. The AI they use runs on Boost credits.`,
      },
      {
        q: 'Why does it cost more than a $37 or $50 plan?',
        a: `Those plans give you a builder, and you do the building and the fixing yourself. ${MANAGED_PRICE} pays for that work to be done for you. Five automations that each save a few hours a week pay for it in the first week.`,
      },
      {
        q: 'How is the AI paid for?',
        a: 'The AI runs on Boost, our private AI, and you pay for it in Boost credits as your automations use it. Boost has zero data retention, so no AI company keeps what your clients tell you or trains on it.',
      },
      {
        q: 'What do I get in the first 14 days?',
        a: "Five automations are built around the chores you name on the call, and they go live on your real work at no cost. If they don't earn their keep, you walk away and pay nothing.",
      },
      {
        q: 'Do I have to move my tools over?',
        a: "No. Tell us what your current tools do and it's rebuilt for you. The apps your automations need get connected, and more whenever you ask.",
      },
      {
        q: 'Can I run it on my own server instead?',
        a: 'Yes. Self-install is free for up to 25 people. You set it up and keep it running yourself, and the code is public on GitHub.',
      },
    ],
  },
  close: {
    heading: 'Get five automations running in 14 days, then one monthly fee to keep them going',
    body: 'Book a call and tell us the busywork you want gone. Your first five are built at no cost. After that, one monthly fee covers building, hosting and upkeep, with the AI on Boost credits.',
    homeLink: 'See how OGAC works',
  },
} as const;

export type FlatPriceCopy = typeof FLAT_PRICE;

// The JSON-LD builders are shared by every article page (src/lib/article-jsonld.ts).
export { articleJsonLd, faqJsonLd, jsonLdScript } from './article-jsonld';
