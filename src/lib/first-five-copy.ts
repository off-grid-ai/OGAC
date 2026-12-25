// ─── "Pick your first five" — the 14-day offer's menu of chores, and its structured data ───────────
//
// Owners say they don't know where to start (Alfred Maxxed move hmf8z79amy1gwnq8). This page hands them
// real busywork to choose from, grouped by the kinds of business we serve, so they arrive at the call
// with five picked. It answers first, says what happens when you book, then the FAQ (also FAQPage
// JSON-LD built from the same items). Copy lives here, layout in src/app/pick-your-first-five/page.tsx.
// test/first-five-copy.test.ts holds it to the owner copy rules (src/lib/owner-copy-rules.ts).

export const FIRST_FIVE_PATH = '/pick-your-first-five';

export type ChoreGroup = {
  /** Anchor id, so a group can be linked to directly (#lawyers). */
  id: string;
  name: string;
  /** Who this group is, in one line, so an owner knows it's theirs. */
  who: string;
  chores: readonly string[];
};

export const FIRST_FIVE = {
  path: FIRST_FIVE_PATH,
  meta: {
    // Under 60 characters for the search result title; 70 to 160 for the description.
    title: 'AI Automations for Small Firms: Pick Your First Five',
    description:
      'Real busywork owners hand to AI first, for consultancies, agencies, lawyers, financial planners and brokers. Pick five and they are built for you in 14 days.',
    published: '2026-12-25',
    modified: '2026-12-25',
  },
  hero: {
    forWho: 'For owners with a team under 10',
    headline: 'Pick the five chores you never want to do again',
    answer:
      'Choose five from the lists below, or bring your own. Book a call, and all five are built for you and running on your real work within 14 days, at no cost.',
    offer: 'You see the hours come back before you pay a thing.',
  },
  goodPick: {
    heading: 'A good first pick',
    items: [
      'It comes round every week, or every day.',
      'You do it the same way each time.',
      'It lives in your inbox, your calendar or a spreadsheet.',
      "You'd be glad to never do it again.",
    ],
    note: "Not sure? Bring the whole list to the call and you'll leave with your five.",
  },
  menu: {
    heading: 'Busywork you can hand over first',
    intro: 'Start with the chores every business has, then find your kind of firm.',
    groups: [
      {
        id: 'every-business',
        name: 'Every business',
        who: 'The chores nobody gets into business to do.',
        chores: [
          'Sort your inbox each morning and flag the emails that need you today.',
          'Chase every unpaid invoice with a polite nudge at 7, 14 and 30 days.',
          'Draft the follow-up email after every call, from your notes.',
          "Send the team last week's numbers every Friday.",
          'Turn meeting notes into a to-do list for each person.',
          'Remind clients the day before every meeting.',
        ],
      },
      {
        id: 'consultancies',
        name: 'Consultancies',
        who: 'For firms that sell expertise by the day or the project.',
        chores: [
          'Turn a discovery call into a first-draft proposal.',
          'Send each client a weekly update on where their project stands.',
          'Fill in timesheets from your calendar, so nobody does it on Friday night.',
          "Pull each client's hours into a monthly report and invoice.",
          'File every signed contract in the right client folder.',
        ],
      },
      {
        id: 'agencies',
        name: 'Agencies',
        who: 'For marketing, design and creative shops running client accounts.',
        chores: [
          "Build each client's monthly ads and traffic report.",
          "Turn a client's brief into tasks for the team.",
          'Chase client sign-off on drafts until it comes in.',
          'Tell you when a retainer is about to run over its hours.',
          "Collect the week's content for approval in one place.",
        ],
      },
      {
        id: 'lawyers',
        name: 'Law firms',
        who: 'For small practices where the partners still do the admin.',
        chores: [
          'Turn a new enquiry into a client file and a conflict search request.',
          'Draft the engagement letter from the intake details.',
          'Chase clients for missing documents before a deadline.',
          'Remind you of every court and filing date a week ahead.',
          'Sum up a long email thread into a one-page note for the file.',
        ],
      },
      {
        id: 'financial-planners',
        name: 'Financial planners',
        who: 'For advisers who would rather spend the hour with the client.',
        chores: [
          "Prepare each client's review pack before the meeting.",
          'Write up meeting notes into a summary for the client file.',
          'Chase clients for the forms and statements you need.',
          'Book every annual review before it falls due.',
          "Send a note on each client's birthday and policy anniversary.",
        ],
      },
      {
        id: 'brokers',
        name: 'Brokers',
        who: 'For mortgage and insurance brokers juggling many deals at once.',
        chores: [
          'Remind clients of renewals 60 days out, with their current terms.',
          "Collect the papers for each application and tell you what's missing.",
          'Send clients an update at every step of their deal.',
          'Chase lenders and insurers for quotes that are running late.',
          'Log every call and email against the right client.',
        ],
      },
    ] satisfies ChoreGroup[],
    own: "Your chore isn't here? Bring it anyway. If you do it the same way every week, it can run on its own.",
  },
  happens: {
    heading: 'What happens when you book a call',
    intro: 'You go from a list of chores to five of them running on their own, in 14 days.',
    steps: [
      {
        name: 'You bring your five',
        body: 'On a short call, walk us through each one the way you do it today.',
      },
      {
        name: 'Your five go live',
        body: "Within 14 days they're running on your real work, at no cost to you.",
      },
      {
        name: 'You keep the hours',
        body: 'Stay on Managed for $149.50 a month and add as many more as you like.',
      },
    ],
  },
  faq: {
    heading: 'Questions owners ask before they pick',
    items: [
      {
        q: 'What if my chore is not on the list?',
        a: 'Bring it. The lists are a place to start. If you do it the same way every week, it can be built for you.',
      },
      {
        q: 'What counts as one automation?',
        a: 'One chore, done from start to finish. Chasing unpaid invoices is one. Turning a new enquiry into a client file is another.',
      },
      {
        q: 'Do I need all five picked before the call?',
        a: "No. Bring two or bring twenty. You'll settle on your five together on the call, starting with the ones that give you the most hours back.",
      },
      {
        q: 'Will it work with the tools I already use?',
        a: 'Yes. Your five are hooked up to the email, calendar, files and apps you already use, and more get added whenever you ask.',
      },
      {
        q: "Is my clients' data safe?",
        a: "Your workspace is walled off from everyone else's. The AI runs on Boost, our private AI with zero data retention, so no AI company keeps what your clients tell you or trains on it.",
      },
      {
        q: 'What does it cost after the 14 days?',
        a: 'Keep your five running on Managed for $149.50 a month, flat, and add as many more as you like. Or walk away and pay nothing.',
      },
    ],
  },
  close: {
    heading: 'Got your five? Get them off your plate in 14 days.',
    body: 'It costs nothing to see them run.',
    homeLink: 'See how Off Grid AI Console works',
  },
} as const;

export type FirstFiveCopy = typeof FIRST_FIVE;
