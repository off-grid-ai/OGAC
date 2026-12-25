import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { INTAKE_GUIDE } from '@/lib/guides/automate-client-intake-ai';

// A guide: its words live in src/lib/guides/automate-client-intake-ai.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(INTAKE_GUIDE);

export default function Page() {
  return <GuidePage c={INTAKE_GUIDE} />;
}
