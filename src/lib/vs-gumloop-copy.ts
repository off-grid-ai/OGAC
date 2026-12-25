// ─── "OGAC vs Gumloop" — the comparison page's copy ────────────────────────────────
//
// For owners already shopping Gumloop (Alfred Maxxed move tw305823my2ilbwx). Answer first, then the two
// side by side, when Gumloop is the better pick, and the FAQ (also FAQPage JSON-LD from the same items).
// It leads with built for you, private all the way to the AI and nothing to look after. Gumloop's
// figures come from its own credits page (Pro plan, credit price, the fee on runs, the trial) and its
// pricing page (the custom plan), stated as facts. Layout: src/app/_landing/vs-page.tsx.
// Rules: test/vs-pages.test.ts.

import {
  OGAC_PAYS,
  OGAC_PRIVATE,
  VS_CLOSE,
  VS_HAPPENS,
  VS_MORE,
  type VsCopy,
} from './compare-pages';
import { MANAGED_PRICE } from './price';

const GUMLOOP_CREDITS = 'https://docs.gumloop.com/core-concepts/credits';
const GUMLOOP_PRICING = 'https://www.gumloop.com/pricing';

/** Gumloop's Pro plan, from its credits page. */
export const GUMLOOP = {
  pro: '$37',
  credits: '20,000',
  extraCredit: '$0.005',
  runFee: '8%',
  runFeeOwnKeys: '16%',
  trialDays: 14,
} as const;

export const VS_GUMLOOP = {
  path: '/ogac-vs-gumloop',
  rival: 'Gumloop',
  meta: {
    title: 'OGAC vs Gumloop: Built for You or Build It Yourself',
    description:
      'OGAC vs Gumloop: who builds your automations, who keeps them working, where the AI runs and what each costs. Your first five are built free in 14 days.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners choosing an AI tool for their busywork',
    headline: 'OGAC vs Gumloop: have it built for you, or build it yourself',
    answer: `Pick OGAC if you want your busywork handed off. Your first five automations are built for you in 14 days at no cost, the AI runs privately on Boost, and we keep everything running for ${MANAGED_PRICE} a month. Pick Gumloop if you'd rather build your own agents, on Pro at ${GUMLOOP.pro} a month for ${GUMLOOP.credits} credits.`,
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  month: {
    heading: 'What you pay for each month',
    suffix: 'a month',
    ours: {
      label: 'OGAC Managed',
      price: MANAGED_PRICE,
      note: 'Built for you, hosted and kept running. The AI runs on Boost credits.',
    },
    rivals: [
      {
        label: 'Gumloop Pro',
        price: GUMLOOP.pro,
        note: `${GUMLOOP.credits} credits a month, and you build each agent`,
      },
    ],
  },
  compare: {
    heading: 'OGAC and Gumloop, side by side',
    intro: 'Who builds it, where your data goes and what you pay on each one.',
    columns: ['', 'OGAC', 'Gumloop'],
    rows: [
      {
        topic: 'Who builds it',
        ours: 'We build your first five in 14 days, at no cost. After that you describe a new one in plain words and it runs.',
        rival: 'You build each agent yourself. Help from their own team comes on the custom plan.',
      },
      {
        topic: 'Who keeps it working',
        ours: 'We do. Hosting, updates and fixes are part of Managed.',
        rival: 'You do. When an app or a step changes, you update the agent.',
      },
      {
        topic: 'Where the AI runs',
        ours: OGAC_PRIVATE.row,
        rival:
          "Gumloop's cloud, on the AI model you pick from more than 35. A private cloud and custom data retention rules come on the custom plan.",
      },
      {
        topic: 'On your own server',
        ours: OGAC_PRIVATE.selfInstall,
        rival: 'Gumloop runs in its own cloud.',
      },
      {
        topic: 'What you pay',
        ours: OGAC_PAYS,
        rival: `Pro is ${GUMLOOP.pro} a month for ${GUMLOOP.credits} credits. Extra credits are ${GUMLOOP.extraCredit} each, and each run carries an ${GUMLOOP.runFee} fee on what it uses (${GUMLOOP.runFeeOwnKeys} with your own AI keys).`,
      },
      {
        topic: 'Trying it',
        ours: 'Five working automations on your real work, in 14 days, at no cost',
        rival: `A ${GUMLOOP.trialDays}-day Pro trial with a card on file, which turns into a paid plan unless you cancel`,
      },
    ],
    sourceLead: "Gumloop's figures come from",
    sources: [
      { label: "Gumloop's credits page", href: GUMLOOP_CREDITS },
      { label: 'its pricing page', href: GUMLOOP_PRICING },
    ],
    more: VS_MORE,
  },
  why: {
    heading: 'What the difference means for your week',
    points: [
      {
        name: 'You get the work done, with no builder to learn',
        body: 'Gumloop hands you a builder, so your evenings go into setting up agents. With OGAC you name the chores on a call, like chasing invoices or client intake, and your first five are running on your real work within 14 days.',
      },
      OGAC_PRIVATE.point,
      {
        name: 'Nothing to look after',
        body: "When an app you use changes, someone has to fix the agent that talks to it. On Gumloop that's you. On OGAC we host your automations, keep them working and build the next one when you describe it.",
      },
    ],
  },
  rivalWins: {
    heading: 'When Gumloop is the better pick',
    intro: 'Some teams are better off on Gumloop. Go with Gumloop if:',
    items: [
      `You enjoy building and want to make your own agents tonight, starting at ${GUMLOOP.pro} a month.`,
      'Your use is light and you have the time to build. A few runs a week fit inside the Pro credits.',
      'You want to pick the AI model for each step, from more than 35, or plug in your own AI keys.',
      'You run a large company that wants single sign-on, audit logs and a private cloud with their team on call. Gumloop sells that on its custom plan.',
    ],
    outro:
      "If you'd rather have the building and the upkeep done for you, book a call and we'll start on your first five.",
  },
  happens: VS_HAPPENS,
  faq: {
    heading: 'Questions owners ask before they pick one',
    items: [
      {
        q: 'Do I have to build the automations myself?',
        a: "No. Your first five are built for you in 14 days, around the chores you name on the call. After that you describe a new one in plain words and it's built and running, with no builder to learn.",
      },
      {
        q: "Where does my clients' data go?",
        a: 'On Gumloop it runs in their cloud, on the AI model you pick. On OGAC your workspace is walled off and the AI runs on Boost with zero data retention, so no model provider keeps what your clients tell you. You can also run it on your own server.',
      },
      {
        q: 'What does each one cost?',
        a: `Gumloop Pro is ${GUMLOOP.pro} a month for ${GUMLOOP.credits} credits, with extra credits at ${GUMLOOP.extraCredit} each and an ${GUMLOOP.runFee} fee on each run, and you do the building. OGAC Managed is ${MANAGED_PRICE} a month for building, hosting and keeping your automations running, and the AI runs on Boost credits.`,
      },
      {
        q: 'What is the 8% fee on Gumloop?',
        a: `Gumloop adds ${GUMLOOP.runFee} on top of the credits each run uses for AI, compute and tool calls, or ${GUMLOOP.runFeeOwnKeys} if you bring your own AI keys.`,
      },
      {
        q: 'Can you move my Gumloop agents over?',
        a: "Yes. Tell us what each agent does on the call and it's rebuilt for you as part of your first five, at no cost.",
      },
      {
        q: 'How do I try each one before paying?',
        a: `Gumloop gives you a ${GUMLOOP.trialDays}-day Pro trial with a card on file. OGAC builds your first five automations on your real work in 14 days at no cost, and if they don't earn their keep you walk away and pay nothing.`,
      },
    ],
  },
  close: VS_CLOSE,
} as const satisfies VsCopy;
