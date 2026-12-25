// ─── "OGAC vs Replit and Lovable for internal tools" — the comparison page's copy ──
//
// For owners thinking of building their own internal tool with an AI app builder (Alfred Maxxed move
// tw305823my2ilbwx). It leads with built for you, private all the way to the AI and nothing to look
// after. Replit's figures come from its pricing page. Lovable's pricing page prices plans by the credits
// they include and its plan prices vary by region, so the page describes that model and quotes only the
// free plan. Rivals' prices are stated as facts. Layout: src/app/_landing/vs-page.tsx.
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

const REPLIT_PRICING = 'https://replit.com/pricing';
const LOVABLE_PRICING = 'https://lovable.dev/pricing';

/** Replit's plans, from its pricing page. */
export const REPLIT = {
  core: { monthly: '$20', annual: '$18', usage: '$20' },
  pro: { monthly: '$100', collaborators: 15 },
} as const;

/** Lovable's free plan, from its pricing page. Paid plans are priced by the credits they include. */
export const LOVABLE = { dailyCredits: 5, freeMonthlyCap: 30 } as const;

export const VS_REPLIT_LOVABLE = {
  path: '/ogac-vs-replit-and-lovable',
  rival: 'Replit and Lovable',
  meta: {
    title: 'OGAC vs Replit and Lovable for Internal Tools',
    description:
      'Building an internal tool with Replit or Lovable, or having the busywork done for you? Who builds it, who keeps it working, where data goes, what it costs.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners thinking of building their own internal tools',
    headline: 'OGAC vs Replit and Lovable: get the chore done, or build an app for it',
    answer: `Pick OGAC if you want the busywork itself handled. Your first five automations are built for you in 14 days at no cost, the AI runs privately on Boost, and we keep everything running for ${MANAGED_PRICE} a month. Pick Replit or Lovable if you want an app with your own screens and you're happy to prompt it, test it and fix it yourself, with Replit Core at ${REPLIT.core.monthly} a month.`,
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
        label: 'Replit Core',
        price: REPLIT.core.monthly,
        note: `With ${REPLIT.core.usage} of AI use, then pay as you go, and you build the app`,
      },
      {
        label: 'Lovable',
        price: 'Free',
        note: 'To start. Paid plans are priced by the credits they include',
      },
    ],
  },
  compare: {
    heading: 'OGAC, Replit and Lovable, side by side',
    intro: 'Who builds it, who keeps it working, where your data goes and what you pay on each.',
    columns: ['', 'OGAC', 'Replit and Lovable'],
    rows: [
      {
        topic: 'Who builds it',
        ours: 'We build your first five in 14 days, at no cost. After that you describe a new one in plain words and it runs.',
        rival:
          'You prompt the AI, test what it makes and keep asking until the app works the way you need.',
      },
      {
        topic: 'What you get',
        ours: 'The chore done on your real work: invoices chased, intake filed, follow-ups drafted.',
        rival:
          'An app with screens, a database and code you own. Someone still opens it and does the chore.',
      },
      {
        topic: 'Who keeps it working',
        ours: 'We do. Hosting, updates and fixes are part of Managed.',
        rival: 'You do. When something breaks or an app it uses changes, you prompt the fix.',
      },
      {
        topic: 'Where the AI runs',
        ours: OGAC_PRIVATE.row,
        rival:
          'Their cloud, plus whichever AI service your app calls. Securing the data in it is part of your build.',
      },
      {
        topic: 'On your own server',
        ours: OGAC_PRIVATE.selfInstall,
        rival: 'You can take the code and host it yourself, and then you run the server too.',
      },
      {
        topic: 'What you pay',
        ours: OGAC_PAYS,
        rival: `Replit Core is ${REPLIT.core.monthly} a month (${REPLIT.core.annual} billed yearly) and Pro is ${REPLIT.pro.monthly}, with use past what's included billed as you go. Lovable plans are priced by credits, which pay for each change and for hosting busy apps.`,
      },
    ],
    sourceLead: 'Their figures come from',
    sources: [
      { label: "Replit's pricing page", href: REPLIT_PRICING },
      { label: "Lovable's pricing page", href: LOVABLE_PRICING },
    ],
    more: VS_MORE,
  },
  why: {
    heading: 'What the difference means for your week',
    points: [
      {
        name: 'You get the chore off your plate, with no app to run',
        body: 'An internal tool still needs someone to open it, feed it and act on it. With OGAC you name the chores on a call, like chasing invoices or client intake, and your first five run on their own within 14 days.',
      },
      OGAC_PRIVATE.point,
      {
        name: 'Nobody on your team becomes the app person',
        body: 'What you build on Replit or Lovable is yours to fix, so one person ends up spending evenings on it. On OGAC we host your automations, keep them working and build the next one when you describe it.',
      },
    ],
  },
  rivalWins: {
    heading: 'When Replit or Lovable is the better pick',
    intro: 'Some jobs need an app of your own. Go with Replit or Lovable if:',
    items: [
      'You want a tool with your own screens, like a client portal, a quote calculator or a booking page.',
      'You want to own the code and take it anywhere, or you have a developer who will look after it.',
      `You want to try ideas for very little. Lovable's free plan gives you ${LOVABLE.dailyCredits} credits a day, up to ${LOVABLE.freeMonthlyCap} a month.`,
      `You build with a few others. Replit Pro has room for up to ${REPLIT.pro.collaborators} collaborators, and Lovable lets you invite as many people as you like.`,
    ],
    outro:
      "If what you want is the busywork gone, with nothing to build or look after, book a call and we'll start on your first five.",
  },
  happens: VS_HAPPENS,
  faq: {
    heading: 'Questions owners ask before they pick one',
    items: [
      {
        q: 'Should I build my own internal tool with Replit or Lovable?',
        a: "Build one if you need your own screens, like a client portal, and someone on your team will look after it. If the goal is a chore done every week, like chasing invoices or filing client intake, it's quicker to have OGAC build and run the automation for you.",
      },
      {
        q: 'Who fixes it when something breaks?',
        a: 'On Replit or Lovable, you do: you find the problem and prompt the fix. On OGAC we keep your automations running as part of Managed.',
      },
      {
        q: "Where does my clients' data go?",
        a: 'On Replit or Lovable it sits in their cloud and in whatever AI service your app calls, and securing it is part of your build. On OGAC your workspace is walled off and the AI runs on Boost with zero data retention.',
      },
      {
        q: 'What does each one cost?',
        a: `Replit Core is ${REPLIT.core.monthly} a month and Lovable has a free plan, then both bill for use past what's included, and the building and fixing is yours. OGAC Managed is ${MANAGED_PRICE} a month for building, hosting and keeping your automations running, and the AI runs on Boost credits.`,
      },
      {
        q: 'Can you rebuild a tool I already made on Replit or Lovable?',
        a: "If it does a chore, yes. Tell us what it does on the call and it's rebuilt for you as one of your first five, at no cost. If it's a screen your clients use, keep it, and hand us the chores around it.",
      },
      {
        q: 'How do I try OGAC before paying?',
        a: "Book a call and name your busywork. Your first five automations are built on your real work in 14 days at no cost, and if they don't earn their keep you walk away and pay nothing.",
      },
    ],
  },
  close: VS_CLOSE,
} as const satisfies VsCopy;
