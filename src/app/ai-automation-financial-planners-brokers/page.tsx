import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { PLANNERS_GUIDE } from '@/lib/guides/ai-automation-financial-planners-brokers';

// A guide: its words live in src/lib/guides/ai-automation-financial-planners-brokers.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(PLANNERS_GUIDE);

export default function Page() {
  return <GuidePage c={PLANNERS_GUIDE} />;
}
