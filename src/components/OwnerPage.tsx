import type { ReactNode } from 'react';

// The root of every owner-facing marketing page (home, flat price, comparisons). It scopes the owner
// design layer in globals.css ([data-og-owner]): one flat ground with no living field, depth from one
// tone step and one soft shadow, the six-step type scale, and emerald only on Book a call. Other public
// pages (features, architecture, handbook) keep PublicPage and the website's depth layer.
export function OwnerPage({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div data-og-owner="" className="min-h-dvh">
      {children}
    </div>
  );
}
