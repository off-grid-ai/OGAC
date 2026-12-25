# OGAC

<p align="center">
  <img src="public/logo.png" alt="OGAC by Off Grid AI" width="88" />
</p>

<h3 align="center">Describe your busywork. It's built and running by tomorrow.</h3>

<p align="center">
  Tell us what you keep doing by hand, like chasing unpaid invoices or writing the follow-up after every sales call.
  OGAC builds it and runs it for you, so your evenings are yours again.
</p>

<p align="center">
  <a href="https://console.getoffgridai.co/?utm_source=github&utm_medium=readme&utm_campaign=14-day-offer"><b>Book a call</b></a>
  ·
  <a href="https://console.getoffgridai.co/pick-your-first-five?utm_source=github&utm_medium=readme">Pick your first five</a>
  ·
  <a href="#price">Price</a>
  ·
  <a href="#run-it-yourself">Run it yourself</a>
</p>

<p align="center">
  <a href="https://github.com/off-grid-ai/OGAC/stargazers"><img src="https://img.shields.io/github/stars/off-grid-ai/OGAC?style=flat&logo=github&label=stars&labelColor=000000&color=059669" alt="GitHub stars" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-source--available-blue" alt="License: Off Grid AI Source-Available License 1.0" /></a>
  <a href="https://join.slack.com/t/off-grid-mobile/shared_invite/zt-3q7kj5gr6-rVzx5gl5LKPQh4mUE2CCvA"><img src="https://img.shields.io/badge/Slack-join%20us-4A154B?logo=slack" alt="Slack" /></a>
</p>

<p align="center">
  <img src="docs/readme/hero.png" alt="OGAC turning one sentence, &quot;Chase every unpaid invoice on Monday morning,&quot; into a weekly run: it found 7 late invoices, wrote each client a reminder, sent 6 and held 1 that was disputed, logged all 7, and gave back about 2 hours" width="720" />
</p>

## Your first five, built for you in 14 days at no cost

You tell us the chores. We build five automations on your real work and get them running within 14 days. You see the hours come back before you pay a thing.

**[Book a call →](https://console.getoffgridai.co/?utm_source=github&utm_medium=readme&utm_campaign=14-day-offer)**

## What you get

- **It's done for you.** You never learn a tool or lose a weekend setting things up. You tell us the chore, and it's handled.
- **One flat price, no credits.** $149.50 a month covers everything, however much it runs. Add as many automations as you like and the bill stays the same.
- **Private all the way to the AI.** Your workspace is walled off from everyone else's. The AI runs on Boost, our private AI with zero data retention, so no AI company keeps your clients' data or trains on it.
- **Ask for more in plain words.** When you want something new, say it and it's built, with no app for you to look after.

## How it works

1. **Book a call.** Tell us the busywork you'd hand over first.
2. **Your five go live.** Within 14 days they're running on your real work, hooked up to the tools you already use.
3. **Keep the hours.** Stay on Managed for $149.50 a month and add more whenever you like, or walk away and pay nothing.

## Price

| | Managed | Self-install |
| --- | --- | --- |
| **Price** | **$149.50 a month** | **Free** for up to 25 people |
| **Who runs it** | We host it and keep it working | You run it on your own server |
| **Your first five** | Built for you | You build them |
| **Private AI** | Boost included, zero data retention | You set it up |

Five chores that each take a few hours a week pay for Managed in the first week.

## Not sure where to start?

- **[Pick your first five](https://console.getoffgridai.co/pick-your-first-five?utm_source=github&utm_medium=readme)**: real busywork to hand over, by kind of business, from agencies and consultancies to law firms, financial planners and brokers.
- **[AI automation for a flat monthly price](https://console.getoffgridai.co/ai-automation-flat-price?utm_source=github&utm_medium=readme)**: what $149.50 a month covers, with no credits and no per-run bill.
- **[OGAC vs Lindy](https://console.getoffgridai.co/ogac-vs-lindy?utm_source=github&utm_medium=readme)**: who builds your automations, what a month costs and where the AI runs.

## Ask from Claude, ChatGPT or Cursor

Tell your AI app what you keep doing by hand, and OGAC says which automations it would build and how many hours
each gives back. Add it in Claude Code with:

```bash
claude mcp add --transport http ogac https://console.getoffgridai.co/mcp
```

In Claude, add a custom connector with `https://console.getoffgridai.co/mcp`. Cursor, VS Code and ChatGPT steps are
in [docs/mcp.md](docs/mcp.md). It never asks for or keeps your clients' data.

## Who's behind it

OGAC is made by [Wednesday](https://wednesday.is/?utm_source=github&utm_medium=ogac-readme), the team behind Off Grid AI. Over a hundred thousand people have downloaded it, and hundreds pay for it. Every line of OGAC's code is right here, so you can read it before we talk.

**[Book a call and bring the busywork you want gone →](https://console.getoffgridai.co/?utm_source=github&utm_medium=readme&utm_campaign=14-day-offer)**

---

## Run it yourself

Free for up to 25 people. You need Node 22+ and Docker.

```bash
git clone https://github.com/off-grid-ai/OGAC.git && cd OGAC
npm install
cp .env.example .env.local   # set DATABASE_URL and AUTH_SECRET; the rest has local defaults
make -C deploy up            # everything it needs, in Docker (or `make -C deploy data` for just Postgres + storage)
npm run db:push              # create the database schema
npm run dev                  # http://localhost:3000
```

`make -C deploy` lists every piece you can start on its own. The full setup and configuration guide is in [the docs](https://console.getoffgridai.co/docs?utm_source=github&utm_medium=readme), and in your own copy at `/docs`. What runs under the hood, and how to swap each piece, is in [`docs/STACK.md`](docs/STACK.md).

Want to help? Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Found a security issue? Follow [`SECURITY.md`](SECURITY.md) and tell us privately.

## License

OGAC is source-available under the [Off Grid AI Source-Available License 1.0](LICENSE). You can read it, change it and use it for business for free, for up to 25 people. Going past 25 people, reselling it, embedding it in your own product or white-labelling it needs a commercial license. See [`COMMERCIAL.md`](COMMERCIAL.md).

<sub>Built by <a href="https://wednesday.is/?utm_source=github&utm_medium=ogac-readme">Wednesday Solutions</a> · Made by <a href="https://github.com/alichherawalla">Mac (@alichherawalla)</a>. Follow for what ships next.</sub>
