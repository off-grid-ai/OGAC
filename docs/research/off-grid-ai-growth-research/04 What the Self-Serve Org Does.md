# 04 What the self-serve organisation actually does (session replays)

Pulled 2026-12-24 from PostHog session replays (API) of the self-serve deployment described in page 03.
We downloaded the four longest replays (Dec 10 to 14) and parsed the text on screen.
PostHog masks what people type, so this page shows screens and chat titles, not keystrokes.
The organisation and its people stay unnamed because this repo is public.

## Bottom line

**They're building a private Microsoft 365 Copilot, in German, on their own GPUs.** They've rebranded the console as their in-house "AI Services" assistant. The job they test most is "ask about my Outlook": emails, calendar, contacts and meeting organisers. After that they search internal documents and make PowerPoints. They don't test privacy features. They test whether it does their work.

## What they set up

- Their own brand on the console: "<Org> KI · <Org> AI Services". The welcome line reads "Läuft auf Ihren lokalen Gateways · nichts verlässt Ihr Netzwerk" ("Runs on your local gateways · nothing leaves your network").
- Their own models on their own gateways: a Qwen 35B (A3B) quant and Gemma.
- An Exchange connector (MCP) for mail, calendar, contacts and free/busy.
- Users, teams and roles, with many "Has never signed in" invites. They're preparing a rollout.
- An admin's own question to the AI: "Where except ali can I get 10 24gb rtx 3090s?" They're sizing up to buy GPUs.

## The jobs they asked the AI to do (chat titles, verbatim)

| Job | Chat titles seen |
|---|---|
| Inbox and mail | "Read me my last three emails", "Tell me what my last 5 emails are…", "Pruefe meinen Outlook-Posteingang: wieviele unge…" (check my Outlook inbox: how many unread…), "Wem habe ich zuletzt emails geschrieben?" (who did I email last?), "List my last three emails, three contacts beginn…" |
| Calendar | "Liste meine termine diese Woche auf." (list my appointments this week), "Wer ist der Organisator des heutigen Meetings 'A…" (who organised today's meeting), "Test the exchange mcp please expecially \"freebus…" |
| Company documents | The assistant replied "Found the Krisenmanagement page. Now let me get the specific PDF document…" (crisis-management docs on their intranet). Also "Summarize this document please." |
| Make deliverables | "Can you create a powerpoint presentation?" The assistant asked who the audience was and offered to build it with Python |
| Memory and knowledge | "Can you access octop memory atoms?" and a deck about "KB-memory convergence status" |
| Smoke tests | "antworte nur mit PONG", "was ist 2 plus 2?", Alpine peaks, "Hallo Gemma wie steht's heute?", "wer bin ich und wo und was für skills habe ich hier?" |

## Where it broke for them (fix these first)

1. **The assistant doesn't know today's date.** This came up again and again. Users asked "What day is today?" and the model answered with a stale or wrong date. The user pushed back, and the model replied "Du hast völlig recht – ich muss das korrigieren" ("you're completely right, I have to correct that"), then "Ich weiß das Datum nicht sicher" ("I don't know the date for sure"). That breaks every calendar question.
2. **Chats don't persist.** A chat was titled "Any idea why chats in OffGridAI don't persist ac…".
3. **Contacts search through Exchange errors out.** The assistant said "The contacts search hit an error. Let me retry with different queries."
4. **Services show "Down" and "fetch failed"** on status screens (dozens of times across sessions), plus 245 rage-clicks across both installs.

## What this means for positioning

- The buyer we can prove is an **IT team at a large regulated organisation that wants a Microsoft 365 Copilot it fully owns**. It works on their mail, calendar and documents, in their language, and runs on their GPUs.
- The outcome they test is "my AI does my Outlook and document work". Privacy only shows up as a line on the welcome screen. That fits Mac's point: privacy is table stakes, and work done is the win.
- Their real alternative is Microsoft 365 Copilot. Self-hosted chat front ends are the other option they could have picked.

## Next facts

1. Ask them what made them pick the console, and what has to work before they roll it out. This is Mac's call.
2. Check whether the other installs behind the GitHub clones look the same (people cloning outnumber people visiting the repo).
