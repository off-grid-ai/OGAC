# Off Grid AI

<img src="public/logo.png" alt="Off Grid AI" width="104" align="left" />

Enable every person to operate with the intelligence and capabilities of the entire enterprise. Source available. Five working AI use cases, live in 14 days, at zero cost. Set your rules once; everyone builds governed AI on top.

[![OGAM stars](https://img.shields.io/github/stars/off-grid-ai/OGAM?style=flat&logo=github&label=OGAM&labelColor=000000&color=059669)](https://github.com/off-grid-ai/OGAM/stargazers)
[![OGAD stars](https://img.shields.io/github/stars/off-grid-ai/OGAD?style=flat&logo=github&label=OGAD&labelColor=000000&color=059669)](https://github.com/off-grid-ai/OGAD/stargazers)
[![OGAC stars](https://img.shields.io/github/stars/off-grid-ai/OGAC?style=flat&logo=github&label=OGAC&labelColor=000000&color=059669)](https://github.com/off-grid-ai/OGAC/stargazers)
[![Slack](https://img.shields.io/badge/Slack-Join%20Community-4A154B?logo=slack)](https://join.slack.com/t/off-grid-mobile/shared_invite/zt-3q7kj5gr6-rVzx5gl5LKPQh4mUE2CCvA)

<br clear="left" />

<sub><b>BUILT BY</b> <a href="https://wednesday.is/?utm_source=github&utm_medium=offgrid-console-readme&utm_content=logo">Wednesday Solutions</a></sub> · <sub>Made by <a href="https://github.com/alichherawalla">Mac (@alichherawalla)</a>. Follow me for what ships next.</sub>

---

[![CI](https://github.com/off-grid-ai/OGAC/actions/workflows/ci.yml/badge.svg)](https://github.com/off-grid-ai/OGAC/actions/workflows/ci.yml)
![Coverage gate: lines, branches, functions and statements each held at 80%, enforced in pre-push and CI](https://img.shields.io/badge/coverage%20gate-%E2%89%A580%25%20enforced-brightgreen)
![Tests: node --test](https://img.shields.io/badge/tests-node--test-blue)
![License: Off Grid AI Source-Available License 1.0](https://img.shields.io/badge/license-Off_Grid_AI_1.0-blue)
![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-brightgreen)

![The flow: your data into one governed gateway, through composable pipelines, out to apps and agents your people build in plain language](docs/assets/diagrams/flow-people.png)

Every piece you need to run AI in a company already exists. A gateway to the models. Evals. Guardrails.
PII masking. Data pipelines. Audit. Lineage. Knowledge bases. The problem was never the parts. It was
wiring them into one thing that works, and keeping every team inside the rules.

AWS meant you stopped assembling servers. Off Grid AI means you stop assembling AI infrastructure.
It is one interface where all of it is already set up and connected. You define your organization's
rules, policies, guardrails, and knowledge once. Everyone builds on top of them. It just works.

```bash
git clone https://github.com/off-grid-ai/OGAC.git && cd console
npm install
cp .env.example .env.local        # fill in DATABASE_URL, AUTH_SECRET, AUTH_KEYCLOAK_*
make -C deploy up                 # the whole stack comes up, wired together
npm run db:push                   # create the schema
npm run dev                       # http://localhost:3000
```

That is the setup. It just works. Needs Docker and Node 22+. The full backing stack is one
`docker compose` bring-up, wired together, and every capability has a first-party default so you
only run the pieces you want. Run it on your own servers or in your cloud, your call.

---

## What it is

A source-available platform you run on your own servers that makes your enterprise intelligent.

It harnesses the data and context already inside your organization, and lets your people and their
agents put frontier models to work on it, to raise their productivity, output, and quality. Every
run is secure, reliable, compliant, and governed, without anyone wiring that up per app.

Non-technical people build the apps. They describe what they need in plain language and get back a
working, governed workflow, tested in a sandbox before it touches anything real.

## See it live

Click through two fully-seeded example tenants (a bank and a life insurer) on the live,
read-only demo:

- 🏦 **[Bharat Union, a bank →](https://bharatunion-onprem-console.getoffgridai.co/overview)**
- 🛡️ **[Suraksha Life, an insurer →](https://suraksha-onprem-console.getoffgridai.co/overview)**

Same platform, two industries: the gateway, guardrails, policies, pipelines, and the apps each team
built in plain language, all populated with realistic data.

**[Or see every feature, screen by screen →](features/README.md).** The gateway, knowledge, the
Studio, agent QA, signed provenance, data, regulatory report packs, and FinOps, each with a
screenshot from the live console.

## Build it in plain language

One place to build. Real apps and agents a business team can stand up in plain language: KYC,
underwriting, claims triage, reimbursements.

![The Studio: business apps and agents built in plain language, each governed](public/docs-shots/studio.png)

Anything that needs a person pauses for one. The approver opens it, decides, and the run resumes and
finishes on its own.

![The review inbox: runs paused for a human decision, approve or reject and the run resumes](public/docs-shots/app-review.png)

## Set once, use everywhere

This is the part that changes how an enterprise runs AI.

An administrator defines the organization's rules, policies, guardrails, observability, data
lineage, and knowledge bases one time. From then on, every employee and every agent inherits them
automatically. Nobody re-implements governance. Nobody works around it. Nobody ships an app your
risk team has not already blessed.

![One governed door to every model: route, guardrail, observe, and kill every call from one place](public/docs-shots/gateway.png)

The rules live in one place and travel with every call, so moving fast and staying inside policy
stop being a trade-off.

![The policy engine every app inherits: who can use which model, data, and tool, provably enforced](public/docs-shots/policy.png)

## How it flows

```
   data  ->  gateway  ->  pipelines  ->  agents / apps  ->  compliance & regulations
 (your        (one         (evals,        (built by         (audited, cited,
  systems)     governed     drift,         non-technical      signed, reversible,
               model door)  guardrails,    people in          regulator-ready)
                            PII, policy)   plain language)
```

![One governed source of truth into one gateway, through composable pipelines, out to an agent workforce and apps that every employee can build](docs/assets/diagrams/flow-agents.png)

Compliance is not a stage you bolt on at the end. It travels with every run: signed, cited, scored,
guardrails held, and stopped the moment a check fails. At any point you hand a regulator a complete,
reversible account.

![Every finished run becomes a signed, cited, scored record; a run that fails a check is stopped; audit-ready evidence exports for a regulator, on infrastructure you own](docs/assets/diagrams/flow-compliance.png)

- **Data.** It connects to the databases, warehouses, and identity you already run. You change
  nothing about your stack.
- **Gateway.** One governed door to every model. Local by default. Cloud routing is opt-in and masks
  sensitive fields before a byte leaves the box.
- **Pipelines.** Bind a model, evals, a golden set, policy, guardrails, and drift to a use case once.
  Everything built on top inherits all of it.
- **Agents and apps.** The people who know the work build the workflow, in plain language, in a
  sandbox.
- **Compliance.** Every run is audited, every answer cited, every output signed. Export it and hand
  it to a regulator.

![Every call, cost, and outcome on one observable record, per user, team, and project](public/docs-shots/observability.png)

**[Take the live product tour →](https://onprem-console.getoffgridai.co/docs)** — the whole product, screen by screen, running on real data. Or **[open the console](https://onprem-console.getoffgridai.co)** and click around read-only.

## Why it matters

An enterprise reaches its full potential by amplifying its own moat: its data, its people, its
processes, its reach. Off Grid AI lets it do that through one governed interface, so putting AI to
work is a thing anyone in the org can do inside the rules, not a project that waits on a platform
team. Real change reaches people through the enterprises that serve them. This is how those
enterprises get intelligent.

## The governance is ours. The engines are swappable.

Two layers, and the distinction matters.

**The governance spine is Off Grid AI's own code, always on.** It is not borrowed from a library.
Every model call runs through it, and it is what a pipeline binds once and every app inherits.

Three kinds of check, each honest about its cost:

- **Deterministic, in-path, blocking, no meaningful latency.** Policy and the egress leash (each
  call resolves to local, cloud, or blocked per the data class), the regex PII floor, request-parameter
  checks, and model rules. A call that is not allowed off the box does not leave.
- **ML, in-path, blocking, latency-bearing.** The model-based guardrails (prompt-injection,
  toxicity, bias, ML PII detection) run on the request before the model answers. They screen and
  can block, and they do add latency, because they are real inference. Enable per pipeline.
- **LLM-as-judge, on the gateway model, out of band.** A gateway model judges each run for
  faithfulness to its cited sources and answer quality. Grounded runs must cite; the judge scores
  whether they did. It runs after the answer, so it adds no latency, and feeds the eval and
  observability layer.

Guardrails are tightening-only from the org default down.

On top of that: every run is signed, cited, and written to an append-only audit log; runs are scored
against a golden set and watched for drift; FinOps tracks per-key and per-user budgets and cost; and
controls map to ISO 42001, NIST AI RMF, and the EU AI Act with DPIA and regulator-ready exports.

None of that requires an external service. `npm run dev` has it on.

**The engines are the swappable backends.** For specific detection, decision, storage, and
observability steps, Off Grid AI ships a first-party default and lets you point one environment
variable at a best-in-class open-source engine. Same governance either way.

| Capability                              | Default, no setup                                                                                                                                          | Swap in (one env var)                                                                                                                                                                                        | In the console       |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| Model gateway                           | [OGAD (Off Grid AI Desktop)](https://github.com/off-grid-ai/OGAD) in gateway mode, OpenAI-compatible, local fleet or cloud                         | —                                                                                                                                                                                                            | Gateway              |
| State + audit                           | [Postgres](https://www.postgresql.org) (append-only audit is always on)                                                                                    | —                                                                                                                                                                                                            | everywhere           |
| Identity / SSO                          | Auth.js (NextAuth) with dev credentials                                                                                                                    | [Keycloak](https://www.keycloak.org) OIDC (or Google / Microsoft Entra)                                                                                                                                      | Access               |
| Vectors / RAG                           | [LanceDB](https://lancedb.com) (embedded)                                                                                                                  | [Qdrant](https://qdrant.tech) or [pgvector](https://github.com/pgvector/pgvector)                                                                                                                            | Knowledge, Retrieval |
| Policy decisions                        | first-party ABAC                                                                                                                                           | [Open Policy Agent](https://www.openpolicyagent.org)                                                                                                                                                         | Control              |
| Guardrails (screen prompts + responses) | regex PII floor for data-movement redaction (always on, no network)                                                                                        | [LLM Guard](https://github.com/protectai/llm-guard) (Protect AI) for content guardrails — PII/DLP, prompt-injection, toxicity, secrets, language, India recognizers folded in (`OFFGRID_HTTP_GUARDRAIL_URL`) | Control              |
| Evals + drift                           | first-party golden set + PSI drift                                                                                                                         | [Ragas](https://docs.ragas.io), [Evidently](https://www.evidentlyai.com) (`qa` profile)                                                                                                                      | Observability        |
| Cost + budgets (FinOps)                 | first-party pricing + budget enforcement                                                                                                                   | —                                                                                                                                                                                                            | Insights             |
| Compliance mapping                      | first-party control catalog (ISO 42001 / NIST AI RMF / EU AI Act, article-level) + control-mapped framings (DPDP, GDPR, HIPAA, DORA, RBI, IRDAI) + exports | —                                                                                                                                                                                                            | Governance           |
| Response cache                          | in-process                                                                                                                                                 | [Redis](https://redis.io)                                                                                                                                                                                    | —                    |
| Feature flags                           | Postgres                                                                                                                                                   | [Unleash](https://www.getunleash.io) (reads)                                                                                                                                                                 | Admin                |
| Secrets                                 | env vars                                                                                                                                                   | [OpenBao](https://openbao.org) (KV)                                                                                                                                                                          | Control              |
| Audit search / SIEM                     | Postgres audit                                                                                                                                             | [OpenSearch](https://opensearch.org) (full-text + dashboards, read back into the UI)                                                                                                                         | Control              |
| LLM traces + scores                     | first-party run trace                                                                                                                                      | [Langfuse](https://langfuse.com) (span waterfall read back into the UI)                                                                                                                                      | Observability        |
| Lineage                                 | audit-reconstructed                                                                                                                                        | [Marquez](https://marquezproject.ai) (OpenLineage graph read back into the UI)                                                                                                                               | Lineage              |
| Data plane                              | connect a source, sync it, warehouse it                                                                                                                    | [Airbyte](https://airbyte.com) sync, [Kestra](https://kestra.io) orchestration, [ClickHouse](https://clickhouse.com) warehouse                                                                               | Data                 |

**Working, with a caveat we will not hide**

- **PII masking.** The data-movement path is deterministic regex redaction (always on, no network). Content-path PII/DLP, injection, toxicity and secrets run through self-hosted [LLM Guard](https://github.com/protectai/llm-guard), with the India recognizers folded into its scanner config and its Anonymize scanner doing the ML rewrite. It fails closed when configured (an unreachable engine blocks the run) and is surfaced honestly as "not configured" when no endpoint is set — never a silent fall-open.
- **Content guardrails are consolidated on one engine.** Rather than a multi-vendor marketplace, the console relies completely on LLM Guard over HTTP (`OFFGRID_HTTP_GUARDRAIL_URL`). Pointing it at a different scanner service that speaks the same `/analyze` contract is a config change, not a code change.
- **Durable runs.** Temporal execution visibility is wired (you can see workflow state). Durable execution itself is opt-in (`OFFGRID_QUEUE_ENABLED=1`) and still being hardened. Runs are synchronous by default.
- **BI dashboards.** [Superset](https://superset.apache.org) embeds on Insights after a one-time `superset init`.
- **Device fleet.** Host inventory, live osquery, software/CVE, and policies work today via [Fleet](https://fleetdm.com)'s open-source core (agent-enrolled). Full **MDM control (lock/wipe/config profiles, Apple APNs) is coming soon**, and some advanced MDM/RBAC is Fleet Premium (separately licensed).
- **Deeper data-plane CRUD** (source or destination creation, dbt-orchestrated transforms) is partial. Connector sync and job read-back work now.

**On the roadmap (not built yet)**

Agent frameworks ([CrewAI](https://www.crewai.com) / [Agno](https://www.agno.com)), runtime threat detection (Falco), cloud microVM sandboxing (E2B), full durable execution, the cross-device capture + "Soul" intelligence layer, managed hosting, and the `@offgrid/sdk`. Tracked in [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Run it

```bash
npm install
cp .env.example .env.local        # DATABASE_URL, AUTH_SECRET, AUTH_KEYCLOAK_* are the essentials
make -C deploy up                 # full stack; or `make -C deploy data` for just Postgres + storage
npm run db:push                   # create the schema
npm run dev                       # http://localhost:3000
npm run build                     # production build
npm test                          # real tests, against a real database
```

`make -C deploy` lists every stack target (data, secrets, identity, agents, and more) so you can
bring up only what you need. Full self-hosting and configuration are documented in the app at `/docs`.

## Deploy the public site (console.getoffgridai.co)

[console.getoffgridai.co](https://console.getoffgridai.co) serves this repo's **public pages only**:
`/`, `/features`, `/journey`, `/fleet-control`, `/architecture/*`, `/handbook` and `/docs`. The
signed-in console, its API and sign-in are not deployed there.

- **Where it runs:** the Vercel project `console-landing-page` (team `engineering-wednesdays-projects`).
  It is **not** connected to GitHub. Pushing to `main` deploys nothing; you deploy from the CLI.
- **What gets uploaded:** [`.vercelignore`](.vercelignore) leaves out `src/app/(console)`, `src/app/api`,
  `src/app/app`, `src/app/invite`, `src/app/shared`, `src/app/signin`, `src/middleware.ts` and every
  `.env*.local`. Keep it that way. With the app included, the build traces Temporal and LanceDB into
  the API routes, one function reaches about 350MB, and Vercel rejects it (the limit is 250MB). It
  would also need auth secrets the public site does not have.
- **The other repo is not the source.** `off-grid-ai/console-landing-page` is an old copy (last
  changed July 2026). The live site is built from this repo.

```bash
npm install
npm run build                       # build locally first; the Vercel build runs the same command
vercel link --yes --project console-landing-page   # once per clone (needs access to the team)
vercel deploy                       # preview: check the routes on the preview URL
vercel promote <preview-url>        # or `vercel deploy --prod` once you trust it
```

`vercel link` writes a `.env.local` (a Vercel OIDC token only) and adds `.vercel` and `.env*` to
`.gitignore`. Revert the `.gitignore` change; `.vercelignore` already keeps every `.env*.local` out of the
upload.

**After a deploy,** check that `/`, `/features` and `/handbook` return 200, `/signin` returns 404, and the
page carries `data-og-public` (the public layout):

```bash
for p in / /features /handbook /signin; do curl -s -o /dev/null -w "$p %{http_code}\n" https://console.getoffgridai.co$p; done
curl -s https://console.getoffgridai.co/ | grep -c data-og-public
```

**If the build says a package path is "not exported from package @offgrid/ui",** Vercel reused a
cached `node_modules` that holds an older build of the vendored library. Every rebuilt archive in
`vendor/offgrid-ui/` must carry a version that has not been used before (for example
`0.2.4-b7b87c2`), so a cached install is replaced. For a one-off, `vercel deploy --force` skips the
build cache.

## When to use it

A data-sensitive or regulated enterprise that wants AI inside real operational workflows (claims,
underwriting, reconciliation, reporting), cannot send that data to a hosted AI, needs every step
auditable, and wants business teams to build these themselves. BFSI is the sharp case. It is not for
a public consumer chatbot or a throwaway prototype.

## License and commercial options

Off Grid AI's commercial model is simple:

- **Self-installed:** use Off Grid AI for business at no charge for up to 25 users.
- **Installed and managed by Off Grid AI:** $149.50/month for up to 50 users, early-bird pricing
  (regular $1,495/month). The one-time $3,000 setup is currently $0. Organizations with more than
  50 users pay $2.99/user/month (early bird; regular $29.99/user/month).
- **Enterprise:** start with a no-cost proof of concept. Following CIO-sponsored discovery, Off Grid
  AI will deploy five production-grade apps or agents within 14 days of signing. Continued use is
  available under a custom, unlimited-user perpetual commercial license with annual maintenance.

Enterprise pricing is not public. Email **mac@getoffgridai.co** or see [`COMMERCIAL.md`](COMMERCIAL.md)
to discuss terms.

The source code is published under the **Off Grid AI Source-Available License 1.0**
([`LICENSE`](LICENSE)). You may inspect, self-host, modify, and use it commercially for up to 25
users. Deployments above 25 users, proprietary embedding, hosted resale, and white-labelling require
a separate commercial license. This is a source-available license, not an OSI-approved open-source
license.

---

_Built by [Wednesday](https://wednesday.is). Developer guide: [`CLAUDE.md`](CLAUDE.md). Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md)._
