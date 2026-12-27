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
import bFreeZapierAlternatives from './free-zapier-alternatives.json' with { type: 'json' };
import bZapierAlternativeOwnServer from './zapier-alternative-own-server.json' with { type: 'json' };
import bZapierAlternativesReddit from './zapier-alternatives-reddit.json' with { type: 'json' };
import bZapierAlternativeLifetimeDeal from './zapier-alternative-lifetime-deal.json' with { type: 'json' };
import bZapierVsMakeSmallBusiness from './zapier-vs-make-small-business.json' with { type: 'json' };
import bZapierVsN8nSmallBusiness from './zapier-vs-n8n-small-business.json' with { type: 'json' };
import bZapierTooExpensive from './zapier-too-expensive.json' with { type: 'json' };
import bZapierAgentsPricing from './zapier-agents-pricing.json' with { type: 'json' };
import bZapierPricingPlansSmallBusiness from './zapier-pricing-plans-small-business.json' with { type: 'json' };
import bZapierKeepsBreaking from './zapier-keeps-breaking.json' with { type: 'json' };
import bLindyAlternatives from './lindy-alternatives.json' with { type: 'json' };
import bFreeLindyAlternatives from './free-lindy-alternatives.json' with { type: 'json' };
import bLindyAiPricing from './lindy-ai-pricing.json' with { type: 'json' };
import bGumloopAlternatives from './gumloop-alternatives.json' with { type: 'json' };
import bGumloopFreeAlternative from './gumloop-free-alternative.json' with { type: 'json' };
import bMakeAlternatives from './make-alternatives.json' with { type: 'json' };
import bFreeMakeAlternatives from './free-make-alternatives.json' with { type: 'json' };
import bRelevanceAiAlternatives from './relevance-ai-alternatives.json' with { type: 'json' };
import bZapierExamplesSmallBusiness from './zapier-examples-small-business.json' with { type: 'json' };
import bOwnServerVsHostedAutomation from './own-server-vs-hosted-automation.json' with { type: 'json' };
import bN8nAlternativesOpenSource from './n8n-alternatives-open-source.json' with { type: 'json' };
import bFreeN8nAlternative from './free-n8n-alternative.json' with { type: 'json' };
import bN8nAlternativesReddit from './n8n-alternatives-reddit.json' with { type: 'json' };
import bN8nAlternativeByGoogle from './n8n-alternative-by-google.json' with { type: 'json' };
import bN8nHostingCost from './n8n-hosting-cost.json' with { type: 'json' };
import bN8nHostingRequirements from './n8n-hosting-requirements.json' with { type: 'json' };
import bN8nHostingerVsManaged from './n8n-hostinger-vs-managed.json' with { type: 'json' };
import bPrivateAiForCompanies from './private-ai-for-companies.json' with { type: 'json' };
import bPrivateServerForAi from './private-server-for-ai.json' with { type: 'json' };
import bIsChatgptSafeForClientData from './is-chatgpt-safe-for-client-data.json' with { type: 'json' };
import bAiAutomationForSmallBusiness from './ai-automation-for-small-business.json' with { type: 'json' };
import bAiAutomationSmallBusinessReddit from './ai-automation-small-business-reddit.json' with { type: 'json' };
import bAiAutomationServicesSmallBusiness from './ai-automation-services-small-business.json' with { type: 'json' };
import bAiAutomationEverydayWorkSmallBusiness from './ai-automation-everyday-work-small-business.json' with { type: 'json' };
import bAiAutomationToolsSmallBusiness from './ai-automation-tools-small-business.json' with { type: 'json' };
import bAiMarketingAutomationSmallBusiness from './ai-marketing-automation-small-business.json' with { type: 'json' };
import bWhatIsAiAutomation from './what-is-ai-automation.json' with { type: 'json' };
import bAiAutomationAgencyCost from './ai-automation-agency-cost.json' with { type: 'json' };
import bAiAutomationVsLaborCosts from './ai-automation-vs-labor-costs.json' with { type: 'json' };
import bAiAutomationWithoutCoding from './ai-automation-without-coding.json' with { type: 'json' };
import bAiAgentsForSmallBusiness from './ai-agents-for-small-business.json' with { type: 'json' };
import bBestAiAgentsSmallBusiness from './best-ai-agents-small-business.json' with { type: 'json' };
import bAiVoiceAgentsSmallBusiness from './ai-voice-agents-small-business.json' with { type: 'json' };
import bBuildingAiAgentsSmallBusiness from './building-ai-agents-small-business.json' with { type: 'json' };
import bAutomateCustomerSupportAi from './automate-customer-support-ai.json' with { type: 'json' };
import bAutomatedPatientIntake from './automated-patient-intake.json' with { type: 'json' };
import bAiAssistantForAdminWork from './ai-assistant-for-admin-work.json' with { type: 'json' };
import bVirtualAssistantVsAiAdmin from './virtual-assistant-vs-ai-admin.json' with { type: 'json' };
import bHireSomeoneToAutomateBusiness from './hire-someone-to-automate-business.json' with { type: 'json' };
import bAiAutomationAgencyNearMe from './ai-automation-agency-near-me.json' with { type: 'json' };
import bAutomateInvoiceProcessingAi from './automate-invoice-processing-ai.json' with { type: 'json' };
import bHowToAutomateInvoicing from './how-to-automate-invoicing.json' with { type: 'json' };
import bAutomateInvoicesQuickbooks from './automate-invoices-quickbooks.json' with { type: 'json' };
import bAiForAccountingFirms from './ai-for-accounting-firms.json' with { type: 'json' };
import bAiForInsuranceBrokers from './ai-for-insurance-brokers.json' with { type: 'json' };
import bBestAiToolsInsuranceBrokers from './best-ai-tools-insurance-brokers.json' with { type: 'json' };
import bClaudeAiForInsuranceBrokers from './claude-ai-for-insurance-brokers.json' with { type: 'json' };
import bAiForCommercialInsuranceBrokers from './ai-for-commercial-insurance-brokers.json' with { type: 'json' };
import bAiForHealthInsuranceBrokers from './ai-for-health-insurance-brokers.json' with { type: 'json' };
import bAiAutomationAgencyReddit from './ai-automation-agency-reddit.json' with { type: 'json' };
import bAiForConsultants from './ai-for-consultants.json' with { type: 'json' };
import bBestAiToolsForConsultants from './best-ai-tools-for-consultants.json' with { type: 'json' };
import bAiForManagementConsultants from './ai-for-management-consultants.json' with { type: 'json' };
import bAiConsultantsForSmallBusiness from './ai-consultants-for-small-business.json' with { type: 'json' };
import bAiAutomationConsultant from './ai-automation-consultant.json' with { type: 'json' };
import bAiAutomationAgencyForSmallBusiness from './ai-automation-agency-for-small-business.json' with { type: 'json' };
import features from './features.json' with { type: 'json' };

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
  bFreeZapierAlternatives,
  bZapierAlternativeOwnServer,
  bZapierAlternativesReddit,
  bZapierAlternativeLifetimeDeal,
  bZapierVsMakeSmallBusiness,
  bZapierVsN8nSmallBusiness,
  bZapierTooExpensive,
  bZapierAgentsPricing,
  bZapierPricingPlansSmallBusiness,
  bZapierKeepsBreaking,
  bLindyAlternatives,
  bFreeLindyAlternatives,
  bLindyAiPricing,
  bGumloopAlternatives,
  bGumloopFreeAlternative,
  bMakeAlternatives,
  bFreeMakeAlternatives,
  bRelevanceAiAlternatives,
  bZapierExamplesSmallBusiness,
  bOwnServerVsHostedAutomation,
  bN8nAlternativesOpenSource,
  bFreeN8nAlternative,
  bN8nAlternativesReddit,
  bN8nAlternativeByGoogle,
  bN8nHostingCost,
  bN8nHostingRequirements,
  bN8nHostingerVsManaged,
  bPrivateAiForCompanies,
  bPrivateServerForAi,
  bIsChatgptSafeForClientData,
  bAiAutomationForSmallBusiness,
  bAiAutomationSmallBusinessReddit,
  bAiAutomationServicesSmallBusiness,
  bAiAutomationEverydayWorkSmallBusiness,
  bAiAutomationToolsSmallBusiness,
  bAiMarketingAutomationSmallBusiness,
  bWhatIsAiAutomation,
  bAiAutomationAgencyCost,
  bAiAutomationVsLaborCosts,
  bAiAutomationWithoutCoding,
  bAiAgentsForSmallBusiness,
  bBestAiAgentsSmallBusiness,
  bAiVoiceAgentsSmallBusiness,
  bBuildingAiAgentsSmallBusiness,
  bAutomateCustomerSupportAi,
  bAutomatedPatientIntake,
  bAiAssistantForAdminWork,
  bVirtualAssistantVsAiAdmin,
  bHireSomeoneToAutomateBusiness,
  bAiAutomationAgencyNearMe,
  bAutomateInvoiceProcessingAi,
  bHowToAutomateInvoicing,
  bAutomateInvoicesQuickbooks,
  bAiForAccountingFirms,
  bAiForInsuranceBrokers,
  bBestAiToolsInsuranceBrokers,
  bClaudeAiForInsuranceBrokers,
  bAiForCommercialInsuranceBrokers,
  bAiForHealthInsuranceBrokers,
  bAiAutomationAgencyReddit,
  bAiForConsultants,
  bBestAiToolsForConsultants,
  bAiForManagementConsultants,
  bAiConsultantsForSmallBusiness,
  bAiAutomationConsultant,
  bAiAutomationAgencyForSmallBusiness,
  features,
].map(withSteps);

/** The guide at a path, for the route that renders it. Throws so a typo fails the build, not the visitor. */
export function guideAt(path: string): GuideCopy {
  const g = GUIDES.find((x) => x.path === path);
  if (!g) throw new Error(`No guide at ${path}`);
  return g;
}
