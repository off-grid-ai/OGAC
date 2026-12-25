// ─── "AI agent to automate admin for a consultancy" — guide copy ───
//
// Answers one buyer question: how a small consultancy hands its admin (proposals, client updates,
// timesheets, monthly reports and invoices, contracts) to an AI agent that's built and run for them.
// The chores come from src/lib/first-five-copy.json. Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const CONSULTANCY_GUIDE_PATH = '/ai-agent-consultancy-admin';

export const CONSULTANCY_GUIDE = {
  path: CONSULTANCY_GUIDE_PATH,
  question: 'AI agent to automate admin for a consultancy',
  meta: {
    title: 'AI Agent to Automate Admin for a Consultancy',
    description:
      'Hand your consultancy admin to AI: proposals, client updates, timesheets and invoices. OGAC builds your first five automations in 14 days at no cost.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For consultancy owners with a team under 10',
    headline: 'An AI agent that does your consultancy admin for you',
    answer:
      "OGAC gives your consultancy AI agents that write first-draft proposals, send client updates, fill in timesheets and build monthly invoices for you. You name the admin on a short call, and your first five automations are running on your real work within 14 days, at no cost. Then it's $149.50 a month, flat, for your whole team.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'What you get',
    items: [
      'Your first five automations built around your own admin, in 14 days, at no cost',
      '$149.50 a month after that, flat, for your whole team',
      "Private AI with zero data retention, so your clients' details stay yours",
      'Nothing to build, host or keep running',
    ],
  },
  sections: [
    {
      id: 'what-it-does',
      heading: 'The consultancy admin you can hand over first',
      paragraphs: [
        'You sell expertise by the day or the project, so every hour on admin is an hour you can\'t bill. These are the chores you can hand over first, because they come round every week and you do them the same way each time:',
      ],
      bullets: [
        'Turn a discovery call into a first-draft proposal, ready for you to polish and send.',
        'Send each client a weekly update on where their project stands.',
        'Fill in timesheets from your calendar, so nobody does it on Friday night.',
        "Pull each client's hours into a monthly report and invoice.",
        'File every signed contract in the right client folder.',
      ],
    },
    {
      id: 'every-business',
      heading: 'Plus the admin every firm has',
      paragraphs: [
        "Your first five don't have to be consultancy chores. You can start with the busywork that eats the edges of every day:",
      ],
      bullets: [
        'Sort your inbox each morning and flag the emails that need you today.',
        'Chase every unpaid invoice with a polite nudge at 7, 14 and 30 days.',
        'Draft the follow-up email after every call, from your notes.',
        'Turn meeting notes into a to-do list for each person.',
        'Remind clients the day before every meeting.',
      ],
    },
    {
      id: 'how-it-works',
      heading: 'You describe the chore, and it gets built for you',
      paragraphs: [
        "On a short call you walk us through each chore the way you do it today. Show us where your notes live and what a good proposal looks like. Your first five automations are built from that and running on your real work within 14 days.",
        "After the first five, you add more by describing them in plain words. Say \"send every client a project update on Friday afternoon\" and it's built and running, with no builder to learn and no app to look after. Your automations work with the tools you already use, and the apps they need get connected for you, with more whenever you ask.",
      ],
    },
    {
      id: 'private',
      heading: "Your clients' work stays private, all the way to the AI",
      paragraphs: [
        "Clients trust you with their numbers, their plans and their problems. Your automations run in your own walled-off workspace, separate from every other customer.",
        'The AI runs on Boost, our private AI, with zero data retention. No AI company keeps what your clients tell you or trains on it. If a client wants everything on your own server, self-install is free for up to 25 people, with the code public on GitHub.',
      ],
    },
    {
      id: 'what-it-costs',
      heading: 'One flat price, however much admin you hand over',
      paragraphs: [
        "Managed is $149.50 a month for your whole team. There are no credits, no tasks and no per-run fees, so the bill stays the same in your busiest month. Add as many automations as you like.",
        'That price covers building, hosting, setup, updates and private AI. Your first five come first, at no cost, and if they don\'t earn their keep, you walk away and pay nothing.',
      ],
      table: {
        columns: ['', 'Doing it yourself', 'OGAC'],
        rows: [
          ['Who does the admin', 'You or your team, after the client work', 'Your automations, on their own'],
          ['Who builds it', 'You, if you learn an automation tool', 'Your first five are built for you in 14 days'],
          ['Who keeps it running', 'You', 'We host it and keep it working'],
          ['What you pay', 'Your own time', '$149.50 a month, flat, for your whole team'],
        ],
      },
    },
    {
      id: 'diy-wins',
      heading: 'When doing it yourself is the better pick',
      paragraphs: ['Some consultancies are better off keeping the admin in-house for now. Hold off if:'],
      bullets: [
        "You're a one-person practice with a couple of clients and the admin takes you minutes a week.",
        'Every proposal and report is so different that no two are put together the same way.',
        'You enjoy building and would rather learn an automation tool and wire it all up yourself.',
        'You already have someone whose job is admin, and they have the hours for it.',
      ],
    },
  ],
  sources: [],
  related: [
    { label: 'Real chores to hand over first, by kind of business', href: '/pick-your-first-five' },
    { label: 'Done-for-you AI automation for a small agency', href: '/done-for-you-ai-automation-agency' },
    { label: 'The cheapest way to automate client intake with AI', href: '/automate-client-intake-ai' },
    { label: 'What a month costs on each automation tool', href: '/ai-automation-flat-price' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions consultancy owners ask',
    items: [
      {
        q: 'Can an AI agent write my consultancy proposals?',
        a: "Yes, as a first draft. It turns your discovery call notes into a first-draft proposal, and you polish it and send it. You stay the one who signs off.",
      },
      {
        q: 'Can it fill in timesheets and build client invoices?',
        a: "Yes. It fills in timesheets from your calendar and pulls each client's hours into a monthly report and invoice, so nobody on your team spends Friday night on it.",
      },
      {
        q: 'Do I need to learn an automation tool?',
        a: "No. Your first five automations are built for you around the chores you name on the call. After that you describe new ones in plain words and they're built and running.",
      },
      {
        q: 'Will it work with the tools my consultancy already uses?',
        a: 'Yes. Your automations work with the tools you already use, and the apps they need get connected for you, with more whenever you ask.',
      },
      {
        q: 'Is my client data safe with an AI agent?',
        a: 'Your automations run in your own walled-off workspace, and the AI runs on Boost with zero data retention. No AI company keeps what your clients tell you or trains on it.',
      },
      {
        q: 'How much does it cost for a small consultancy?',
        a: "Your first five automations are built in 14 days at no cost. Then Managed is $149.50 a month, flat, for your whole team, however often your automations run.",
      },
    ],
  },
  close: {
    heading: 'Get back to the work clients pay you for',
    body: 'Book a call, bring the admin you never want to do again, and your first five automations will be running on your real work within 14 days, at no cost.',
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
