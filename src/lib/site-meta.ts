// ─── Public site facts shared by every public page's metadata, sitemap and structured data ──────────
//
// One place for the public origin and the link-unfurl cover, so the root layout, the sitemap, robots
// and each article's canonical URL and JSON-LD can't disagree.

export const SITE_URL = 'https://console.getoffgridai.co';

// The link-unfurl cover. Hosted on the PUBLIC marketing origin on purpose: this app also serves
// onprem-console.getoffgridai.co, which sits behind Cloudflare Access, so an image served from here
// would 302 to a login page for every crawler and the card would come up blank. An absolute URL on the
// public origin unfurls the same wherever the link is pasted.
export const OG_IMAGE = {
  url: 'https://getoffgridai.co/assets/cover.png',
  width: 2976,
  height: 1440,
} as const;

/** True on the public marketing host. Pages written for the on-prem host's buyers (/journey, /fleet-control)
 *  send owners on the marketing host to /features instead (docs/POSITIONING.md). Port and case are ignored. */
export function isMarketingHost(host: string | null | undefined): boolean {
  if (!host) return false;
  return host.toLowerCase().replace(/:\d+$/, '') === new URL(SITE_URL).hostname;
}

/** The absolute URL of a public path, for canonicals, the sitemap and JSON-LD. */
export function absoluteUrl(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

/** The public pages search engines should find, newest-meaning first. The sitemap is built from this. */
export const INDEXED_PATHS = [
  '/',
  '/articles',
  '/pick-your-first-five',
  // What OGAC does, in the owner's words.
  '/features',
  // The one-screen booking page for the 14 days.
  '/start',
  '/ai-automation-flat-price',
  '/ogac-vs-lindy',
  '/ogac-vs-gumloop',
  '/ogac-vs-zapier-agents',
  '/ogac-vs-replit-and-lovable',
  // The guides (src/lib/guides/index.ts); test/guides.test.ts fails if one is missing here.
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
] as const;
