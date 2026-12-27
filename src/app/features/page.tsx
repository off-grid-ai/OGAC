import { guideRoute } from '@/app/_landing/guide-page';

// Words: src/lib/guides/features.json. Layout: src/app/_landing/guide-page.tsx. What OGAC does, in the owner's
// words (docs/POSITIONING.md). The older layer-by-layer capability page lives on the on-prem host's handbook.
const { metadata, Page } = guideRoute('/features');
export { metadata };
export default Page;
