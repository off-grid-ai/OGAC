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
] as const;
