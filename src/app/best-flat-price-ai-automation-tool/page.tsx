import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { BEST_FLAT_PRICE } from '@/lib/guides/best-flat-price-ai-automation-tool';

// A guide: its words live in src/lib/guides/best-flat-price-ai-automation-tool.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(BEST_FLAT_PRICE);

export default function Page() {
  return <GuidePage c={BEST_FLAT_PRICE} />;
}
