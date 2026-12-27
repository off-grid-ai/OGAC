// ─── Every guide, in one list ────────────────────────────────────────────────────────────────────────
//
// Each guide answers one buyer question. Its words live in a JSON file beside this one (they read, and
// get edited, as copy rather than code), shaped as GuideCopy (src/lib/guide-copy.ts) minus the shared
// 14-day steps, which are added here. The routes, the articles hub (src/lib/articles.ts), the sitemap
// and test/guides.test.ts all read GUIDES, so a guide added here is rendered, listed and tested at once.

import { GUIDE_HAPPENS, type GuideCopy } from '../guide-copy';
import { fillPrice } from '../price';
import consultancy from './ai-agent-consultancy-admin.json' with { type: 'json' };
import planners from './ai-automation-financial-planners-brokers.json' with { type: 'json' };
import intake from './automate-client-intake-ai.json' with { type: 'json' };
import bestFlatPrice from './best-flat-price-ai-automation-tool.json' with { type: 'json' };
import agency from './done-for-you-ai-automation-agency.json' with { type: 'json' };
import n8nAlternative from './n8n-alternative-managed.json' with { type: 'json' };
import lawFirm from './private-ai-automation-law-firm.json' with { type: 'json' };
import whoBuilds from './who-builds-private-ai-automations-small-firm.json' with { type: 'json' };
import cost from './ai-automation-cost-small-business.json' with { type: 'json' };
import clientData from './client-data-ai-tools-checklist.json' with { type: 'json' };
import zapierAlternative from './zapier-alternative-done-for-you.json' with { type: 'json' };
import privateAlternatives from './zapier-lindy-alternatives-client-data.json' with { type: 'json' };

type GuideWords = Omit<GuideCopy, 'happens'>;

// The JSON says {managedPrice}; the number itself lives only in src/lib/price.ts.
const withSteps = (g: GuideWords): GuideCopy => ({ ...fillPrice(g), happens: GUIDE_HAPPENS });

/** Every guide, in the order the burst was written. */
export const GUIDES: readonly GuideCopy[] = [
  bestFlatPrice,
  zapierAlternative,
  agency,
  lawFirm,
  n8nAlternative,
  consultancy,
  intake,
  planners,
  privateAlternatives,
  whoBuilds,
  cost,
  clientData,
].map(withSteps);

/** The guide at a path, for the route that renders it. Throws so a typo fails the build, not the visitor. */
export function guideAt(path: string): GuideCopy {
  const g = GUIDES.find((x) => x.path === path);
  if (!g) throw new Error(`No guide at ${path}`);
  return g;
}
