// PURE route-access rules (zero imports, zero I/O → unit-testable with real inputs, no mocks).
// The middleware (edge runtime, imports NextAuth) composes these; keeping the rules here means the
// authorization logic is testable without standing up the edge runtime. SOLID: pure policy here,
// the impure request handling stays in middleware.ts. DRY: these are the single source of truth for
// which paths are public — middleware imports them, tests import them.

// Node/device endpoints authenticate with device/enrollment tokens (not user SSO) → public here.
export const NODE_API = /^\/api\/v1\/devices\/(enroll|[^/]+\/(policy|audit|commands))$/;

// Unauthenticated GET of a single stored file. The key can be NESTED (object-store keys have
// slashes, e.g. media/2026/report.png), so match any non-empty tail. The catch-all [...id] handler
// still enforces public-vs-private per file — this only decides which GETs reach that gate.
export const FILE_GET = /^\/api\/v1\/files\/.+$/;

// Marketing, docs, and auth surfaces that never require an SSO session.
export const PUBLIC_EXACT = [
  '/',
  '/docs',
  '/openapi.json',
  '/scalar.standalone.js',
  // Search: the sitemap, robots and the IndexNow key file (Bing and the other IndexNow engines fetch it).
  '/robots.txt',
  '/sitemap.xml',
  '/446ba21abf63b78c4a7099d61b244daa.txt',
  // Owner-facing article pages (src/lib/site-meta.ts INDEXED_PATHS).
  '/ai-automation-flat-price',
  '/pick-your-first-five',
  '/start',
  '/ogac-vs-lindy',
  '/ogac-vs-gumloop',
  '/ogac-vs-zapier-agents',
  '/ogac-vs-replit-and-lovable',
  // The articles hub, its old /guides address (redirects to /articles) and every guide.
  '/articles',
  '/guides',
  '/best-flat-price-ai-automation-tool',
  '/zapier-alternative-done-for-you',
  '/done-for-you-ai-automation-agency',
  '/private-ai-automation-law-firm',
  '/n8n-alternative-managed',
  '/ai-agent-consultancy-admin',
  '/automate-client-intake-ai',
  '/ai-automation-financial-planners-brokers',
  '/zapier-lindy-alternatives-client-data',
  '/who-builds-private-ai-automations-small-firm',
  '/ai-automation-cost-small-business',
  '/client-data-ai-tools-checklist',
  '/free-zapier-alternatives',
  '/zapier-alternative-own-server',
  '/zapier-alternatives-reddit',
  '/zapier-alternative-lifetime-deal',
  '/zapier-vs-make-small-business',
  '/zapier-vs-n8n-small-business',
  '/zapier-too-expensive',
  '/zapier-agents-pricing',
  '/zapier-pricing-plans-small-business',
  '/zapier-keeps-breaking',
  '/lindy-alternatives',
  '/free-lindy-alternatives',
  '/lindy-ai-pricing',
  '/gumloop-alternatives',
  '/gumloop-free-alternative',
  '/make-alternatives',
  '/free-make-alternatives',
  '/relevance-ai-alternatives',
  '/zapier-examples-small-business',
  '/own-server-vs-hosted-automation',
  '/n8n-alternatives-open-source',
  '/free-n8n-alternative',
  '/n8n-alternatives-reddit',
  '/n8n-alternative-by-google',
  '/n8n-hosting-cost',
  '/n8n-hosting-requirements',
  '/n8n-hostinger-vs-managed',
  '/private-ai-for-companies',
  '/private-server-for-ai',
  '/is-chatgpt-safe-for-client-data',
  '/ai-automation-for-small-business',
  '/ai-automation-small-business-reddit',
  '/ai-automation-services-small-business',
  '/ai-automation-everyday-work-small-business',
  '/ai-automation-tools-small-business',
  '/ai-marketing-automation-small-business',
  '/what-is-ai-automation',
  '/ai-automation-agency-cost',
  '/ai-automation-vs-labor-costs',
  '/ai-automation-without-coding',
  '/ai-agents-for-small-business',
  '/best-ai-agents-small-business',
  '/ai-voice-agents-small-business',
  '/building-ai-agents-small-business',
  '/automate-customer-support-ai',
  '/automated-patient-intake',
  '/ai-assistant-for-admin-work',
  '/virtual-assistant-vs-ai-admin',
  '/hire-someone-to-automate-business',
  '/ai-automation-agency-near-me',
  '/automate-invoice-processing-ai',
  '/how-to-automate-invoicing',
  '/automate-invoices-quickbooks',
  '/ai-for-accounting-firms',
  '/ai-for-insurance-brokers',
  '/best-ai-tools-insurance-brokers',
  '/claude-ai-for-insurance-brokers',
  '/ai-for-commercial-insurance-brokers',
  '/ai-for-health-insurance-brokers',
  '/ai-automation-agency-reddit',
  '/ai-for-consultants',
  '/best-ai-tools-for-consultants',
  '/ai-for-management-consultants',
  '/ai-consultants-for-small-business',
  '/ai-automation-consultant',
  '/ai-automation-agency-for-small-business',
];
export const PUBLIC_PREFIX = [
  '/architecture',
  '/journey',
  '/features',
  '/fleet-control',
  '/handbook',
  '/docs', // the product documentation site — /docs, /docs/*, /docs/api
  '/signin',
  '/api/auth',
  '/api/waitlist', // public request-access capture from the signin page
  '/app/', // deployed Studio apps — public shareable surfaces
  // Published artifacts. A "share link" that redirects the recipient to /signin is not a share link,
  // and this prefix was missing, so every one of them bounced. Publishing is the opt-in; an
  // unpublished id 404s at the page.
  '/shared/',
  '/api/v1/app/', // their public run endpoint
  '/api/v1/triggers/', // public webhook ingress — authed by its own per-trigger HMAC signature, not a session
  '/api/v1/status', // public service status (uptime monitors)
  '/invite/accept', // an invitee accepts BEFORE they have a session — the page is public
  '/api/v1/invites/accept', // the public accept endpoint (validates the single-use token itself)
];

/** A path that never requires an SSO session (marketing/docs/auth/node-device). */
export function isPublicPath(pathname: string): boolean {
  if (PUBLIC_EXACT.includes(pathname)) return true;
  if (PUBLIC_PREFIX.some((p) => pathname.startsWith(p))) return true;
  return NODE_API.test(pathname);
}

/** An unauthenticated GET of a (possibly nested-key) stored file is allowed to reach the handler. */
export function isPublicFileGet(method: string, pathname: string): boolean {
  return method === 'GET' && FILE_GET.test(pathname);
}

// A tenant's own subdomain is "<slug>-onprem-console.<apex>". Extract the slug from a trusted host,
// or null when the host isn't a tenant subdomain. First-level hyphenated so the zone's universal
// cert covers TLS. Kept here (pure) so both the middleware and its tests share one definition.
const TENANT_HOST_RE = /^([a-z0-9]+)-onprem-console\./;
export function tenantSlugFromHost(host: string | null | undefined): string | null {
  if (!host) return null;
  const m = TENANT_HOST_RE.exec(host.toLowerCase());
  return m ? m[1] : null;
}

// The public demo tenants render their SIGNIN page (not the marketing landing) at the root: visiting
// a tenant subdomain's "/" should feel like arriving AT that tenant's console, not on a second
// marketing page. So on a tenant host, "/" redirects to the console overview; the auth guard then
// sends a logged-out visitor to /signin (making signin the effective tenant home) and, after login,
// they land on /overview. The APEX host (no tenant slug, e.g. onprem-console.getoffgridai.co) keeps
// rendering the landing at "/", so this returns false there. PURE (host + path in, boolean out) so
// the corner cases are unit-testable without the edge runtime.
export function isTenantRootRedirect(host: string | null | undefined, pathname: string): boolean {
  return pathname === '/' && tenantSlugFromHost(host) !== null;
}

// A per-tenant PROVISIONED gateway host is "<slug5><rand5>-gateway.<apex>" (see tenantGatewayHost in
// tenant-domain.ts): a 10-char label = 5 chars of the tenant slug + a 5-char unguessable random
// suffix, then the fixed "-gateway" group. This is the mirror of tenantSlugFromHost for the GATEWAY
// edge: given an inbound Host, extract the label parts so a call to a tenant gateway host can be
// ATTRIBUTED/routed to that tenant's gateway. PURE (no I/O) — the aggregator/proxy that owns the
// tenant→gateway lookup calls this first, then resolves the row by the returned `label`.
//
//   • `label`  — the full first-level label WITHOUT the "-gateway" group ("<slug5><rand5>"), the
//                stable key stored on the gateway row's hostname. It is what a lookup keys off.
//   • `slugPrefix` — the first 5 chars (the tenant-slug prefix); a hint for display/attribution.
//   • `randSuffix` — the last 5 chars (the unguessable part).
// The shared gateway ("gateway.<apex>") and any non-matching host return null — only a provisioned
// per-tenant gateway host matches. The label MUST be exactly 10 alphanumerics before "-gateway".
const GATEWAY_HOST_RE = /^([a-z0-9]{5})([a-z0-9]{5})-gateway\./;
export interface GatewayHostParts {
  /** The full "<slug5><rand5>" label (no "-gateway") — the key stored on gateways.hostname. */
  label: string;
  /** First 5 chars: the tenant-slug prefix (attribution hint). */
  slugPrefix: string;
  /** Last 5 chars: the unguessable random suffix. */
  randSuffix: string;
}
export function gatewayFromHost(host: string | null | undefined): GatewayHostParts | null {
  if (!host) return null;
  const m = GATEWAY_HOST_RE.exec(host.toLowerCase());
  if (!m) return null;
  return { label: m[1] + m[2], slugPrefix: m[1], randSuffix: m[2] };
}
