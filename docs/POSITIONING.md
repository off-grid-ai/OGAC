# OGAC positioning (settled 24 Dec 2026, credits corrected 25 Dec 2026)

Source of truth for every page, listing, ad, deck and reply about OGAC. Settled by the
founder in Alfred Maxxed. The home page copy (`src/lib/landing-copy.ts`) is written from it, and
`test/landing-copy.test.ts` enforces the never-say list.

## What we sell
You describe your busywork in plain words, and OGAC builds the automation and runs it
for you. We build your first five in 14 days at no cost; after that you add your own, for one monthly
fee. The AI runs privately on Boost, which is sold in Boost credits.

## Who buys it
Owners and founders under $2M in revenue, with a team of fewer than 10: consultancies, agencies, niche
software firms and professional services (lawyers, financial planners, brokers) that hold client data
they can't leak. They believe AI should save them hours, and they tried an automation tool and gave
up, or never started. The same person who buys Alfred Pro.

## The alternative
ChatGPT or Claude used by hand, an offshore assistant at about $7.50 to $14 an hour, doing it
themselves at night, or an agent builder they have to learn and keep working.

## Why it matters to them
1. Done for you: we build the first five automations in 14 days, at no cost.
2. Nothing to look after: Managed is $149.50 a month for building, hosting and keeping every
   automation running. The AI runs on Boost credits (Boost is how the AI runs, and it is sold in
   credits, so never say "no credits", "no per-run fees" or "a bill that never moves").
3. Private all the way to the AI: a walled-off workspace, and the AI runs on Boost with zero data
   retention. Self-install on your own server is free.
4. Describe it and it's built: plain words, nothing to wire up, no app to look after.

## Proof
- The 14-day offer: five working automations, built for you, before you pay.
- The team: Wednesday, the team behind Off Grid AI, past a hundred thousand downloads and paid for by
  hundreds of people.
- Public code on GitHub.
- Customers and results: none yet. Add the first one as soon as the 14 days produce it.

## How they buy
- Managed: $149.50 a month. We host it, run it and keep it working. First five built for you, then as
  many as you add. The AI runs on Boost, paid for in Boost credits.
- Self-install: free for up to 25 people, on your own server.
- The 14-day offer: your first five automations built at no cost. The only ask is Book a call.

## Words
Use: busywork, admin, hours back, done for you, built for you, runs for you, monthly fee, private, your
own workspace, describe it.

Never say:
- Enterprise words: control plane, governance, gateway, orchestration, platform, intelligent
  enterprise, compliance-first.
- Builder words: nodes, workflows, triggers, integrations, no-code, low-code.
- Hype: revolutionary, unlock, supercharge, seamless, game-changing, leverage, empower.
- Infrastructure: self-hosted, on-prem, GPUs, inference, open-weight (say "private AI").
- Rivals by name in headlines; comparisons live on their own pages.
- The organization already running it in production, until they agree to be named.
- Credit claims: "no credits", "no per-run fees", "no surprises", "a bill that never moves",
  "Boost included". The AI runs on Boost credits; rivals' prices are stated as neutral facts.
- AI tells: em dashes, "not X, it's Y", stacks of three fragments, recap endings.

## Tracking (site events, PostHog)
- `offer_viewed`: the 14-day offer scrolls into view. `page`, `position` (hero | lower).
- `book_call_clicked`: a Book a call click. `page`, `button` (hero | offer | pricing | faq | footer | nav).
- `call_booked`: the cal.com calendar confirms a booking (its embed's bookingSuccessful message, from cal.com only, once per booking). `page`, `utm_source`, `button`.
- Rules in `src/lib/landing-events.ts`.
