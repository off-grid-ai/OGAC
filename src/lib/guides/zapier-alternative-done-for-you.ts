// ─── "Zapier alternative for small business that builds automations for you" — guide copy ───
// Answers the owner who tried Zapier, or never started, and wants the automations built and run for
// them. Compares building every Zap yourself with OGAC's done-for-you first five and flat price, and
// says plainly when Zapier is the better pick. Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const ZAPIER_ALT_PATH = '/zapier-alternative-done-for-you';

export const ZAPIER_ALT = {
  path: ZAPIER_ALT_PATH,
  question: 'Zapier alternative for small business that builds automations for you',
  meta: {
    title: 'Zapier Alternative That Builds Automations for You',
    description:
      "OGAC builds your first five automations for you in 14 days at no cost, then runs them for $149.50 a month, flat. No Zaps to build, no tasks to count.",
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners with a team under 10',
    headline: 'The Zapier alternative that builds your automations for you',
    answer:
      "OGAC is a Zapier alternative where the automations are built for you. You name your busywork on a short call, and your first five are running on your real work within 14 days, at no cost. Then it's $149.50 a month, flat, for your whole team, with no tasks to count.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'The short version',
    items: [
      'On Zapier you build every Zap yourself. On OGAC it is built for you.',
      'Zapier counts tasks. OGAC is $149.50 a month however often your automations run.',
      "Your Zaps can be rebuilt for you, and they count toward your first five.",
      'The AI runs on Boost, our private AI, with zero data retention.',
    ],
  },
  sections: [
    {
      id: 'what-changes',
      heading: 'What changes when someone else builds it',
      paragraphs: [
        "You get the hours back without learning a builder. On Zapier, every Zap is yours to plan, set up and fix when an app changes. Hand that over and your evenings go back to clients, or home.",
        "With OGAC you describe the chore in plain words. Chase every unpaid invoice at 7, 14 and 30 days. Draft the follow-up email after every call, from your notes. Turn a discovery call into a first-draft proposal. Your first five are built around chores like these and running on your real work within 14 days.",
        "After the first five, you describe a new one in plain words and it's built and running, with no builder to learn and no app to look after.",
      ],
    },
    {
      id: 'side-by-side',
      heading: 'Zapier and OGAC side by side',
      paragraphs: [
        'The big difference is who does the building. The second is how the bill moves when you use more.',
      ],
      table: {
        columns: ['', 'Zapier', 'OGAC'],
        rows: [
          ['Who builds it', 'You build every Zap yourself', 'Built for you, first five in 14 days'],
          [
            'What you pay',
            'Pro from $29.99 a month billed monthly ($19.99 billed yearly) for 750 tasks. Team from $103.50 a month billed monthly ($69 billed yearly) for 2,000 tasks',
            '$149.50 a month, flat, for your whole team',
          ],
          [
            'When you use more',
            'Extra tasks cost 2.5 times the base rate on monthly plans (1.25 times on yearly) if pay-per-task is on. Otherwise your Zaps stop until next cycle',
            'Nothing changes. Add as many automations as you like',
          ],
          ['Free option', 'Free plan with 100 tasks a month', 'Self-install free for up to 25 people on your own server'],
          ['AI agents', 'Basic access to Zapier Agents on all plans, premium add-ons sold separately', 'Included, on Boost with zero data retention'],
          ['Upkeep', 'Yours, whenever an app changes', 'Hosting, setup and updates included'],
        ],
      },
    },
    {
      id: 'flat-bill',
      heading: 'A bill that stays the same in a busy month',
      paragraphs: [
        "You can automate everything worth automating, because nothing is counted. On Zapier each action a Zap takes is a task, so a good month for your firm is a bigger month on your plan. Run out and your Zaps stop until next cycle, unless you pay 2.5 times the base rate for extra tasks on a monthly plan.",
        "OGAC has no tasks, no credits and no per-run fees. Your bill is $149.50 whether your automations run ten times or ten thousand, and it doesn't change when you hire.",
      ],
    },
    {
      id: 'moving-over',
      heading: 'Moving your Zaps over',
      paragraphs: [
        "You don't have to rebuild anything yourself. On the call, tell us what each of your Zaps does. They're rebuilt for you, and they count toward your first five, at no cost.",
        "Your automations work with the tools you already use. The apps they need get connected for you, and more whenever you ask.",
      ],
    },
    {
      id: 'private',
      heading: "Your clients' data stays private",
      paragraphs: [
        "If you hold client data you can't leak, as law firms, financial planners and brokers do, privacy goes all the way to the AI. Your automations run in your own walled-off workspace, separate from every other customer. The AI runs on Boost with zero data retention, so no AI company keeps what your clients tell you or trains on it.",
        'If a client asks for it on your own server, self-install is free for up to 25 people, and the code is public on GitHub.',
      ],
    },
    {
      id: 'when-zapier-wins',
      heading: 'When Zapier is the better pick',
      paragraphs: ['Some owners are better off staying on Zapier. Stick with it if:'],
      bullets: [
        "You enjoy building and like tweaking your own Zaps on a Sunday afternoon.",
        'Your use is light. The free plan gives you 100 tasks a month, and Pro starts at $19.99 a month billed yearly.',
        "You have one or two simple Zaps that already work and never break.",
        "You have someone on the team whose job is keeping the automations running.",
      ],
    },
  ],
  sources: [{ label: "Zapier's pricing page", href: 'https://zapier.com/pricing' }],
  related: [
    { label: 'The best tool with a flat monthly price', href: '/best-flat-price-ai-automation-tool' },
    { label: 'Real chores to hand over first', href: '/pick-your-first-five' },
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
    { label: 'An n8n alternative that runs it for you', href: '/n8n-alternative-managed' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions owners ask before leaving Zapier',
    items: [
      {
        q: 'Is there a Zapier alternative that builds the automations for me?',
        a: "Yes, OGAC. You name the chores on a short call and your first five automations are built and running on your real work within 14 days, at no cost. After that you describe new ones in plain words and they're built for you.",
      },
      {
        q: 'Is OGAC cheaper than Zapier?',
        a: "It depends on how much you run. Zapier Team starts at $103.50 a month billed monthly for 2,000 tasks, and extra tasks cost more. OGAC is $149.50 a month, flat, with the building done for you and no task limit.",
      },
      {
        q: 'Can you move my existing Zaps over?',
        a: "Yes. Tell us what each Zap does on the call and it's rebuilt for you. Those count toward your first five, so moving over costs nothing.",
      },
      {
        q: 'Do I need to know how to build automations?',
        a: "No. You describe the chore in plain words, the way you'd explain it to a new hire, and it's built for you. There's no builder to learn and no app to look after.",
      },
      {
        q: 'Will it work with the apps I already use?',
        a: 'Yes. The apps your automations need get connected for you, and more whenever you ask.',
      },
      {
        q: "What if the first five don't work out?",
        a: "You walk away and pay nothing. The first five are built at no cost, so you see them running on your real work before you decide.",
      },
    ],
  },
  close: {
    heading: 'Get your first five automations built in 14 days',
    body: "Book a call and tell us the busywork you want gone, or the Zaps you're tired of fixing. Your first five are built at no cost, then it's one flat price for your whole team.",
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
