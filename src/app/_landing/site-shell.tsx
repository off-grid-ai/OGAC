import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { NavBookCall } from '@/app/_landing/nav-book-call';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LANDING } from '@/lib/landing-copy';
import { PAGE_CTA_CLASS } from '@/lib/one-primary';

// The pieces every owner-facing public page shares: the sticky header with its one Book a call, the
// section rhythm, the section heading and the footer. The home page and each article page render these
// inside OwnerPage, so a change to the header or a section's rhythm lands everywhere at once.
//
// The system (ui-balance, 25 Dec 2026): a 12-column grid inside a 1280px frame, gutters of 16 (phone),
// 24 (tablet) and 32 (desktop); spacing from 4 8 12 16 24 32 48 64 96; type from 12 14 16 20 28 40
// (classes o-label, o-small, o-body, o-lead, o-title, o-display in globals.css); one raised surface
// (o-card) and one inset tone (o-inset); emerald only on Book a call.

export const WRAP = 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8';

/** Every Book a call inside the page carries this, so the header's one knows when to step back. */
export const PAGE_CTA = `${PAGE_CTA_CLASS} w-full sm:w-auto`;

export function SiteNav({
  links,
}: Readonly<{ links: ReadonlyArray<{ label: string; href: string }> }>) {
  return (
    <header className="og-site-header sticky top-0 z-30">
      <div className={`${WRAP} flex h-16 items-center justify-between gap-4`}>
        <Link href="/" className="flex min-h-11 min-w-0 shrink items-center gap-2">
          <Image src="/logo.png" alt="" width={24} height={24} priority />
          <span className="o-small truncate font-medium">{LANDING.product}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="o-small o-muted transition-colors hover:text-[var(--o-text)]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <NavBookCall />
        </div>
      </div>
    </header>
  );
}

// `tint` is accepted for pages written before the owner layer and ignored: the ground is one continuous
// surface, so sections are separated by space, never by bands or rules.
export function Section({
  id,
  children,
}: Readonly<{ id?: string; tint?: boolean; children: ReactNode }>) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className={`${WRAP} py-8 lg:py-12`}>{children}</div>
    </section>
  );
}

export function Heading({ children, intro }: Readonly<{ children: ReactNode; intro?: string }>) {
  return (
    <div>
      <h2 className="o-title max-w-[24ch]">{children}</h2>
      {intro ? <p className="o-body o-muted mt-4 max-w-[60ch]">{intro}</p> : null}
    </div>
  );
}

export function SiteFooter({
  links = [],
}: Readonly<{ links?: ReadonlyArray<{ label: string; href: string }> }>) {
  const c = LANDING.footer;
  return (
    <footer>
      <div
        className={`${WRAP} o-read o-muted flex flex-col gap-4 pb-24 pt-12 sm:flex-row sm:pb-12 sm:items-center sm:justify-between`}
      >
        <span>
          {c.legal[0]} · {c.legal[1]}
        </span>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center underline-offset-4 sm:min-h-0 hover:text-[var(--o-text)] hover:underline"
            >
              {l.label}
            </Link>
          ))}
          <span>{c.companyDescription}</span>
        </div>
      </div>
    </footer>
  );
}
