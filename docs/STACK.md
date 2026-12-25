# What runs under OGAC

For developers running OGAC themselves. Every piece below works out of the box, and most can be swapped for an open-source engine with one environment variable. Setup steps are in the [README](../README.md#run-it-yourself) and the in-app `/docs`.

## Built-in checks, swappable engines

Two layers, and the distinction matters.

**The governance spine is OGAC's own code, always on.** It is not borrowed from a library.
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

| Capability                              | Default, no setup                                                                                                                                          | Swap in (one env var)                                                                                                                                                                                        | In OGAC              |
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
- **Content guardrails are consolidated on one engine.** Rather than a multi-vendor marketplace, OGAC relies completely on LLM Guard over HTTP (`OFFGRID_HTTP_GUARDRAIL_URL`). Pointing it at a different scanner service that speaks the same `/analyze` contract is a config change, not a code change.
- **Durable runs.** Temporal execution visibility is wired (you can see workflow state). Durable execution itself is opt-in (`OFFGRID_QUEUE_ENABLED=1`) and still being hardened. Runs are synchronous by default.
- **BI dashboards.** [Superset](https://superset.apache.org) embeds on Insights after a one-time `superset init`.
- **Device fleet.** Host inventory, live osquery, software/CVE, and policies work today via [Fleet](https://fleetdm.com)'s open-source core (agent-enrolled). Full **MDM control (lock/wipe/config profiles, Apple APNs) is coming soon**, and some advanced MDM/RBAC is Fleet Premium (separately licensed).
- **Deeper data-plane CRUD** (source or destination creation, dbt-orchestrated transforms) is partial. Connector sync and job read-back work now.

**On the roadmap (not built yet)**

Agent frameworks ([CrewAI](https://www.crewai.com) / [Agno](https://www.agno.com)), runtime threat detection (Falco), cloud microVM sandboxing (E2B), full durable execution, the cross-device capture + "Soul" intelligence layer, and the `@offgrid/sdk`. Tracked in [`docs/ROADMAP.md`](ROADMAP.md).
