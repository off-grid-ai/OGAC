// ─── "OGAC vs Lindy" — the comparison page's copy ──────────────────────────────────
//
// A comparison page for owners already shopping Lindy (Alfred Maxxed move af89hl0bmy1hmhzl). It answers
// the question first, compares the two side by side (who builds it, what a month costs, where the AI
// runs), says plainly when Lindy is the better pick, then answers the FAQ, which is also emitted as
// FAQPage JSON-LD from the SAME items. Every Lindy fact comes from Lindy's own pricing page, linked next
// to the table. Layout lives in src/app/ogac-vs-lindy/page.tsx.
// test/vs-lindy-copy.test.ts holds it to the owner copy rules (src/lib/owner-copy-rules.ts).

import { FLAT_PRICE } from './flat-price-copy';
import { MANAGED_PRICE } from './price';

export const VS_LINDY_PATH = '/ogac-vs-lindy';

const LINDY_PRICING = 'https://www.lindy.ai/pricing';

/** Lindy's Team plan, from its pricing page. The five-person figure is derived, never typed twice. */
export const LINDY = {
  perUser: 49.99,
  creditsPerUser: '5,000',
  topUp: '$10 per 1,000 credits',
  freeCredits: '$50',
  freeDays: 7,
} as const;

export const TEAM_OF_FIVE_ON_LINDY = `$${(LINDY.perUser * 5).toFixed(2)}`;

export type CompareRow = { topic: string; ours: string; lindy: string };

export const VS_LINDY = {
  path: VS_LINDY_PATH,
  meta: {
    // Under 60 characters for the search result title; 70 to 160 for the description.
    title: 'OGAC vs Lindy: Built for You vs Build It Yourself',
    description:
      'OGAC vs Lindy: who builds your automations, what a month costs and where the AI runs. Your first five are built for you in 14 days at no cost.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners choosing an AI assistant for their busywork',
    headline: 'OGAC vs Lindy: have it built for you, or build it yourself',
    answer:
      `Pick OGAC if you want your busywork handed off and kept private. Your first five automations are built for you in 14 days at no cost, then your whole team pays ${MANAGED_PRICE} a month for the building and upkeep, with the AI on Boost credits. Pick Lindy if you'd rather build your own agents today and pay $49.99 a month for each person, with ${LINDY.creditsPerUser} credits each.`,
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  month: {
    heading: 'A five-person team, one month',
    suffix: 'a month',
    ours: { label: 'OGAC', price: MANAGED_PRICE, note: 'Built and kept running for you, plus the AI on Boost credits' },
    lindy: {
      label: 'Lindy Team',
      price: TEAM_OF_FIVE_ON_LINDY,
      note: 'Before any top-ups, and you build every agent',
    },
  },
  compare: {
    heading: 'OGAC and Lindy, side by side',
    intro: 'What you get, what you pay and where your data goes on each one.',
    columns: ['', 'OGAC', 'Lindy'],
    rows: [
      {
        topic: 'Who builds it',
        ours: 'We build your first five in 14 days. After that you describe a new one in plain words and it runs.',
        lindy: 'You build each agent yourself. The Team plan includes live onboarding.',
      },
      {
        topic: 'What you pay',
        ours: `${MANAGED_PRICE} a month for your whole team, with the AI on Boost credits`,
        lindy: `$${LINDY.perUser} a month for each active user`,
      },
      {
        topic: 'When you use more',
        ours: 'The monthly fee stays the same, and the AI uses more Boost credits.',
        lindy: `Each user gets ${LINDY.creditsPerUser} credits a month, and one big build can use 1,000 to 2,500. Top up at ${LINDY.topUp}, or actions pause until next month.`,
      },
      {
        topic: 'A team of five',
        ours: `${MANAGED_PRICE} a month, plus the AI on Boost credits`,
        lindy: `${TEAM_OF_FIVE_ON_LINDY} a month before top-ups`,
      },
      {
        topic: 'Where the AI runs',
        ours: 'Boost, our private AI, with zero data retention. No model provider keeps or trains on what your clients tell you.',
        lindy:
          "Lindy's cloud, on the AI model you pick for each task. Lindy says your data is encrypted and never used to train models.",
      },
      {
        topic: 'On your own server',
        ours: 'Free for up to 25 people, with the code public on GitHub',
        lindy: 'Not offered. Lindy runs in its own cloud.',
      },
      {
        topic: 'Trying it',
        ours: 'Five working automations on your real work, in 14 days, at no cost',
        lindy: '$50 of free credits that last 7 days',
      },
    ] satisfies CompareRow[],
    sourceLead: "Lindy's figures come from",
    source: { label: "Lindy's pricing page", href: LINDY_PRICING },
    more: {
      label: 'What a month costs on Gumloop, Zapier and Relevance AI',
      href: FLAT_PRICE.path,
    },
  },
  why: {
    heading: 'What the difference means for your week',
    points: [
      {
        name: 'You get the work done, with no builder to learn',
        body: 'Lindy gives you a builder, so your evenings go into setting up agents. With OGAC you name the chores on a call, like chasing invoices or client intake. Your first five are running on your real work within 14 days.',
      },
      {
        name: 'Nothing for you to look after',
        body: `On Lindy you build each agent, and when an app changes or an agent stops, fixing it is on you. On OGAC ${MANAGED_PRICE} a month covers the building, the hosting and the fixing, so you hand over a chore and stop thinking about it.`,
      },
      {
        name: "Your clients' data stays private, all the way to the AI",
        body: 'Your workspace is walled off from every other customer, and the AI runs on Boost with zero data retention. Need it on your own server for a client who asks? Self-install is free for up to 25 people.',
      },
    ],
  },
  lindyWins: {
    heading: 'When Lindy is the better pick',
    intro: 'Some teams are better off on Lindy. Go with Lindy if:',
    items: [
      'You enjoy building and want to make and tweak your own agents tonight, with $50 of free credits to start.',
      `You're one or two people with light use. Two Lindy seats cost $99.98 a month, less than ${MANAGED_PRICE}.`,
      'You want an assistant you can text over iMessage, or one that uses a computer the way a person does. Both come with Lindy Team.',
      'You need HIPAA with a signed BAA, single sign-on and audit logs. Lindy sells those on its top plan, priced by contract.',
    ],
    outro:
      "If you'd rather have the building and upkeep done for you, book a call and we'll start on your first five.",
  },
  happens: FLAT_PRICE.happens,
  faq: {
    heading: 'Questions owners ask before they pick one',
    items: [
      {
        q: 'Is OGAC cheaper than Lindy?',
        a: `On the monthly fee, for a team of three or more. Five people on Lindy Team start at ${TEAM_OF_FIVE_ON_LINDY} a month before any top-ups, while your whole team pays ${MANAGED_PRICE} on OGAC, plus the AI on Boost credits. One or two people with light use pay less on Lindy.`,
      },
      {
        q: 'What happens when I run out of Lindy credits?',
        a: 'Lindy pauses the actions that use credits until your next month starts, unless you top up at $10 per 1,000 credits. On OGAC the AI runs on Boost credits, and the monthly fee pays for the building, hosting and upkeep.',
      },
      {
        q: 'Do I have to build the automations myself?',
        a: "No. Your first five are built for you in 14 days, around the chores you name on the call. After that you describe a new one in plain words and it's built and running, with no builder to learn.",
      },
      {
        q: 'Can you move my Lindy agents over?',
        a: "Yes. Tell us what each agent does on the call and it's rebuilt for you as part of your first five, at no cost.",
      },
      {
        q: 'Does either one train AI on my data?',
        a: 'Lindy says your data is encrypted, never sold and never used to train models. On OGAC the AI runs on Boost with zero data retention, so no model provider keeps what your clients tell you. If a client asks, you can run it on your own server too.',
      },
      {
        q: 'How do I try each one before paying?',
        a: "Lindy gives you $50 of free credits for 7 days to build with. OGAC builds your first five automations on your real work in 14 days at no cost, and if they don't earn their keep you walk away and pay nothing.",
      },
    ],
  },
  close: {
    heading: 'Get your first five automations built in 14 days, then one monthly fee',
    body: 'Book a call and tell us the busywork you want gone. Your first five are built at no cost, and you see the hours come back before you pay a thing. After that, one monthly fee covers building, hosting and upkeep, with the AI on Boost credits.',
    homeLink: 'See how OGAC works',
  },
} as const;

export type VsLindyCopy = typeof VS_LINDY;
