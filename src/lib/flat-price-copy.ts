// ─── "AI automation for one flat monthly price, no credits" — the article's copy and structured data ─
//
// A search page for owners who are tired of credit and task billing (Alfred Maxxed move uvr6bh4imy1n43n7).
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
  /** The same facts, short, for the side-by-side table: the monthly price, whether usage is metered
   *  (credits or tasks that run out) and whether it is built for you. */
  short: { month: string; metered: boolean; built: boolean };
  source?: { label: string; href: string };
  ours?: true;
};

export const FLAT_PRICE = {
  path: FLAT_PRICE_PATH,
  meta: {
    // Under 60 characters for the search result title; 70 to 160 for the description.
    title: 'AI Automation for One Flat Monthly Price, No Credits',
    description: `Get your busywork automated for a flat ${MANAGED_PRICE} a month, with no credits and no per-run bill. We build your first five automations in 14 days at no cost.`,
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners with a team under 10',
    headline: 'AI automation for one flat monthly price, with no credits',
    answer: `OGAC automates your busywork for a flat ${MANAGED_PRICE} a month. There are no credits, tasks or per-run fees, so your bill stays the same whether your automations run ten times or ten thousand. Your first five are built for you in 14 days at no cost, so you see the hours come back before you pay a thing.`,
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  why: {
    heading: 'A flat price lets you automate everything worth automating',
    paragraphs: [
      'On a credit plan, each invoice you chase and each email it sorts costs you credits. So the more it helps, the more you pay, and you end up holding back on the very thing you bought to get your evenings back.',
      `One flat price turns that around. You hand over every chore that eats your week, add a new automation on a Tuesday afternoon, and the bill at the end of the month is the same ${MANAGED_PRICE} it was last month.`,
    ],
  },
  compare: {
    heading: 'What a month costs on each tool',
    intro: 'Here is what each tool charges a small team, straight from its own pricing page.',
    columns: ['Tool', 'What you pay', 'When you use more', 'Built for you'],
    rows: [
      {
        tool: 'OGAC',
        pays: `${MANAGED_PRICE} a month, flat, for your whole team`,
        more: 'Nothing changes. Run as much as you like.',
        builtForYou: 'Yes, your first five in 14 days',
        short: { month: MANAGED_PRICE, metered: false, built: true },
        ours: true,
      },
      {
        tool: 'Lindy',
        pays: '$49.99 a month for each active user, with 5,000 credits each',
        more: 'Top up at $10 per 1,000 credits, or your agents pause until next month',
        builtForYou: 'No, you build them',
        short: { month: '$49.99 a user', metered: true, built: false },
        source: { label: "Lindy's pricing", href: 'https://www.lindy.ai/pricing' },
      },
      {
        tool: 'Gumloop',
        pays: '$37 a month for 20,000 credits',
        more: '$0.005 for every extra credit, plus an 8% fee on every run',
        builtForYou: 'No, you build them',
        short: { month: '$37', metered: true, built: false },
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
        short: { month: '$103.50', metered: true, built: false },
        source: { label: "Zapier's pricing", href: 'https://zapier.com/pricing' },
      },
      {
        tool: 'Relevance AI',
        pays: 'No public price. You talk to sales.',
        more: 'Custom credits, set by contract',
        builtForYou: 'No, you build them',
        short: { month: 'Ask sales', metered: true, built: false },
        source: { label: "Relevance AI's pricing", href: 'https://relevanceai.com/pricing' },
      },
    ] satisfies RivalRow[],
    table: {
      heading: 'Same chores. A different bill.',
      rows: { month: 'A month', metered: 'Credits or tasks that run out', built: 'Built for you' },
      noMeter: 'No credits to run out',
      yes: 'Yes',
      no: 'No',
    },
    takeaway: `A five-person team on Lindy starts at about $250 a month before a single top-up. On OGAC the same team pays ${MANAGED_PRICE}, the building is done for you, and the number never moves.`,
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
      'Private AI on Boost, with zero data retention',
      'Your own walled-off workspace',
      'Hosting, setup and updates',
      'No credits, no tasks, no per-run bill',
    ],
    selfInstall: 'Rather run it on your own server? Self-install is free for up to 25 people.',
  },
  faq: {
    heading: 'Questions owners ask about flat pricing',
    items: [
      {
        q: 'Is there a cap on how much my automations can run?',
        a: `Your price stays at ${MANAGED_PRICE} a month however often your automations run. There are no credits to buy, no task counts and no overage, so you can add a new automation whenever you like and the bill stays the same.`,
      },
      {
        q: 'Why does it cost more than a $37 or $50 plan?',
        a: `Those are starting prices that grow with every run, and you still do the building yourself. ${MANAGED_PRICE} includes the building, the hosting, the private AI and the upkeep, and it never moves. Five automations that each save a few hours a week pay for it in the first week.`,
      },
      {
        q: 'Do I pay extra for the AI?',
        a: `No. The AI runs on Boost, our private AI with zero data retention, and it's included in the ${MANAGED_PRICE}. No AI company keeps what your clients tell you or trains on it.`,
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
    heading: 'Get five automations running in 14 days, then one flat price for good',
    body: 'Book a call and tell us the busywork you want gone. Your first five are built at no cost.',
    homeLink: 'See how OGAC works',
  },
} as const;

export type FlatPriceCopy = typeof FLAT_PRICE;

// The JSON-LD builders are shared by every article page (src/lib/article-jsonld.ts).
export { articleJsonLd, faqJsonLd, jsonLdScript } from './article-jsonld';
