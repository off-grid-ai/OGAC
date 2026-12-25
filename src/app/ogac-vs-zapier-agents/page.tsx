import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { VsPage } from '@/app/_landing/vs-page';
import { VS_ZAPIER_AGENTS } from '@/lib/vs-zapier-agents-copy';

// "OGAC vs Zapier Agents": a comparison page for owners already shopping Zapier Agents. Copy in src/lib/vs-zapier-agents-copy.ts, layout in
// src/app/_landing/vs-page.tsx (shared by every comparison page but Lindy's).

export const metadata: Metadata = articleMetadata(VS_ZAPIER_AGENTS);

export default function Page() {
  return <VsPage c={VS_ZAPIER_AGENTS} />;
}
