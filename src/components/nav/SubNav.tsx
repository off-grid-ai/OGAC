import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Shared band wrapper for every scoped secondary-nav (Workspace / Build / Data / Insights /
// Governance). The secondary-nav strip is its own zone — a distinct, on-brand surface band that
// separates it from both the top page header and the content below — so it reads as a deliberate
// navigation plane instead of blending into the page.
//
// Styling lives here ONCE so the five tab strips can't drift. Each nav passes its <nav>…tabs as
// children; this component owns the band: the secondary surface tint (`bg-muted/40` → the tiered
// `--og-surface-light` token, one step off the page background in both themes), a bottom border,
// and comfortable padding. A negative horizontal margin equal to the console <main> padding (p-6)
// plus matching inner padding lets the band bleed to the content edges so it reads as a full-width
// strip, while the tabs stay aligned with the page content below. The active-tab emerald treatment
// stays on the tabs themselves.
export function SubNav({ children, className }: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div
      className={cn(
        // A faint emerald wash (the Off Grid AI accent) makes the strip read clearly as its own nav
        // zone — plain `bg-muted` gray (#f1f2f4, ~6% off white) was too subtle to notice. The
        // primary-tinted bottom border brackets the band. Bleeds to the console <main> edges.
        '-mx-4 -mt-4 border-b border-primary/20 bg-primary/[0.07] px-4 py-3 md:-mx-6 md:-mt-6 md:px-6',
        className,
      )}
    >
      {children}
    </div>
  );
}
