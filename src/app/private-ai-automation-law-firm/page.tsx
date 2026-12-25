import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { LAW_FIRM_GUIDE } from '@/lib/guides/private-ai-automation-law-firm';

// A guide: its words live in src/lib/guides/private-ai-automation-law-firm.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(LAW_FIRM_GUIDE);

export default function Page() {
  return <GuidePage c={LAW_FIRM_GUIDE} />;
}
