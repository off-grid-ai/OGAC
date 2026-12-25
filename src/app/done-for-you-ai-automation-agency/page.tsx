import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { AGENCY_GUIDE } from '@/lib/guides/done-for-you-ai-automation-agency';

// A guide: its words live in src/lib/guides/done-for-you-ai-automation-agency.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(AGENCY_GUIDE);

export default function Page() {
  return <GuidePage c={AGENCY_GUIDE} />;
}
