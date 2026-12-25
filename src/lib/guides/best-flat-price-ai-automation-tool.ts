// ─── "Best AI automation tool with a flat monthly price" — guide copy ───
// Answers which tool an owner with a team under 10 should pick if they want one bill that never moves,
// ranking OGAC, n8n, Make, Zapier and Lindy by how each one charges, and saying where each rival wins.
// Layout lives in src/app/_landing/guide-page.tsx; /ai-automation-flat-price covers flat pricing in general.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const BEST_FLAT_PRICE_PATH = '/best-flat-price-ai-automation-tool';

export const BEST_FLAT_PRICE = {
  path: BEST_FLAT_PRICE_PATH,
  question: 'best AI automation tool with a flat monthly price',
  meta: {
    title: 'Best AI Automation Tool With a Flat Monthly Price',
    description:
      'Zapier, Make, n8n and Lindy charge by tasks, credits, runs or seats. OGAC is $149.50 a month, flat, for your whole team, and builds your first five for you.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners with a team under 10',
    headline: 'The best AI automation tool with one flat monthly price',
    answer:
      "OGAC is the best pick if you want one bill that never moves. Your first five automations are built for you in 14 days at no cost, then it's $149.50 a month, flat, for your whole team. There are no tasks, credits or per-run fees, so you can hand over as much as you like.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'The short version',
    items: [
      'OGAC: $149.50 a month for your whole team, however often your automations run.',
      'Zapier and Make count every task or credit, so a busy month costs more.',
      'n8n gives you unlimited users, but each plan caps how many runs you get.',
      'Lindy charges $49.99 for each active user, plus credit top-ups.',
    ],
  },
  sections: [
    {
      id: 'ranking',
      heading: 'The tools ranked for a team under 10',
      paragraphs: [
        "If you run a small firm, the best tool is the one you'll actually use every day without watching the meter. Here's how five tools stack up for an owner who wants a steady bill.",
      ],
      bullets: [
        "1. OGAC. One price for your whole team, with no meter at all. It's the only one here that builds your automations for you.",
        "2. n8n. Unlimited users on every plan, so adding a person costs nothing. You still build every automation yourself, and each plan has a set number of runs.",
        '3. Make. The cheapest way in, from $9 a month for 5,000 credits. Every step uses credits, and unused credits expire at the end of the term.',
        '4. Zapier. Paid plans start at $29.99 a month for 750 tasks. Go over and extra tasks cost 2.5 times the base rate, or your Zaps stop until next cycle.',
        '5. Lindy. You pay $49.99 a month for each active user, so the bill grows with your team. Five people come to $249.95 a month before top-ups.',
      ],
    },
    {
      id: 'how-each-charges',
      heading: 'How each tool charges you',
      paragraphs: [
        'Every rival counts something. Zapier counts tasks, Make counts credits, n8n counts runs and Lindy counts people and credits. OGAC counts nothing, so your bill is the same in a quiet month and a busy one.',
      ],
      table: {
        columns: ['Tool', 'What you pay', 'What it counts', 'When you use more', 'Who builds it'],
        rows: [
          [
            'OGAC',
            '$149.50 a month, flat, for your whole team',
            'Nothing',
            'Nothing changes',
            'Built for you, first five in 14 days',
          ],
          [
            'Zapier',
            'Pro from $29.99 a month billed monthly ($19.99 billed yearly) for 750 tasks. Team from $103.50 a month billed monthly ($69 billed yearly) for 2,000 tasks',
            'Tasks',
            'Extra tasks cost 2.5 times the base rate on monthly plans, or your Zaps stop until next cycle',
            'You build every Zap',
          ],
          [
            'Make',
            'From $9 a month for 5,000 credits',
            'Credits',
            'Extra credits cost $1.80 per 1,000, and credits expire at the end of the term',
            'You build every scenario',
          ],
          [
            'n8n',
            'Starter €20 a month billed yearly for 2.5K executions. Pro €50 a month billed yearly for 10K executions',
            'Executions, with unlimited users',
            'Move up a plan. Business is €667 a month billed yearly for 40K executions',
            'You build every automation',
          ],
          [
            'Lindy',
            '$49.99 a month for each active user, with 5,000 credits each',
            'People and credits',
            'Top up at $10 per 1,000 credits',
            'You build each agent',
          ],
        ],
      },
    },
    {
      id: 'why-flat-wins',
      heading: 'Why a flat price pays off for a small team',
      paragraphs: [
        "A flat price lets you automate every chore worth automating. When each run costs credits, you start rationing the very thing you bought to save time. With one price, you hand over the invoice chasing, the inbox sorting and the Friday numbers, and add a new automation whenever a chore annoys you.",
        "It also covers more than the runs. Your $149.50 includes building, hosting, setup, updates and private AI. On the builder tools, the building is your evenings, and keeping things working is your job when an app changes.",
        "So the cheapest plan on the page isn't always the cheapest month. A $9 plan you never find time to build on saves you nothing, while five automations running on your real work save you hours every week.",
      ],
    },
    {
      id: 'when-rivals-win',
      heading: 'When a rival is the better pick',
      paragraphs: ['Each of these tools is the right call for some owners. Go with:'],
      bullets: [
        "Zapier if you like building and your use is light. The free plan gives you 100 tasks a month, and Pro is $19.99 a month billed yearly.",
        'Make if you want the lowest starting price and enjoy setting up each step yourself. Its free plan gives you 1,000 credits a month.',
        "n8n if you or someone on your team is technical and wants to run it on your own server. The Community edition is free, but you set it up, host it and keep it running.",
        'Lindy if you work alone and want to build your own agents tonight, with $50 of free credits that last 7 days.',
      ],
    },
    {
      id: 'pick-by-team',
      heading: 'How to pick by the size of your team',
      paragraphs: [
        "With one or two people and a few light chores, a builder tool's low plan can cost less than $149.50, as long as you're happy to build and fix things yourself.",
        "Once you're past three people, or you want more than a handful of automations, a flat price wins. Seat pricing like Lindy's climbs with every hire, and task or credit pricing climbs with every busy week. On OGAC the bill stays at $149.50 whoever joins and however much runs.",
        "To see what you'd hand over first, look at the chores on our first five page. They come from consultancies, agencies, law firms, financial planners and brokers.",
      ],
    },
  ],
  sources: [
    { label: "Zapier's pricing page", href: 'https://zapier.com/pricing' },
    { label: "Make's pricing page", href: 'https://www.make.com/en/pricing' },
    { label: "n8n's pricing page", href: 'https://n8n.io/pricing/' },
    { label: "n8n's Community edition page", href: 'https://docs.n8n.io/hosting/community-edition-features/' },
    { label: "Lindy's pricing page", href: 'https://www.lindy.ai/pricing' },
  ],
  related: [
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
    { label: 'Real chores to hand over first', href: '/pick-your-first-five' },
    { label: 'OGAC compared with Lindy', href: '/ogac-vs-lindy' },
    { label: 'A Zapier alternative that builds it for you', href: '/zapier-alternative-done-for-you' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions owners ask about flat-price automation',
    items: [
      {
        q: 'Which AI automation tool has a truly flat monthly price?',
        a: "OGAC does. You pay $149.50 a month for your whole team, with no tasks, credits or per-run fees. Zapier, Make, n8n and Lindy all count tasks, credits, runs or people.",
      },
      {
        q: 'Is n8n a flat price?',
        a: "Close, but each plan caps your runs. Starter is €20 a month billed yearly for 2.5K executions and Pro is €50 for 10K. Users are unlimited, and you build every automation yourself.",
      },
      {
        q: 'Why pay $149.50 when Make starts at $9?',
        a: "Because the $149.50 includes the building, hosting, private AI and upkeep, and it never moves. On Make you build every scenario yourself, and extra credits cost $1.80 per 1,000.",
      },
      {
        q: 'What happens on Zapier when I run out of tasks?',
        a: "Your Zaps stop until next cycle, unless pay-per-task is on. Then extra tasks cost 2.5 times the base rate on monthly plans, or 1.25 times on yearly.",
      },
      {
        q: 'Can I move my Zaps or agents over to OGAC?',
        a: "Yes. Tell us what your current tools do on the call and it's rebuilt for you, and those count toward your first five.",
      },
      {
        q: 'Is there a free option?',
        a: "Yes. Self-install is free for up to 25 people on your own server, and the code is public on GitHub. You set it up and keep it running. On Managed, your first five are built in 14 days at no cost.",
      },
    ],
  },
  close: {
    heading: 'Get five automations running in 14 days, then one flat price',
    body: "Book a call and tell us the busywork you want gone. Your first five are built at no cost, and if they don't earn their keep, you walk away and pay nothing.",
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
