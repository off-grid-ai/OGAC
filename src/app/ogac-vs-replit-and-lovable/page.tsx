import type { Metadata } from 'next';
import { articleMetadata } from '@/app/_landing/article-parts';
import { VsPage } from '@/app/_landing/vs-page';
import { VS_REPLIT_LOVABLE } from '@/lib/vs-replit-lovable-copy';

// "OGAC vs Replit and Lovable": a comparison page for owners already shopping Replit or Lovable for internal tools. Copy in src/lib/vs-replit-lovable-copy.ts, layout in
// src/app/_landing/vs-page.tsx (shared by every comparison page but Lindy's).

export const metadata: Metadata = articleMetadata(VS_REPLIT_LOVABLE);

export default function Page() {
  return <VsPage c={VS_REPLIT_LOVABLE} />;
}
