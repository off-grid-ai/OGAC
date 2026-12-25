// ─── "Done-for-you AI automation for a small agency" — guide copy ───
// Answers the buyer question "done-for-you AI automation for a small agency": what to hand over first,
// what done for you means day to day, what it costs and how client data stays private. The chores come
// from src/lib/first-five-copy.json (agencies). Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const AGENCY_GUIDE_PATH = '/done-for-you-ai-automation-agency';

export const AGENCY_GUIDE = {
  path: AGENCY_GUIDE_PATH,
  question: 'done-for-you AI automation for a small agency',
  meta: {
    title: 'Done-for-You AI Automation for a Small Agency',
    description:
      'OGAC builds and runs AI automations for small agencies: client reports, sign-off chasing, retainer alerts. First five built in 14 days at no cost.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For agency owners with a team under 10',
    headline: 'Done-for-you AI automation for a small agency',
    answer:
      "OGAC builds your agency's automations for you and keeps them running. You name the busywork on a short call, like monthly client reports or chasing sign-off, and your first five are built and running on your real work in 14 days at no cost. Then it's $149.50 a month, flat, for your whole team.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'At a glance',
    items: [
      'Your first five automations are built for you in 14 days, at no cost.',
      'Then $149.50 a month, flat, for your whole team.',
      'No credits and no per-run fees, however busy the month gets.',
      "Client data stays in your own walled-off workspace, and the AI keeps none of it.",
    ],
  },
  sections: [
    {
      id: 'hand-over-first',
      heading: 'What to hand over first',
      paragraphs: [
        "Start with the chores that come round every week and that you do the same way each time. In an agency, those are the jobs that sit between the creative work and the client. They eat the hours you'd rather spend on the account itself.",
        'Here is agency busywork you can hand over first:',
      ],
      bullets: [
        "Build each client's monthly ads and traffic report.",
        "Turn a client's brief into tasks for the team.",
        'Chase client sign-off on drafts until it comes in.',
        'Tell you when a retainer is about to run over its hours.',
        "Collect the week's content for approval in one place.",
        'Chase every unpaid invoice with a polite nudge at 7, 14 and 30 days.',
      ],
    },
    {
      id: 'pick-your-five',
      heading: 'How to pick your five',
      paragraphs: [
        "Pick the chore you'd be gladdest to never do again, then the one that costs the most hours. The monthly client report makes a good first pick, because it repeats for every client and follows the same steps each time.",
        "A good pick lives in your inbox, your calendar or a spreadsheet. If you can explain it to a new hire in five minutes, it can run on its own. If you can't choose, bring the whole list to the call and you'll leave with your five. There are more ideas by kind of business on the pick-your-first-five page.",
      ],
    },
    {
      id: 'what-done-for-you-means',
      heading: 'What done for you means in practice',
      paragraphs: [
        "You never open a builder. On the call you walk us through each chore the way your team does it today. We build it, connect it to the tools you already use, and set it running on your real client work.",
        "Within 14 days your first five are live. You see the reports land and the chasers go out before you pay anything. If they don't earn their keep, you walk away and pay nothing.",
        "After that, you describe a new automation in plain words and it's built and running for you. A new client with a different reporting setup, or a fresh chore your account manager keeps doing by hand, is one message away. There's no app for you to look after, and updates are handled for you.",
      ],
    },
    {
      id: 'cost',
      heading: 'What it costs a small agency',
      paragraphs: [
        "Your first five automations cost nothing. After the 14 days, Managed is $149.50 a month, flat, for your whole team. That covers building, hosting, setup, updates and private AI.",
        "There are no credits, no tasks and no per-run fees. Your bill stays the same in the month you onboard three new clients and the month you run reports for twenty. You can add as many automations as you like, so you never hold back on the ones that save you the most time.",
      ],
      table: {
        columns: ['What you get', 'With OGAC'],
        rows: [
          ['First five automations', 'Built for you in 14 days, at no cost'],
          ['Monthly price after that', '$149.50, flat, for your whole team'],
          ['More automations', 'As many as you like, same price'],
          ['A busy month', 'The bill stays the same'],
          ['On your own server', 'Free for up to 25 people, you set it up and run it'],
        ],
      },
    },
    {
      id: 'client-data',
      heading: 'How your client data stays private',
      paragraphs: [
        "Your clients trust you with their ad accounts, their numbers and their plans. OGAC gives you your own walled-off workspace, kept separate from every other customer.",
        "The AI runs on Boost, our private AI, with zero data retention. No AI company keeps what your clients send you or trains on it. If a client asks for it all on your own server, self-install is free for up to 25 people. You set it up and keep it running, and the code is public on GitHub.",
      ],
    },
    {
      id: 'when-diy-wins',
      heading: 'When doing it yourself is the better pick',
      paragraphs: ['Building it yourself can make more sense if:'],
      bullets: [
        'You enjoy building automations and want to tinker with every step yourself.',
        'You have someone technical on the team with spare hours to set it up and keep it running on your own server, for free.',
      ],
      outro:
        "If you'd rather have the building done for you and one flat bill, book a call and start on your first five.",
    },
  ],
  sources: [],
  related: [
    { label: 'Real chores to pick, by kind of business', href: '/pick-your-first-five' },
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
    { label: 'Zapier alternative that builds automations for you', href: '/zapier-alternative-done-for-you' },
    { label: 'Cheapest way to automate client intake with AI', href: '/automate-client-intake-ai' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions agency owners ask',
    items: [
      {
        q: 'What does done-for-you AI automation mean for an agency?',
        a: "It means the automations are built and run for you. You name the chores on a call, and your first five are running on your real client work within 14 days, with no builder for you or your team to learn.",
      },
      {
        q: 'How much does it cost?',
        a: "Your first five automations cost nothing. After that it's $149.50 a month, flat, for your whole team, with no credits or per-run fees, however many automations you add.",
      },
      {
        q: 'Will it work with the tools my agency already uses?',
        a: 'Yes. It works with the tools you already use, and the apps your automations need get connected for you. Ask for another one later and it gets connected.',
      },
      {
        q: 'Can it build our monthly client reports?',
        a: "Yes. Building each client's monthly ads and traffic report makes a good first pick, because it repeats for every client in the same way.",
      },
      {
        q: "Is my clients' data safe?",
        a: 'Yes. You get your own walled-off workspace, and the AI runs on Boost with zero data retention, so no AI company keeps or trains on what your clients send you. You can also run it on your own server, free for up to 25 people.',
      },
      {
        q: 'We already have some automations. Can you move them over?',
        a: "Yes. Tell us what your current tools do on the call and it's rebuilt for you. Moving them over counts toward your first five, at no cost.",
      },
      {
        q: "What if the first five don't work out?",
        a: "You walk away and pay nothing. You only stay on Managed if the first five earn their keep.",
      },
    ],
  },
  close: {
    heading: 'Get your agency busywork built for you in 14 days',
    body: 'Book a call and tell us the chores your team keeps doing by hand. Your first five are built at no cost, and you see the hours come back before you pay a thing.',
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
