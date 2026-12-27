// ─── "OGAC vs Zapier Agents" — the comparison page's copy ──────────────────────────
//
// For owners already shopping Zapier Agents (Alfred Maxxed move tw305823my2ilbwx). Zapier Agents come
// with every Zapier plan and run on their own monthly allowance of activities, separate from Zap tasks (Zapier's
// help page, updated 1 Oct 2026), so the price is Zapier's plan price,
// from Zapier's pricing page, stated as facts. It leads with built for you, private all the way to the
// AI and nothing to look after. The older Zaps comparison is the guide /zapier-alternative-done-for-you;
// this page answers the agents search. Layout: src/app/_landing/vs-page.tsx. Rules: test/vs-pages.test.ts.

import { OGAC_PAYS, OGAC_PRIVATE, VS_CLOSE, VS_HAPPENS, type VsCopy } from './compare-pages';
import { MANAGED_PRICE } from './price';

const ZAPIER_PRICING = 'https://zapier.com/pricing';

/** Zapier's plans, from its pricing page. Agents run on activities, which don't use Zap tasks. */
export const ZAPIER = {
  freeTasks: 100,
  pro: { annual: '$19.99', monthly: '$29.99', tasks: 750 },
  team: { annual: '$69', monthly: '$103.50', tasks: '2,000', seats: 25 },
  apps: '10,000',
} as const;

export const VS_ZAPIER_AGENTS = {
  path: '/ogac-vs-zapier-agents',
  rival: 'Zapier Agents',
  meta: {
    title: 'OGAC vs Zapier Agents: Built for You or DIY',
    description:
      'OGAC vs Zapier Agents: who builds your AI agents, who keeps them working, where the AI runs and what each costs. Your first five are built free in 14 days.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners choosing AI agents for their busywork',
    headline: 'OGAC vs Zapier Agents: have it built for you, or build it yourself',
    answer: `Pick OGAC if you want your busywork handed off. Your first five automations are built for you in 14 days at no cost, the AI runs privately on Boost, and we keep everything running for ${MANAGED_PRICE} a month. Pick Zapier Agents if you'd rather build your own agents across ${ZAPIER.apps}+ apps, on a Zapier plan where each action uses a task, with Team at ${ZAPIER.team.monthly} a month.`,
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
        label: 'Zapier Team',
        price: ZAPIER.team.monthly,
        note: `Billed monthly, for ${ZAPIER.team.tasks} Zap tasks, agents on their own allowance, and you build them`,
      },
    ],
  },
  compare: {
    heading: 'OGAC and Zapier Agents, side by side',
    intro: 'Who builds it, where your data goes and what you pay on each one.',
    columns: ['', 'OGAC', 'Zapier Agents'],
    rows: [
      {
        topic: 'Who builds it',
        ours: 'We build your first five in 14 days, at no cost. After that you describe a new one in plain words and it runs.',
        rival: 'You write the instructions, connect the apps and test each agent yourself.',
      },
      {
        topic: 'Who keeps it working',
        ours: 'We do. Hosting, updates and fixes are part of Managed.',
        rival: 'You do. When an app or a step changes, you update the agent.',
      },
      {
        topic: 'Where the AI runs',
        ours: OGAC_PRIVATE.row,
        rival: "Zapier's cloud, where the logins for every app you connect are kept.",
      },
      {
        topic: 'On your own server',
        ours: OGAC_PRIVATE.selfInstall,
        rival: 'Zapier runs in its own cloud.',
      },
      {
        topic: 'What you pay',
        ours: OGAC_PAYS,
        rival: `Agents come with every Zapier plan. Team is ${ZAPIER.team.monthly} a month billed monthly (${ZAPIER.team.annual} billed yearly) for ${ZAPIER.team.tasks} tasks and up to ${ZAPIER.team.seats} people. Agents run on their own monthly allowance of activities, which doesn't touch your Zap tasks, and they stop when it runs out.`,
      },
      {
        topic: 'Apps it reaches',
        ours: 'The apps your automations need. We connect more when you ask.',
        rival: `Over ${ZAPIER.apps} apps`,
      },
      {
        topic: 'Trying it',
        ours: 'Five working automations on your real work, in 14 days, at no cost',
        rival: `A free plan with ${ZAPIER.freeTasks} tasks a month, and you do the building`,
      },
    ],
    sourceLead: "Zapier's figures come from",
    sources: [{ label: "Zapier's pricing page", href: ZAPIER_PRICING }, { label: "Zapier's help page on Agents usage", href: 'https://help.zapier.com/hc/en-us/articles/26559132765325' }],
    more: {
      label: 'Moving off Zaps too? Read the Zapier alternative guide',
      href: '/zapier-alternative-done-for-you',
    },
  },
  why: {
    heading: 'What the difference means for your week',
    points: [
      {
        name: 'You get the work done, with no agent to babysit',
        body: 'Zapier gives you the parts, and you write the instructions and test each agent until it behaves. With OGAC you name the chores on a call, like chasing invoices or client intake, and your first five are running on your real work within 14 days.',
      },
      OGAC_PRIVATE.point,
      {
        name: 'Nothing to look after',
        body: "When an app you use changes, someone has to fix the agent that talks to it. On Zapier that's you. On OGAC we host your automations, keep them working and build the next one when you describe it.",
      },
    ],
  },
  rivalWins: {
    heading: 'When Zapier Agents is the better pick',
    intro: 'Some teams are better off on Zapier. Go with Zapier Agents if:',
    items: [
      `You need to reach an app few others connect to. Zapier links to over ${ZAPIER.apps}.`,
      'You already run dozens of Zaps and want your agents in the same place, on the same account.',
      `Your use is light and you like to build it yourself. Professional starts at ${ZAPIER.pro.annual} a month billed yearly for ${ZAPIER.pro.tasks} tasks, and the free plan costs nothing.`,
      'You want single sign-on for your team, which Zapier includes on Team.',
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
        a: "On Zapier your agents run in Zapier's cloud, alongside the logins to your apps. On OGAC your workspace is walled off and the AI runs on Boost with zero data retention, so no model provider keeps what your clients tell you. You can also run it on your own server.",
      },
      {
        q: 'What does each one cost?',
        a: `Zapier Team is ${ZAPIER.team.monthly} a month billed monthly for ${ZAPIER.team.tasks} Zap tasks, with agents on their own allowance, and you do the building. OGAC Managed is ${MANAGED_PRICE} a month for building, hosting and keeping your automations running, and the AI runs on Boost credits.`,
      },
      {
        q: 'Do Zapier Agents use tasks?',
        a: `No. Agents run on their own monthly allowance, which Zapier calls activities, and using them doesn't touch your Zap tasks. Each plan comes with a set number of activities, and agents stop when they run out until next month. Zapier says it is moving Agents into AI by Zapier, so read its help page before you plan around it.`,
      },
      {
        q: 'Can you move my Zapier agents and Zaps over?',
        a: "Yes. Tell us what each one does on the call and it's rebuilt for you as part of your first five, at no cost.",
      },
      {
        q: 'How do I try each one before paying?',
        a: `Zapier has a free plan with ${ZAPIER.freeTasks} tasks a month that you build on yourself. OGAC builds your first five automations on your real work in 14 days at no cost, and if they don't earn their keep you walk away and pay nothing.`,
      },
    ],
  },
  close: VS_CLOSE,
} as const satisfies VsCopy;
