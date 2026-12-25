// ─── "Private AI automation for a law firm" — guide copy ───
// Answers the buyer question "private AI automation for a law firm": what private means here (Boost,
// zero data retention, a walled-off workspace, free self-install on your own server), which chores to
// hand over first (src/lib/first-five-copy.json, law firms) and what it costs.
// Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const LAW_FIRM_GUIDE_PATH = '/private-ai-automation-law-firm';

export const LAW_FIRM_GUIDE = {
  path: LAW_FIRM_GUIDE_PATH,
  question: 'private AI automation for a law firm',
  meta: {
    title: 'Private AI Automation for a Law Firm',
    description:
      'OGAC builds private AI automations for small law firms: intake, engagement letters, document chasing. The AI keeps nothing. First five free in 14 days.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For small law firms where the partners still do the admin',
    headline: 'Private AI automation for a small law firm',
    answer:
      "OGAC builds private AI automations for your firm and runs them in your own walled-off workspace. The AI runs on Boost with zero data retention, so no AI company keeps what your clients tell you. Your first five are built in 14 days at no cost, then it's $149.50 a month, flat.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'At a glance',
    items: [
      'The AI runs on Boost, with zero data retention.',
      'Your own walled-off workspace, separate from every other customer.',
      'Free on your own server for up to 25 people.',
      'First five built in 14 days at no cost, then $149.50 a month, flat.',
    ],
  },
  sections: [
    {
      id: 'what-private-means',
      heading: 'What private means here',
      paragraphs: [
        "Private means your client matters stay with your firm, all the way to the AI. Here is exactly what that covers, in plain words, so you can judge it against your own duties.",
      ],
      bullets: [
        'The AI runs on Boost, our private AI, with zero data retention. No AI company keeps what your clients tell you, and none of it is used to train a model.',
        "You get your own walled-off workspace. Your files and your automations sit apart from every other customer's.",
        'If you want it all on your own server, self-install is free for up to 25 people. You set it up and keep it running, and the code is public on GitHub, so anyone you trust can read it.',
        "Managed covers building, hosting, setup, updates and private AI, so nobody at your firm has to run anything.",
      ],
    },
    {
      id: 'what-it-is-not',
      heading: 'What OGAC does not do',
      paragraphs: [
        "OGAC handles admin. It doesn't give legal advice, and it doesn't replace your judgement on a matter. Your automations draft, sort, chase and remind, and a person at your firm still decides what goes to the client.",
        "Your firm knows its own rules on client confidentiality better than anyone. Bring your questions to the call, like where data sits or who can see it, and you'll get straight answers before anything is built.",
      ],
    },
    {
      id: 'hand-over-first',
      heading: 'What to hand over first',
      paragraphs: [
        'Start with the admin that comes round every week and that you do the same way each time. In a small practice, that work often lands on the partners. These are chores you can hand over first:',
      ],
      bullets: [
        'Turn a new enquiry into a client file and a conflict search request.',
        'Draft the engagement letter from the intake details.',
        'Chase clients for missing documents before a deadline.',
        'Remind you of every court and filing date a week ahead.',
        'Sum up a long email thread into a one-page note for the file.',
        'Chase every unpaid invoice with a polite nudge at 7, 14 and 30 days.',
      ],
    },
    {
      id: 'how-it-works',
      heading: 'How it gets built for you',
      paragraphs: [
        "You never learn a builder. On a short call you walk us through each chore the way your firm does it today. Your first five are built, connected to the tools you already use, and running on your real work within 14 days, at no cost.",
        "If they don't earn their keep, you walk away and pay nothing. If they do, you describe each new chore in plain words and it's built and running for you, with no app to look after.",
      ],
    },
    {
      id: 'cost',
      heading: 'What it costs a small firm',
      paragraphs: [
        "Your first five automations cost nothing. After the 14 days, Managed is $149.50 a month, flat, for your whole team. There are no credits, tasks or per-run fees, so the bill stays the same in a quiet month and in the week before a big filing.",
      ],
      table: {
        columns: ['Option', 'What you pay', 'Who runs it'],
        rows: [
          ['OGAC Managed', '$149.50 a month, flat, whole team', 'We build, host and update it for you'],
          ['OGAC on your own server', 'Free for up to 25 people', 'You set it up and keep it running'],
          ['The 14-day start', 'Nothing for your first five', 'Built for you on your real work'],
        ],
      },
    },
    {
      id: 'when-own-server',
      heading: 'When your own server is the better pick',
      paragraphs: ['Running OGAC on your own server makes sense if:'],
      bullets: [
        'Your firm has someone technical with the hours to set it up and keep it running.',
        "A client insists their matters never leave a machine you control. Self-install is free for up to 25 people.",
      ],
      outro:
        "If you'd rather have it built, hosted and kept working for you, book a call and start on your first five.",
    },
  ],
  sources: [],
  related: [
    { label: 'Real chores to pick, by kind of business', href: '/pick-your-first-five' },
    { label: 'Cheapest way to automate client intake with AI', href: '/automate-client-intake-ai' },
    { label: 'AI automation for financial planners and brokers', href: '/ai-automation-financial-planners-brokers' },
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions law firm owners ask',
    items: [
      {
        q: 'Does the AI company keep or train on my client data?',
        a: 'No. The AI runs on Boost, our private AI, with zero data retention, so no AI company keeps what your clients tell you or trains on it.',
      },
      {
        q: "Is my firm's data kept apart from other customers?",
        a: "Yes. You get your own walled-off workspace, separate from every other customer. If you want more control, you can run it on your own server for free, up to 25 people.",
      },
      {
        q: 'Does OGAC give legal advice?',
        a: "No. It handles admin like intake, letters, reminders and chasing. A person at your firm still makes every legal call and decides what goes to the client.",
      },
      {
        q: 'Does it meet my professional rules on confidentiality?',
        a: "Only your firm can judge that against your own rules. Bring your questions to the call and you'll get plain answers on where your data sits and who can see it.",
      },
      {
        q: 'Will it work with the software my firm already uses?',
        a: 'Yes. It works with the tools you already use, and the apps your automations need get connected for you. More can be added whenever you ask.',
      },
      {
        q: 'What does it cost?',
        a: "Your first five automations cost nothing. After that it's $149.50 a month, flat, for your whole team, with no credits or per-run fees.",
      },
    ],
  },
  close: {
    heading: "Get your firm's admin built for you, privately, in 14 days",
    body: 'Book a call, bring your questions about privacy, and tell us the admin you want gone. Your first five are built at no cost, and you see the hours come back before you pay a thing.',
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
