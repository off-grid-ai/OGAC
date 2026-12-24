# 03 Traffic and search demand (facts only)

Pulled 2026-12-24 from the website PostHog project, GitHub traffic for the OGAC repo, and Octolens mention estimates.
This page contains no simulations and no judgement scores.

## Bottom line

1. **A large European company's technical team installed the console on its own and is building it out.** Production and dev installs on the company's own domain have been in use almost daily since Dec 4. From the outside, both domains redirect to the corporate homepage, which is normal for an internal-only app. The usage looks like a small technical team setting it up, likely 5 to 10 people on about 20 machines and screens, mostly Brave on Linux, working at all hours. It does not look like dozens of staff. Nobody on our side has a thread about them in Gmail or Slack.
2. **The console's own website gets almost no traffic.** It had 168 visitors in six months. Most came from getoffgridai.co, and 9 came from Google.
3. **The main site's articles already reach the team buyer.** About 125k people visited getoffgridai.co in six months. Pages about running AI for a whole team or office drew hundreds of them. Pages about professional-services jobs drew under ten each.
4. **Online talk about the job is quiet everywhere we measured.** It's a small pond for every segment, and financial advisors and "AI agents for small business" are the only phrases with any measurable talk.

## A. The self-serve deployment (strongest fact we have)

| Measure | Value |
|---|---|
| Live since | 2026-12-04 (prod) plus a separate dev install |
| Distinct people | PostHog counts 31, inflated by cookie resets. About 22 device and screen combinations, 29 IPs, all on Austrian home or mobile ISPs (77.116/77.117, 2001:4bb8), none on the company's own network. Realistically 5 to 10 people |
| Hours | All day and night, Vienna time, including heavy use between midnight and 3am. Looks like a build-out, not office use |
| Reachable from outside? | No. Both hosts return 301 to the corporate homepage, so the app is internal-only |
| Days active | 18 of 20 days, up to 9 people a day |
| Most used | Home and sign-in (27), work chat (16), work (16), overview (15), projects, solutions, data and runtime (12 each) |
| Admin depth | Roles, users, teams, policies, tenants, adapters, model routing, devices. Someone is running it as an operator |
| Friction | 245 rage-clicks across the two installs |

The company is named in the founder chat only. It stays unnamed here because the repo is public.

**What it shows:** a technical team inside a large regulated organisation picked the open-source console and is setting it up for internal use, with no sales call. If it rolls out to staff, the organisation is far past the 20-person free line, which makes it our first real licence lead.

## B. Console site traffic (console.getoffgridai.co, Jun 25 to Dec 24)

- 168 visitors to `/`, 31 to `/features`, 31 to `/waitlist` (all in late June and early July), 11 to `/journey`, and 10 to `/fleet-control`.
- Referrers by visitors: getoffgridai.co 106, direct 55, Google 9, Bing 3, Brave 2, GitHub 1.
- Clicks toward the console from getoffgridai.co: 41 visitors on the `/console/` page.

## C. GitHub (off-grid-ai/OGAC, created 2026-06-25)

- 34 stars and 7 forks.
- Last 14 days: 59 unique visitors and 74 unique cloners. Referrers were GitHub 42, Google 3 and the console site 1.
- **Read:** more people clone the repo than visit it, so installs are happening beyond what the console site shows.

## D. getoffgridai.co pages with team or business intent (180 days, distinct visitors)

| Page | Visitors |
|---|---|
| Guide: remote servers | 367 |
| Run a local AI server for your whole team (Linux) | 93 |
| Use a remote Ollama/llama.cpp server from a desktop app (Linux / Windows / Mac) | 88 / 86 / 28 |
| Run a local AI server for your whole team (Windows / Mac) | 45 / 17 |
| Off Grid AI vs Open WebUI | 19 |
| Private knowledge base for each agency client | 10 |
| Keep track of client feedback across creative projects | 9 |
| Prepare discovery-call questions from client documents | 6 |

The site total was 126,706 visitors. The top article, about running local AI on Android, had 3,254.

**Read:** "AI for the whole team, on our own machines" already pulls hundreds of people a month through the site we have. Articles written around a professional-services job get almost nobody.

## E. Online talk about the job (Octolens estimate, mentions per 30 days)

| Phrase | Range | Band |
|---|---|---|
| AI agents for small business | 39 to 276 | quiet (YouTube, LinkedIn) |
| AI for financial advisors | 18 to 127 | quiet (mostly LinkedIn) |
| AI for construction project management | 0 to 30 | quiet |
| AI for my law firm, AI for my accounting firm, AI for real estate developers | 0 to 30 | quiet |
| self-hosted AI for my team, private ChatGPT for company, open webui for company, automate status reports | 0 to 30 | quiet |

This measures social mentions, not Google search volume. None of the connected tools gives Google keyword volume. Search Console has no API path set up here, and the console site has only 9 Google visitors to read anyway.

## What changes because of this

- The best fact so far isn't a segment we pick. It's an organisation already running the console. Talking to them answers "who buys, for what job, in whose words" with a real customer.
- The traffic that reaches team buyers comes in through getoffgridai.co's team-server articles, not the console site. The console needs a clear path from those pages.

## Still missing

1. Real Google keyword volume. This needs Keyword Planner or a Search Console API connection.
2. What the self-serve organisation uses it for. The fastest way to find out is to ask them, which is Mac's call.
