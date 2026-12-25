import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { GuidePage } from '@/app/_landing/guide-page';
import { N8N_ALT } from '@/lib/guides/n8n-alternative-managed';

// A guide: its words live in src/lib/guides/n8n-alternative-managed.ts, its layout in src/app/_landing/guide-page.tsx.
export const metadata: Metadata = articleMetadata(N8N_ALT);

export default function Page() {
  return <GuidePage c={N8N_ALT} />;
}
