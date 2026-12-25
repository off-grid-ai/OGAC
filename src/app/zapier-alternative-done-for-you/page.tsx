import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { ZAPIER_ALT } from '@/lib/guides/zapier-alternative-done-for-you';

// A guide: its words live in src/lib/guides/zapier-alternative-done-for-you.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(ZAPIER_ALT);

export default function Page() {
  return <GuidePage c={ZAPIER_ALT} />;
}
