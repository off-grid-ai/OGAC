# OGAC MCP server: listing copy

**On hold.** Mac's standing rule: no Product Hunt or directory listings until positioning shows traction. This copy
and [`server.json`](../server.json) are ready, and nothing has been submitted to any registry or directory. When
the hold lifts, Mac presses each submit button.

Every listing points to the same URL: `https://console.getoffgridai.co/mcp`. Install steps live in
[mcp.md](mcp.md). The brand is OGAC, never "Console".

---

## Official MCP Registry

Published from `server.json` with `mcp-publisher publish`.

- **Name:** `co.getoffgridai/ogac`
- **Title:** OGAC
- **Description (100 characters max):** Say what you do by hand and see what OGAC would automate. We build your first five free.
- **Before publishing:** prove the `getoffgridai.co` domain with `mcp-publisher login dns --domain getoffgridai.co`
  (a TXT record on getoffgridai.co, which only Mac can add) or `login http` (a key file at
  `https://getoffgridai.co/.well-known/mcp-registry-auth`).

## Smithery

- **Display name:** OGAC: plan your automations
- **Short description:** Tell it the busywork you keep doing by hand, and see which automations OGAC would build for you and the hours each one gives back.
- **Long description:**

  You know AI should give you hours back. This shows you where. Describe a chore in plain words, like chasing
  unpaid invoices or writing up call notes at night, and OGAC lists the five automations it would build first, with
  the hours a week each one saves.

  Then book a call, and OGAC builds your first five and has them running on your real work within 14 days, at no
  cost. After that it's $149.50 a month flat, with no credits. Your workspace is walled off from everyone else's,
  and the AI runs on Boost, our private AI with zero data retention.

  No sign-in and no API key. It never asks for your clients' data, and it strips out any it finds.

- **Connection:** Streamable HTTP, `https://console.getoffgridai.co/mcp`, no auth
- **Tags:** automation, productivity, small business, admin, consultancy, agency, law firm, financial planning

## Glama

- **Name:** OGAC
- **Tagline:** See which of your chores OGAC would automate, and get the first five built free.
- **Description:**

  Ask from Claude, Cursor or VS Code: "I chase invoices every Monday and do my timesheets on Friday night. What can
  you take off my plate?" OGAC answers with up to five automations picked for your kind of business, from
  consultancies and agencies to law firms, financial planners and brokers, and the hours a week each gives back.

  OGAC builds your first five in 14 days at no cost. Then it's one flat price, $149.50 a month, however much it
  runs. The server needs no key and keeps nothing you type.

- **Category:** Productivity
- **Repository:** https://github.com/off-grid-ai/OGAC

## PulseMCP

- **Server name:** OGAC
- **URL:** https://console.getoffgridai.co/mcp
- **Short description:** Describe the admin eating your evenings and see which automations OGAC would build for you. Your first five are built in 14 days at no cost.
- **Classification:** Remote, official (built by the OGAC team)
- **Source:** https://github.com/off-grid-ai/OGAC

## mcp.so

- **Name:** OGAC
- **Description:** Tell OGAC what you keep doing by hand and it tells you what it would automate, with the hours you'd get back. Book a call and your first five are built in 14 days at no cost, then $149.50 a month flat, no credits.
- **Tags:** automation, small business, productivity, admin
- **Server config:**

  ```json
  {
    "mcpServers": {
      "ogac": { "url": "https://console.getoffgridai.co/mcp" }
    }
  }
  ```

---

## Tracker

| Venue        | Status         | Link | Date | Leads |
| ------------ | -------------- | ---- | ---- | ----- |
| MCP Registry | Held (written) |      |      |       |
| Smithery     | Held (written) |      |      |       |
| Glama        | Held (written) |      |      |       |
| PulseMCP     | Held (written) |      |      |       |
| mcp.so       | Held (written) |      |      |       |

Leads per venue show up in PostHog as `utm_source=mcp` with the app in `utm_medium`. Directories that link to the
site directly can add `?utm_source=<venue>` to the website link.

## What only Mac can do

- Lift the hold, then press submit on each venue.
- Prove the domain for the MCP Registry (DNS TXT record on getoffgridai.co).
- Sign in to Smithery, Glama and mcp.so with the account that should own the listings.
