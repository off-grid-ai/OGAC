// ─── "AI automation for financial planners and brokers" — guide copy ───
//
// Answers the buyer question "AI automation for financial planners and brokers": the chores to hand over
// first (from src/lib/first-five-copy.json), how they get built and how client financial data stays
// private. No regulatory claims, no financial advice. Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const PLANNERS_GUIDE_PATH = '/ai-automation-financial-planners-brokers';

export const PLANNERS_GUIDE = {
  path: PLANNERS_GUIDE_PATH,
  question: 'AI automation for financial planners and brokers',
  meta: {
    title: 'AI Automation for Financial Planners and Brokers',
    description:
      'The admin financial planners and brokers can hand to AI, how OGAC builds your first five in 14 days, and how client financial data stays private.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For financial planners and brokers with a team under 10',
    headline: 'AI automation for financial planners and brokers',
    answer:
      'OGAC builds AI automations that take the admin off your desk, like review packs, renewal reminders and chasing clients for papers. Your first five are built in 14 days at no cost, then $149.50 a month, flat, for your whole team, with the AI running privately on Boost.',
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'At a glance',
    items: [
      'Your first five automations, built for you in 14 days at no cost',
      '$149.50 a month, flat, for your whole team',
      'Private AI on Boost, with zero data retention',
      'Free self-install on your own server for up to 25 people',
    ],
  },
  sections: [
    {
      id: 'planners',
      heading: 'What to hand over first as a financial planner',
      paragraphs: [
        "Each of these comes round again and again, and takes time you'd rather spend with clients. Pick any five, or bring your own.",
      ],
      bullets: [
        "Prepare each client's review pack before the meeting.",
        'Write up meeting notes into a summary for the client file.',
        'Chase clients for the forms and statements you need.',
        'Book every annual review before it falls due.',
        "Send a note on each client's birthday and policy anniversary.",
      ],
    },
    {
      id: 'brokers',
      heading: 'What to hand over first as a broker',
      paragraphs: [
        "If you're a mortgage or insurance broker juggling many deals at once, these are the chores that pile up fastest.",
      ],
      bullets: [
        'Remind clients of renewals 60 days out, with their current terms.',
        "Collect the papers for each application and tell you what's missing.",
        'Send clients an update at every step of their deal.',
        'Chase lenders and insurers for quotes that are running late.',
        'Log every call and email against the right client.',
      ],
    },
    {
      id: 'how-it-works',
      heading: 'How your automations get built',
      paragraphs: [
        "You name your busywork on a short call and walk us through how you do each chore today. Your first five are built for you and running on your real work within 14 days, at no cost. If they don't earn their keep, you walk away and pay nothing.",
        "After that you stay on Managed for $149.50 a month, flat, for your whole team. You add as many automations as you like by describing each one in plain words, so there's no builder to learn and no app to look after. They work with the tools you already use, and the apps they need get connected for you.",
        "If another tool already does part of this for you, tell us what it does and it's rebuilt for you, counting toward your first five.",
      ],
    },
    {
      id: 'privacy',
      heading: "Your clients' financial data stays private, all the way to the AI",
      paragraphs: [
        'Your clients trust you with their income, their savings, their debts and their policies, so where that goes matters. Your automations run on Boost, our private AI, with zero data retention. No AI company keeps what your clients tell you or trains on it.',
        "Your workspace is walled off from every other customer, so your client files never sit next to anyone else's.",
        "If you'd rather keep everything on your own server, self-install is free for up to 25 people. You set it up and keep it running, and the code is public on GitHub, so you or your IT person can read every line.",
      ],
    },
    {
      id: 'advice-stays-yours',
      heading: 'Your automations do the admin, and the advice stays yours',
      paragraphs: [
        "Your automations handle the work around your advice, like reminders, chasing, notes and client updates. They don't give financial advice and they don't pick products for clients. You stay the adviser, and you keep your records and follow your regulator's rules the way you do today.",
      ],
    },
    {
      id: 'build-it-yourself',
      heading: 'When building it yourself is the better pick',
      paragraphs: [
        "If you enjoy building and only need one or two simple automations, a free plan costs less than $149.50 a month. Zapier's free plan covers 100 tasks a month, Make's covers 1,000 credits, and Make's paid plan starts at $9 a month. You build every Zap or scenario yourself and fix it when something changes.",
        "If you'd rather spend those evenings with clients, have your first five built for you and keep one flat bill.",
      ],
    },
  ],
  sources: [
    { label: "Zapier's pricing page", href: 'https://zapier.com/pricing' },
    { label: "Make's pricing page", href: 'https://www.make.com/en/pricing' },
  ],
  related: [
    { label: 'Real chores by kind of business', href: '/pick-your-first-five' },
    { label: 'Private AI automation for a law firm', href: '/private-ai-automation-law-firm' },
    { label: 'Cheapest way to automate client intake with AI', href: '/automate-client-intake-ai' },
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions planners and brokers ask',
    items: [
      {
        q: 'What can AI automate for a financial planner?',
        a: 'The admin around your advice. Review packs, meeting notes for the client file, chasing forms and statements, booking annual reviews and birthday notes are all good first picks.',
      },
      {
        q: 'What can AI automate for a mortgage or insurance broker?',
        a: 'Renewal reminders, collecting application papers, client updates at each step, chasing lenders and insurers for late quotes, and logging calls and emails against the right client.',
      },
      {
        q: "Is my clients' financial data safe with AI?",
        a: 'On OGAC it stays private all the way to the AI. The AI runs on Boost with zero data retention, so no AI company keeps it or trains on it, and your workspace is walled off from every other customer. You can also run it free on your own server for up to 25 people.',
      },
      {
        q: 'Will the AI give advice to my clients?',
        a: 'No. Your automations do admin like reminders, chasing and notes. The advice is yours.',
      },
      {
        q: 'Does OGAC take care of my compliance?',
        a: "No. It takes admin off your desk, and you keep your records and follow your regulator's rules the way you do today.",
      },
      {
        q: 'How much does it cost?',
        a: 'Your first five automations are built in 14 days at no cost. Then it costs $149.50 a month, flat, for your whole team, with no credits or per-run fees.',
      },
      {
        q: 'Do I need to change the software I use?',
        a: 'No. Your automations work with the tools you already use, and the apps they need get connected for you.',
      },
    ],
  },
  close: {
    heading: 'Get your first five built in 14 days',
    body: 'Book a call and tell us the chores that eat your week, from review packs to renewal reminders. Your first five are built at no cost and running on your real work within 14 days.',
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
