// ─── Owner copy rules — one place for the words every public owner-facing page must never use ──────
//
// From the settled positioning (docs/POSITIONING.md): the buyer is an owner with a team under 10, so
// public copy speaks their words. The home page and every article page are checked against the SAME
// rules (test/landing-copy.test.ts, test/flat-price-copy.test.ts), so a rule can't drift between pages.
// Pure: strings in, offending strings out.

export const OWNER_COPY_RULES = {
  emDash: /—/,
  enterprise:
    /control plane|gateway|governance|govern(ed)?\b|orchestrat|platform|self-hosted|on-prem|\bGPUs?\b|inference|open-weight|intelligent enterprise|compliance-first|enterprise/i,
  builder: /\bnodes?\b|workflows?|triggers?|integrations?|no-code|low-code/i,
  hype: /revolutionary|\bunlock|supercharge|seamless|game-?chang|leverage|empower|robust|cutting-edge|best-in-class|\bdelve|utilize|elevate|harness/i,
  // The organization that runs it in production is never named or hinted at.
  namedCustomer: /europe/i,
  ossEngines:
    /\b(onyx|qdrant|litellm|kestra|openbao|clickhouse|lancedb|airbyte|marquez|superset|fleetdm|unleash|opensearch|langfuse|ragas|evidently|presidio|keycloak|redpanda|temporal|seaweedfs)\b/i,
  // One ask on every page: Book a call. No forms, no sign-up.
  otherAsks: /get started|sign up|start (your )?free trial|request a demo|learn more/i,
  // The company is "Off Grid AI", never bare "Off Grid".
  bareBrand: /Off Grid(?! AI)/,
  // The product is "OGAC". Never "Off Grid AI Console", and never "Console" as its name.
  consoleName: /Off Grid AI Console|\bConsole\b/,
  // Defensive or dated copy reads unsure (seo-aeo-geo): no "checked on", "as of", "to be fair".
  defensive: /\bwe make\b|\bchecked\b|haven't|to be fair|\bweigh\b|\bas of\b/i,
  // The AI runs on Boost, and Boost is sold in credits (Mac, 25 Dec 2026). So no page may promise "no
  // credits", a bill that never moves, or Boost thrown in with the monthly fee.
  creditClaim:
    /no credits|never credits|without credits|credits to (count|run out|buy)|no per-run|per-run (fees?|bill)|no surprises|counts nothing|no meter|never moves|boost included|included,? on boost|ai on boost included|run as much as you like|whatever runs|however much it runs/i,
} as const;

export type OwnerCopyRule = keyof typeof OWNER_COPY_RULES;

/** Every string value in a nested copy tree, so the rules hold across ALL copy, not a sample. */
export function allStrings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) for (const x of v) allStrings(x, out);
  else if (v && typeof v === 'object') for (const x of Object.values(v)) allStrings(x, out);
  return out;
}

/** The strings that break one rule. */
export function offendersOf(strings: readonly string[], rule: OwnerCopyRule): string[] {
  const re = OWNER_COPY_RULES[rule];
  return strings.filter((s) => re.test(s));
}

/** Every rule a copy tree breaks, with the offending strings. Empty when the copy is clean. */
export function copyViolations(copy: unknown, skip: readonly OwnerCopyRule[] = []): Partial<Record<OwnerCopyRule, string[]>> {
  const strings = allStrings(copy);
  const out: Partial<Record<OwnerCopyRule, string[]>> = {};
  for (const rule of Object.keys(OWNER_COPY_RULES) as OwnerCopyRule[]) {
    if (skip.includes(rule)) continue;
    const bad = offendersOf(strings, rule);
    if (bad.length > 0) out[rule] = bad;
  }
  return out;
}

/** Words a reader sees, counted the plain way (runs of letters, digits, $ and apostrophes). */
export function wordCount(strings: readonly string[]): number {
  return strings.reduce((n, s) => n + (s.match(/[\p{L}\p{N}$][\p{L}\p{N}$'.,%-]*/gu)?.length ?? 0), 0);
}
