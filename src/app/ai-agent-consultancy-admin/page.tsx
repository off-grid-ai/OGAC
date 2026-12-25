import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { CONSULTANCY_GUIDE } from '@/lib/guides/ai-agent-consultancy-admin';

// A guide: its words live in src/lib/guides/ai-agent-consultancy-admin.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(CONSULTANCY_GUIDE);

export default function Page() {
  return <GuidePage c={CONSULTANCY_GUIDE} />;
}
