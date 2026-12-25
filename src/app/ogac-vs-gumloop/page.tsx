import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { VsPage } from '@/app/_landing/vs-page';
import { VS_GUMLOOP } from '@/lib/vs-gumloop-copy';

// "OGAC vs Gumloop": a comparison page for owners already shopping Gumloop. Copy in src/lib/vs-gumloop-copy.ts, layout in
// src/app/_landing/vs-page.tsx (shared by every comparison page but Lindy's).

export const metadata: Metadata = articleMetadata(VS_GUMLOOP);

export default function Page() {
  return <VsPage c={VS_GUMLOOP} />;
}
