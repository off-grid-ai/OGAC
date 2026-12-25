// ─── "Cheapest way to automate client intake with AI" — guide copy ───
//
// Answers the buyer question "cheapest way to automate client intake with AI": the real options (ChatGPT
// by hand, building it yourself on Zapier or Make, having it built on OGAC), what each costs and what an
// intake automation does step by step. Layout lives in src/app/_landing/guide-page.tsx.

import { type GuideCopy, GUIDE_HAPPENS } from '../guide-copy';

export const INTAKE_GUIDE_PATH = '/automate-client-intake-ai';

export const INTAKE_GUIDE = {
  path: INTAKE_GUIDE_PATH,
  question: 'cheapest way to automate client intake with AI',
  meta: {
    title: 'Cheapest Way to Automate Client Intake With AI',
    description:
      'What client intake costs to automate by hand with ChatGPT, on Zapier or Make, or built for you on OGAC, and what each step of intake does.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners who take on new clients every week',
    headline: 'The cheapest way to automate client intake with AI',
    answer:
      "In dollars, it's a free Zapier or Make plan you build yourself. In your time, it's OGAC, where your intake automation is built for you and runs on its own. Your first five automations are built in 14 days at no cost, then your whole team pays $149.50 a month, flat.",
    offer: 'Your first five automations, built in 14 days, at no cost.',
  },
  glance: {
    heading: 'Client intake, at a glance',
    items: [
      'Free plans cost nothing in dollars, but you build and fix every step yourself.',
      'Make starts at $9 a month, and Zapier Pro at $29.99 a month billed monthly.',
      'OGAC builds your first five in 14 days at no cost, then $149.50 a month, flat.',
      'On OGAC the AI runs on Boost, with zero data retention.',
    ],
  },
  sections: [
    {
      id: 'what-intake-does',
      heading: 'What an intake automation does, step by step',
      paragraphs: [
        "A new client gets in touch, and by the time you look, their file is ready and they've already heard back from you. Each enquiry goes through the same steps, every time, without you copying anything.",
      ],
      bullets: [
        'A new enquiry comes in, from the form on your website or an email to your inbox.',
        'The AI reads it and pulls out the name, contact details, what they need and any deadline.',
        'A client file is made in the tools you already use, with all of that filled in.',
        'The client gets a reply straight away, with a thank you, the next step and the papers you need from them.',
        "You get flagged when something needs you, like a big job, an urgent date or a client you've worked with before.",
        'If the client goes quiet, a polite nudge goes out a few days later.',
      ],
    },
    {
      id: 'what-each-costs',
      heading: 'What each way of doing it costs',
      paragraphs: [
        'You can do intake by hand with ChatGPT, build it yourself on Zapier or Make, or have it built and run for you on OGAC. The dollars and the hours land in different places on each one.',
      ],
      table: {
        columns: ['', 'What you pay', 'Who builds it', 'When you get busy'],
        rows: [
          [
            'ChatGPT by hand',
            'Whatever your ChatGPT plan costs',
            'Nobody. You paste each enquiry in and copy the answer out.',
            'You do more pasting.',
          ],
          [
            'Zapier',
            'Free for 100 tasks a month. Pro from $29.99 a month billed monthly ($19.99 billed yearly) for 750 tasks.',
            'You build every Zap yourself.',
            'If pay-per-task is on, extra tasks cost 2.5 times the base rate on monthly plans. Otherwise your Zaps stop until next cycle.',
          ],
          [
            'Make',
            'Free for 1,000 credits a month. Paid from $9 a month for 5,000 credits.',
            'You build every scenario yourself.',
            'Extra credits cost $1.80 per 1,000, and credits expire at the end of the term.',
          ],
          [
            'OGAC',
            'Your first five built in 14 days at no cost, then $149.50 a month, flat, for your whole team.',
            'Built for you. After the first five, you describe a new one in plain words.',
            'Nothing changes. No credits, no tasks, no per-run fees.',
          ],
        ],
      },
    },
    {
      id: 'when-free-wins',
      heading: 'When a free or $9 plan is the better pick',
      paragraphs: [
        "If you like building and your intake is simple, a free plan or Make's $9 plan costs less than $149.50 a month, and that's a real saving. Go that way if:",
      ],
      bullets: [
        'You get a handful of enquiries a month, so 100 Zapier tasks or 1,000 Make credits cover it.',
        'You enjoy setting up each step yourself, and fixing it when a form or an app changes.',
        'Your intake is one form and one reply, with no AI reading the message.',
      ],
    },
    {
      id: 'your-time',
      heading: 'Why your time is the bigger cost',
      paragraphs: [
        "The plan price is the small part. On Zapier or Make you design each step, connect each app, test it, and fix it when a form field changes or a client sends something odd. That's evenings you'd rather spend on clients or at home.",
        'Each step of intake also uses tasks or credits. One enquiry can mean reading the email, making the file, sending the reply and pinging you, so a busy month can push you onto a bigger plan, or stop your Zaps until next cycle.',
        "On OGAC you name intake on a short call and it's built for you, along with four more chores, running on your real work within 14 days. After that the bill stays $149.50 a month however many clients come in, and your whole team uses it.",
      ],
    },
    {
      id: 'pairs-with-intake',
      heading: 'Chores that go well with intake in your first five',
      paragraphs: [
        "Intake is one of your five. These make good next picks, because they start where intake ends:",
      ],
      bullets: [
        'Draft the follow-up email after every call, from your notes.',
        'Remind clients the day before every meeting.',
        'Chase every unpaid invoice with a polite nudge at 7, 14 and 30 days.',
        'Sort your inbox each morning and flag the emails that need you today.',
      ],
    },
    {
      id: 'private',
      heading: 'What new clients tell you stays private',
      paragraphs: [
        'New clients share a lot in their first email, from money worries to family matters. On OGAC the AI runs on Boost, our private AI, with zero data retention, so no AI company keeps what your clients tell you or trains on it. Your workspace is walled off from every other customer.',
        "If you'd rather keep it all on your own server, self-install is free for up to 25 people. You set it up and keep it running, and the code is public on GitHub.",
      ],
    },
  ],
  sources: [
    { label: "Zapier's pricing page", href: 'https://zapier.com/pricing' },
    { label: "Make's pricing page", href: 'https://www.make.com/en/pricing' },
  ],
  related: [
    { label: 'Zapier alternative that builds automations for you', href: '/zapier-alternative-done-for-you' },
    { label: 'What a month costs on each tool', href: '/ai-automation-flat-price' },
    { label: 'Real chores by kind of business', href: '/pick-your-first-five' },
    { label: 'Best AI automation tool with a flat monthly price', href: '/best-flat-price-ai-automation-tool' },
  ],
  happens: GUIDE_HAPPENS,
  faq: {
    heading: 'Questions owners ask about automating intake',
    items: [
      {
        q: 'What is the cheapest way to automate client intake?',
        a: 'In dollars, a free Zapier or Make plan you build yourself costs nothing until you outgrow 100 tasks or 1,000 credits a month. In time, having it built for you costs less, and on OGAC your first five automations are built in 14 days at no cost, then $149.50 a month, flat.',
      },
      {
        q: 'Can ChatGPT do client intake for me?',
        a: "By hand, yes. Paste an enquiry in and it drafts a reply. You still make the client file and send the follow-up yourself, so the copying stays your job each time.",
      },
      {
        q: 'How much does Zapier cost for client intake?',
        a: 'Zapier is free for 100 tasks a month, and Pro starts at $29.99 a month billed monthly ($19.99 billed yearly) for 750 tasks. Each step of intake uses tasks, so a busy month can cost more or stop your Zaps until next cycle.',
      },
      {
        q: 'Do I have to build the intake automation myself on OGAC?',
        a: "No. You walk us through how intake works today on a short call, and it's built for you as one of your first five, running on your real work within 14 days.",
      },
      {
        q: 'Can you rebuild the intake Zap or Make scenario I already have?',
        a: "Yes. Tell us what it does and it's rebuilt for you, and it counts toward your first five.",
      },
      {
        q: 'What does the $149.50 a month cover?',
        a: 'Building, hosting, setup, updates and private AI on Boost, for your whole team. There are no credits, tasks or per-run fees, so the bill stays the same however many clients come in.',
      },
      {
        q: "What if it doesn't work for my business?",
        a: "If your first five don't earn their keep in the 14 days, you walk away and pay nothing.",
      },
    ],
  },
  close: {
    heading: 'Get client intake built for you, then one flat price',
    body: 'Book a call and walk us through how a new client reaches you today. Intake and four more chores are built at no cost, and running on your real work within 14 days.',
    homeLink: 'See how OGAC works',
  },
} as const satisfies GuideCopy;
