// ─── Every guide, in one list ────────────────────────────────────────────────────────────────────────
//
// The routes, the articles hub (src/lib/articles.ts), the sitemap and test/guides.test.ts all read this
// list, so a guide added here is rendered, listed, indexed and tested in one step.

import type { GuideCopy } from '../guide-copy';
import { CONSULTANCY_GUIDE } from './ai-agent-consultancy-admin';
import { PLANNERS_GUIDE } from './ai-automation-financial-planners-brokers';
import { INTAKE_GUIDE } from './automate-client-intake-ai';
import { BEST_FLAT_PRICE } from './best-flat-price-ai-automation-tool';
import { AGENCY_GUIDE } from './done-for-you-ai-automation-agency';
import { N8N_ALT } from './n8n-alternative-managed';
import { LAW_FIRM_GUIDE } from './private-ai-automation-law-firm';
import { ZAPIER_ALT } from './zapier-alternative-done-for-you';

export const GUIDES: readonly GuideCopy[] = [
  BEST_FLAT_PRICE,
  ZAPIER_ALT,
  AGENCY_GUIDE,
  LAW_FIRM_GUIDE,
  N8N_ALT,
  CONSULTANCY_GUIDE,
  INTAKE_GUIDE,
  PLANNERS_GUIDE,
];

/** The guide at a path, for the route that renders it. Throws so a typo fails the build, not the visitor. */
export function guideAt(path: string): GuideCopy {
  const g = GUIDES.find((x) => x.path === path);
  if (!g) throw new Error(`No guide at ${path}`);
  return g;
}
