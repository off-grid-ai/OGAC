// ─── "n8n alternative that runs it for you" — guide copy ───
//
// Answers one buyer question: what to use instead of n8n when you want the automations built and kept
// running for you. Every n8n figure comes from n8n's own pricing and Community edition pages, linked in
// `sources`. Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const N8N_ALT_PATH = '/n8n-alternative-managed';

export const N8N_ALT = {
  path: N8N_ALT_PATH,
  question: 'n8n alternative that runs it for you',
  meta: {
    title: 'n8n Alternative That Builds and Runs It for You',
    description:
      'Want n8n without the building and the server? OGAC builds your first five automations in 14 days at no cost, then runs them for $149.50 a month flat.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners who tried n8n, or looked at it and closed the tab',
    headline: 'The n8n alternative that builds your automations and runs them',
    answer:
      "OGAC is the n8n alternative for owners who want the automations built and run for them. You name your busywork on a short call, and your first five automations are built and running on your real work within 14 days, at no cost. After that it's $149.50 a month, flat, for your whole team.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'OGAC at a glance',
    items: [
      'Your first five automations built for you in 14 days, at no cost',
      '$149.50 a month after that, flat, for your whole team',
      'No executions to count and no server to look after',
      'Free on your own server for up to 25 people, if you want it there',
    ],
  },
  sections: [
    {
      id: 'the-difference',
      heading: 'OGAC builds the automations you would otherwise build in n8n',
      paragraphs: [
        "n8n is a tool where you build each automation yourself. You drag the steps onto a canvas, connect each app, map the fields from one step to the next and test it until it works. When an app changes, you go back in and fix it.",
        'With OGAC you describe the chore in plain words, like "chase every unpaid invoice at 7, 14 and 30 days", and it gets built for you. Your first five are built around the chores you name on the call. After that you describe a new one and it\'s built and running, with no builder to learn and no app to look after.',
        "So the question is who does the building. If it's you or a developer on your team, n8n is a fine pick. If you'd rather spend those evenings with clients, OGAC does it for you.",
      ],
    },
    {
      id: 'side-by-side',
      heading: 'n8n and OGAC, side by side',
      paragraphs: ["Here's what you get and what you pay on each one. n8n's figures come from its own pricing page."],
      table: {
        columns: ['', 'n8n', 'OGAC'],
        rows: [
          [
            'Who builds it',
            'You build every automation yourself',
            'Your first five are built for you in 14 days. After that you describe a new one and it runs.',
          ],
          [
            'Where it runs',
            "On Business or the free Community edition it runs on your own server, which you set up and keep running",
            'We host it and keep it working. Or put it on your own server, free for up to 25 people.',
          ],
          [
            'What you pay',
            'Starter €20 a month billed yearly for 2.5K executions. Pro €50 a month billed yearly for 10K executions.',
            '$149.50 a month, flat, for your whole team',
          ],
          [
            'When you use more',
            'Each plan has a set number of executions. Business is €667 a month billed yearly for 40K executions.',
            'Nothing changes. No credits, no tasks, no per-run fees.',
          ],
          ['People on the account', 'Unlimited users on every plan', 'Your whole team, at the same price'],
          [
            'Free option',
            'The Community edition is free on your own server, and you set it up, host it and keep it running',
            'Self-install is free for up to 25 people on your own server, with the code public on GitHub',
          ],
        ],
      },
    },
    {
      id: 'running-it',
      heading: 'The hidden job on n8n is keeping it running',
      paragraphs: [
        "Building the automation is the first half. The second half never ends. On your own server you look after the updates, the backups and the box it all sits on. When one app changes how it sends data, an automation can stop working quietly, and you find out when a client asks why they never got their invoice.",
        "On OGAC that job is ours. Managed covers building, hosting, setup, updates and private AI. You don't log into anything to keep it alive. Your automations keep doing the work, and you add new ones by describing them.",
      ],
    },
    {
      id: 'private-ai',
      heading: "Your clients' data stays private, all the way to the AI",
      paragraphs: [
        "If you looked at n8n to keep your data close, you get that on OGAC without running a server yourself. Your automations run in your own walled-off workspace, separate from every other customer.",
        'The AI runs on Boost, our private AI, with zero data retention. No AI company keeps what your clients tell you or trains on it. And if a client wants it all on your own server, self-install is free for up to 25 people.',
      ],
    },
    {
      id: 'moving-over',
      heading: 'Moving your n8n automations over',
      paragraphs: [
        "Tell us what your current automations do and they're rebuilt for you. Each one you move over counts toward your first five, so you can switch without losing a week of evenings.",
        'Your automations work with the tools you already use. The apps they need get connected for you, and more whenever you ask.',
      ],
    },
    {
      id: 'n8n-wins',
      heading: 'When n8n is the better pick',
      paragraphs: ['Some teams are better off on n8n. Go with n8n if:'],
      bullets: [
        'You enjoy building and want to tweak every step of every automation yourself.',
        "You have a developer on the team who's happy to build, host and fix automations as part of their week.",
        'You want the free Community edition on your own server and have the time to set it up and keep it running.',
        'Your needs are small and Starter at €20 a month billed yearly, with 2.5K executions, covers them.',
      ],
    },
  ],
  sources: [
    { label: "n8n's pricing page", href: 'https://n8n.io/pricing/' },
    { label: "n8n's Community edition page", href: 'https://docs.n8n.io/hosting/community-edition-features/' },
  ],
  related: [
    { label: 'What a month costs on each automation tool', href: '/ai-automation-flat-price' },
    { label: 'A Zapier alternative that builds automations for you', href: '/zapier-alternative-done-for-you' },
    { label: 'Real chores to hand over first, by kind of business', href: '/pick-your-first-five' },
    { label: 'OGAC vs Lindy', href: '/ogac-vs-lindy' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions owners ask before they leave n8n',
    items: [
      {
        q: 'Is there an n8n alternative that builds the automations for me?',
        a: "Yes, OGAC. You name your busywork on a short call and your first five automations are built and running on your real work within 14 days, at no cost. After that you describe new ones in plain words and they're built for you.",
      },
      {
        q: 'Is OGAC cheaper than n8n?',
        a: "n8n's Starter plan is cheaper on paper at €20 a month billed yearly, but you build and fix everything yourself and you're capped at 2.5K executions. OGAC is $149.50 a month, flat, with the building done for you and no cap on how often your automations run.",
      },
      {
        q: 'Do I need a developer to use OGAC?',
        a: "No. You describe what you want in plain words and it's built for you. There's no builder to learn, no server to run and no app to look after.",
      },
      {
        q: 'Can I keep it on my own server like n8n?',
        a: 'Yes. Self-install is free for up to 25 people on your own server, and the code is public on GitHub. You set it up and keep it running, the same as the n8n Community edition.',
      },
      {
        q: 'What happens to the automations I already built in n8n?',
        a: "Tell us what they do and they're rebuilt for you. Each one you move over counts toward your first five.",
      },
      {
        q: 'What if the first five automations are not worth it?',
        a: "You walk away and pay nothing. You only stay on Managed for $149.50 a month if they're earning their keep.",
      },
    ],
  },
  close: {
    heading: 'Hand over the building and the running',
    body: "Book a call, name the chores you'd like gone, and your first five automations will be running on your real work within 14 days, at no cost.",
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
