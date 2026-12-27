// ─── Landing copy — the single source of truth for the public home page ─────────────────────────────
//
// Written from the settled positioning (docs/POSITIONING.md, settled in Alfred Maxxed on 24 Dec 2026):
// a done-for-you automation service for owners of teams under 10. Copy lives HERE, separate from layout
// (page.tsx renders it), so words change without touching JSX. test/landing-copy.test.ts enforces the
// rules: the owner's words, no enterprise or builder words, no hype, no em dashes, every button is
// "Book a call". The company name is "Off Grid AI"; the product is "OGAC" (never "Off Grid AI Console" or "Console").

import { MANAGED_PER, MANAGED_PRICE, SELF_INSTALL_FREE_UP_TO } from './price';

const BOOK = 'Book a call';

export const LANDING = {
  brand: 'Off Grid AI',
  product: 'OGAC',
  // The home page's search result: the title and description Google shows. Under 60 and 155 characters.
  seo: {
    title: 'OGAC: Your First Five Automations Built Free in 14 Days',
    description: 'Describe your busywork and OGAC builds it and runs it for you. Your first five automations are built free in 14 days, done for you, with private AI.',
  },
  links: {
    source: 'https://github.com/off-grid-ai/OGAC',
  },
  nav: [
    { label: 'How it works', href: '#offer' },
    { label: 'Price', href: '#price' },
    { label: 'Questions', href: '#questions' },
  ],
  footerLinks: [
    { label: 'What OGAC does', href: '/features', group: 'Start' },
    { label: 'Articles', href: '/articles', group: 'Start' },
    { label: 'Self-install guide', href: '/handbook', group: 'Start' },
    { label: 'Pick your first five', href: '/pick-your-first-five', group: 'Start' },
    {
      label: 'AI automation built and run for one monthly fee',
      href: '/ai-automation-flat-price',
      group: 'Compare',
    },
    { label: 'OGAC vs Lindy', href: '/ogac-vs-lindy', group: 'Compare' },
    { label: 'OGAC vs Gumloop', href: '/ogac-vs-gumloop', group: 'Compare' },
    { label: 'OGAC vs Zapier Agents', href: '/ogac-vs-zapier-agents', group: 'Compare' },
    { label: 'OGAC vs Replit and Lovable', href: '/ogac-vs-replit-and-lovable', group: 'Compare' },
    { label: 'Zapier and Lindy alternatives', href: '/zapier-lindy-alternatives-client-data', group: 'Compare' },
  ],
  footerGroups: ['Start', 'Compare'],
  cta: BOOK,
  hero: {
    forWho: 'For owners with a team under 10',
    headline: "Describe your busywork. It's built and running. Your data stays confidential.",
    supporting:
      'Say what you keep doing by hand, in plain words. From then on it runs on its own, and your evenings are yours again.',
    offer:
      'Your first five are built for you in 14 days, at no cost. You see the hours come back before you pay a thing.',
    examplesLabel: 'Things you could stop doing this week',
    examples: [
      'Chase every unpaid invoice on Monday morning.',
      "Turn a new client's intake form into their file.",
      'Draft the follow-up after every sales call.',
      "Send the team last week's numbers every Friday.",
      'Sort my inbox and flag what needs me today.',
    ],
  },
  // The strip under the hero: what makes saying yes safe, each in a few words (all promises made below).
  // What makes saying yes safe, under the button: the headline's privacy promise explained, then the price.
  trust: {
    privacy: 'No AI company keeps it or trains on it',
    price: 'Built, hosted and kept running for one monthly fee',
  },
  beforeAfter: {
    heading: 'The same week, by hand and on its own',
    byHand: 'By hand',
    onItsOwn: 'On its own',
  },
  howItWorks: { heading: 'How it works' },
  who: {
    heading: "For owners who'd rather sell than do admin",
    body: 'You run a consultancy, an agency, a small software firm, or a practice like law or financial planning. You know AI should give you hours back every week. This is how you get them.',
  },
  reasons: {
    heading: "Here's why you keep the hours this time",
    items: [
      {
        name: 'Done for you in 14 days',
        body: "You never learn a tool or lose a weekend setting things up. You tell us the chore, and it's handled.",
      },
      {
        name: 'Nothing to look after',
        body: `${MANAGED_PRICE} ${MANAGED_PER} covers building, hosting, updates and fixing whatever breaks, for as many automations as you add. The AI runs on Boost credits.`,
      },
      {
        name: 'Private all the way to the AI',
        body: "Your clients' data stays yours. Your workspace is walled off from everyone else's. The AI runs on Boost, our private AI with zero data retention, so no AI company keeps it or trains on it.",
      },
      {
        name: "Describe it and it's built",
        body: "When you want something new, say it in plain words and it's done, with no app for you to look after.",
      },
    ],
  },
  offer: {
    heading: 'Five chores off your plate in 14 days, at no cost',
    pickLink: {
      label: 'Not sure which five? Pick from real chores, by kind of business',
      href: '/pick-your-first-five',
    },
    steps: [
      { name: 'Book a call', body: "Tell us what you'd hand over first." },
      { name: 'Your five go live', body: "Within 14 days they're running on your real work." },
      {
        name: 'Keep the hours',
        body: `Stay on Managed for ${MANAGED_PRICE} ${MANAGED_PER} and add more whenever you like.`,
      },
    ],
  },
  // Why pay for Managed: the number, what it covers, and why it beats the other ways an owner could get
  // the same chores done (Alfred Maxxed move 8qq6p3irmy1ac4f0). The number itself lives in ./price.
  price: {
    heading: 'Get your evenings back for one monthly fee',
    managed: {
      name: 'Managed',
      price: MANAGED_PRICE,
      suffix: MANAGED_PER,
      features: [
        'Built for you, starting with your first five',
        'Hosted and kept running for you',
        'Your own walled-off workspace',
        'Add as many as you like for the same fee',
        'AI on Boost credits, with zero data retention',
      ],
    },
    why: [
      {
        instead: 'Instead of doing it yourself',
        body: 'Your evenings stay yours. The chores run on their own instead of waiting for you after dinner.',
      },
      {
        instead: 'Instead of a tool you build and fix',
        body: 'You never learn a builder or lose a weekend to setup. We build it, host it and fix whatever breaks.',
      },
      {
        instead: 'Instead of hiring help',
        body: 'Five chores that each take a few hours a week pay for it in the first week.',
      },
    ],
    offer: 'Your first five cost nothing, so you watch them run before you pay.',
    selfInstall: {
      name: 'Self-install',
      price: 'Free',
      suffix: `up to ${SELF_INSTALL_FREE_UP_TO} people`,
      description: 'Run it on your own server instead.',
      features: ['The whole product', 'Public code on GitHub', 'You set it up and keep it running'],
      link: 'See the code on GitHub',
    },
  },
  questions: {
    heading: 'Questions owners ask',
    asideHeading: 'Rather talk it through?',
    asideBody: 'Book a call and bring the busywork you want gone.',
    items: [
      {
        q: 'Do I need a server?',
        a: "No. On Managed there's nothing for you to set up or buy, and the AI stays private on Boost. If you'd rather run it on your own server, that's free.",
      },
      {
        q: 'Will it really work?',
        a: "You'll see it before you pay. Your first five are built at no cost, and you watch them run.",
      },
      {
        q: 'Do I have to move everything over?',
        a: "No. Tell us what your current tools do and it's rebuilt for you.",
      },
      {
        q: 'What happens after the 14 days?',
        a: `Keep them running on Managed for ${MANAGED_PRICE} ${MANAGED_PER} and add as many as you like, or walk away and pay nothing.`,
      },
      {
        q: 'How is the AI paid for?',
        a: "The AI runs on Boost, our private AI, and you pay for it in Boost credits as your automations use it. Boost keeps nothing, so no AI company stores what your clients tell you or trains on it.",
      },
      {
        q: 'Does it work with the tools I already use?',
        a: 'Yes. Your five are hooked up to the tools you already use, and more get added whenever you ask.',
      },
      {
        q: "Who's behind this?",
        a: 'Wednesday, the team behind Off Grid AI. Over a hundred thousand people have downloaded it, and hundreds pay for it. You can read every line of the code on GitHub before we talk.',
      },
    ],
  },
  footer: {
    ctaHeading: 'Get your evenings back. Your first five are running in 14 days.',
    ctaBody: 'It costs nothing to see it work.',
    companyDescription: 'Your busywork, built and running for you.',
    legal: ['© Off Grid AI', 'Source-Available License 1.0'],
  },
} as const;

export type LandingCopy = typeof LANDING;
