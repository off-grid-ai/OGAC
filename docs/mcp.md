# OGAC in Claude, ChatGPT, Cursor and VS Code

Tell your AI app what you keep doing by hand, and OGAC tells you which automations it would build for you, how
many hours a week each one gives back, and how to get your first five built in 14 days at no cost.

**Server URL:** `https://console.getoffgridai.co/mcp` (remote, Streamable HTTP, no sign-in, no API key)

## Add it

### Claude (claude.ai and the desktop app)

Settings → Connectors → **Add custom connector**. Name it `OGAC` and paste the URL:

```
https://console.getoffgridai.co/mcp
```

On a Team or Enterprise plan, an owner adds it once under Organization settings → Connectors.

### Claude Code

```bash
claude mcp add --transport http ogac https://console.getoffgridai.co/mcp
```

### Cursor

One click: [Add OGAC to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=ogac&config=eyJ1cmwiOiJodHRwczovL2NvbnNvbGUuZ2V0b2ZmZ3JpZGFpLmNvL21jcCJ9)

Or add it to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "ogac": { "url": "https://console.getoffgridai.co/mcp" }
  }
}
```

### VS Code

One click: [Add OGAC to VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=ogac&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//console.getoffgridai.co/mcp%22%7D)

Or from a terminal:

```bash
code --add-mcp '{"name":"ogac","type":"http","url":"https://console.getoffgridai.co/mcp"}'
```

Or in `.vscode/mcp.json`:

```json
{
  "servers": {
    "ogac": { "type": "http", "url": "https://console.getoffgridai.co/mcp" }
  }
}
```

### ChatGPT

With developer mode on (Settings → Apps → Advanced), create an app with the URL above and no authentication.

## Use it

Ask in plain words, for example:

> I chase unpaid invoices every Monday and write up my call notes at night. What could OGAC take off my plate?

> I run a small law firm. We lose hours chasing clients for documents and tracking court dates.

You get up to five automations, the hours a week each one gives back (our estimate), the 14-day offer, and a
Book a call link.

## The tool

`plan_my_automations`

| Input      | Required | What it is                                                           |
| ---------- | -------- | -------------------------------------------------------------------- |
| `chore`    | yes      | The busywork, in plain words (3 to 2,000 characters).                |
| `business` | no       | The kind of business, e.g. "law firm", "marketing agency", "broker". |
| `client`   | no       | The app it's asked from. Only used to tag the booking link.          |

It returns text for the chat and `structuredContent` with `suggestions` (automation, kind, hoursPerWeek), the total
`hoursPerWeek`, the `offer` (five built in 14 days at no cost, then $149.50 a month flat), `bookingUrl` and
`pickYourFiveUrl`. It's read-only and gives the same answer for the same words.

## Your clients' data

- It never asks for client data and never keeps what you type. Nothing is stored.
- Emails, phone numbers, card, account, ID numbers and street addresses are stripped before matching, and the reply
  tells you it ignored them. Describe the chore in general words instead.
- The server logs counts only: how many suggestions, whether it matched, how many details it ignored, and which app.
- It calls no AI model. The suggestions come from the [Pick your first five](https://console.getoffgridai.co/pick-your-first-five) list.

## Where bookings come from

Every booking link carries `utm_source=mcp`, `utm_medium=<app>` (from the `client` input or the app's User-Agent,
else `unknown`) and `utm_campaign=plan_my_automations`. PostHog records them on the page view and on `call_booked`.

## For maintainers

- Code: `src/lib/ogac-mcp/plan.ts` (matching and words), `src/lib/ogac-mcp/server.ts` (the MCP server),
  `src/app/mcp/route.ts` (Streamable HTTP, stateless). Tests: `test/ogac-mcp.test.ts`, `test/ogac-mcp-route.test.ts`.
- It ships with the public site (see [DEPLOY.md](maintainers/DEPLOY.md)); `src/app/mcp` is not in `.vercelignore`.
- Check it live: `npx @modelcontextprotocol/inspector` and connect to the URL over Streamable HTTP.
- Registry file: [`server.json`](../server.json). Listing copy: [mcp-listings.md](mcp-listings.md). Listings are
  on hold until positioning shows traction; nothing has been submitted.
