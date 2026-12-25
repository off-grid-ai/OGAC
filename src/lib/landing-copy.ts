// ─── Landing copy — the single source of truth for the public home page ─────────────────────────────
//
// Written from the settled positioning (docs/POSITIONING.md, settled in Alfred Maxxed on 24 Dec 2026):
// a done-for-you automation service for owners of teams under 10. Copy lives HERE, separate from layout
// (page.tsx renders it), so words change without touching JSX. test/landing-copy.test.ts enforces the
// rules: the owner's words, no enterprise or builder words, no hype, no em dashes, every button is
// "Book a call". The company name is "Off Grid AI"; the product is "Off Grid AI Console".

const BOOK = 'Book a call';

export const LANDING = {
  brand: 'Off Grid AI',
  product: 'Off Grid AI Console',
  links: {
    source: 'https://github.com/off-grid-ai/OGAC',
  },
  nav: [
    { label: 'How it works', href: '#offer' },
    { label: 'Price', href: '#price' },
    { label: 'Questions', href: '#questions' },
  ],
  cta: BOOK,
  hero: {
    forWho: 'For owners with a team under 10',
    headline: "Describe your busywork. It's built and running by tomorrow.",
    supporting:
      'Tell Off Grid AI Console what you keep doing by hand, in plain words, and it builds the automation and runs it for you.',
    offer: 'We build your first five in 14 days, at no cost. After that you add your own, for one flat monthly price.',
    examplesLabel: 'Say it like this',
    examples: [
      'Chase every unpaid invoice on Monday morning.',
      "Turn a new client's intake form into their file.",
      'Draft the follow-up after every sales call.',
      "Send the team last week's numbers every Friday.",
      'Sort my inbox and flag what needs me today.',
    ],
  },
  who: {
    heading: "For owners who'd rather sell than do admin",
    body: "You run a consultancy, an agency, a small software firm or a practice like law or financial planning. Your team is under 10. You know AI should be saving you hours, and you've tried a tool or two that didn't stick.",
    quotesLabel: 'Sound familiar?',
    quotes: [
      'I lose hours a week to busywork a tool should do.',
      'I tried setting up automations. It took a weekend, and they broke the first time something changed.',
      'Every AI tool bills me per credit or per task, so I never know what the month will cost.',
      "I can't put my clients' data into yet another cloud.",
    ],
  },
  reasons: {
    heading: 'Why it sticks this time',
    items: [
      {
        name: 'Done for you in 14 days',
        body: 'We build your first five automations at no cost, so you see them working before you pay. Other tools hand you a builder and leave you to it.',
      },
      {
        name: 'One flat price, no credits',
        body: 'Managed is $149.50 a month. We host it, run it and keep it working, and you add as many automations as you like. Your bill never moves with how much it runs.',
      },
      {
        name: 'Private all the way to the AI',
        body: 'Your workspace is walled off from every other customer. The AI runs on Boost, our private AI with zero data retention, so no model provider keeps or trains on what your clients tell you.',
      },
      {
        name: "Describe it and it's built",
        body: "Say what you want done in plain words. There's nothing to wire up and no app for you to look after.",
      },
    ],
  },
  offer: {
    heading: 'Your first five automations, built in 14 days, at no cost',
    body: 'Book a call and tell us what eats your week. We build five automations around it and get them running, so you see the hours come back before you pay anything.',
    steps: [
      { name: 'Book a call', body: "Tell us the busywork you'd hand over first." },
      { name: 'We build your five', body: "Within 14 days they're built and running on your own work." },
      { name: 'Keep them running', body: 'Stay on Managed for $149.50 a month and add your own whenever you like.' },
    ],
  },
  price: {
    heading: 'One flat price. No credits, no per-run bill.',
    intro: 'Most AI tools start cheap and grow with every run. Ours is one number, and it includes the building.',
    managed: {
      name: 'Managed',
      price: '$149.50',
      suffix: 'a month',
      description: 'We host it, run it and keep it working.',
      features: [
        'Your first five automations built for you',
        'As many automations as you add yourself',
        'Private AI on Boost, with zero data retention',
        'Your own walled-off workspace',
        'Setup and updates included',
      ],
    },
    selfInstall: {
      name: 'Self-install',
      price: 'Free',
      suffix: 'up to 25 people',
      description: 'Run it on your own server instead.',
      features: ['The whole product', 'Up to 25 people', 'Public code on GitHub', 'You set it up and keep it running'],
      link: 'See the code on GitHub',
    },
    note: 'Five automations that each save a few hours a week pay for Managed in the first week.',
  },
  questions: {
    heading: 'Questions owners ask',
    asideHeading: 'Rather talk it through?',
    asideBody: 'Book a call and bring the busywork you want gone.',
    items: [
      {
        q: 'Do I need a server?',
        a: "No. We run it for you on Managed, and Boost handles the AI privately with zero data retention. There's no hardware to buy. If you'd rather run it yourself, self-install is free.",
      },
      {
        q: 'Will it really work?',
        a: "That's what the 14 days are for. We build your first five automations at no cost, and you watch them run before you pay.",
      },
      {
        q: 'Do I have to move everything over?',
        a: 'No. Tell us what your current tools do and we rebuild it for you.',
      },
      {
        q: 'What happens after the 14 days?',
        a: 'You keep your automations running on Managed for $149.50 a month and add your own. If it is not for you, you walk away and pay nothing.',
      },
      {
        q: 'Does it work with the tools I already use?',
        a: 'We connect the ones your five automations need, and add more whenever you ask.',
      },
      {
        q: "Who's behind this?",
        a: 'Wednesday, the team behind Off Grid AI, which has passed a hundred thousand downloads and is paid for by hundreds of people. The code is public on GitHub, so you can read it before we talk.',
      },
    ],
  },
  footer: {
    ctaHeading: "Tell us your busywork. We'll have five automations running in 14 days.",
    ctaBody: 'Book a call. Your first five are built at no cost.',
    companyDescription: 'Your busywork, built and running for you.',
    legal: ['© Off Grid AI', 'Source-Available License 1.0'],
  },
} as const;

export type LandingCopy = typeof LANDING;
