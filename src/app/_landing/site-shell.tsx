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

/** The articles hub, linked from the header of every owner page (the footer lists it under Start). */
export const ARTICLES_LINK = { label: 'Articles', href: '/articles' } as const;

/** What OGAC does, in the owner's words, linked from the header beside Articles. */
export const FEATURES_LINK = { label: 'What it does', href: '/features' } as const;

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
          <Link
            href={FEATURES_LINK.href}
            className="o-small o-muted transition-colors hover:text-[var(--o-text)]"
          >
            {FEATURES_LINK.label}
          </Link>
          <Link
            href={ARTICLES_LINK.href}
            className="o-small o-muted transition-colors hover:text-[var(--o-text)]"
          >
            {ARTICLES_LINK.label}
          </Link>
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
  tint,
  children,
}: Readonly<{ id?: string; tint?: boolean; children: ReactNode }>) {
  return (
    <section id={id} className={`scroll-mt-16 ${tint ? 'o-band my-8 lg:my-12' : ''}`}>
      <div className={`${WRAP} ${tint ? 'py-8 md:py-12 lg:py-24' : 'py-8 lg:py-12'}`}>
        {children}
      </div>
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

export function SiteFooter() {
  const c = LANDING.footer;
  return (
    <footer>
      <div className={`${WRAP} o-read o-muted grid gap-8 pb-24 pt-12 sm:pb-12 md:grid-cols-12`}>
        <div className="md:col-span-6">
          <span className="flex items-center gap-2 text-[var(--o-text)]">
            <Image src="/logo.png" alt="" width={20} height={20} />
            <span className="font-medium">{LANDING.product}</span>
          </span>
          <p className="mt-2 max-w-[36ch]">{c.companyDescription}</p>
          <p className="mt-6">
            {c.legal[0]} · {c.legal[1]}
          </p>
        </div>
        {LANDING.footerGroups.map((g) => (
          <nav key={g} aria-label={g} className="md:col-span-3">
            <p className="font-medium text-[var(--o-text)]">{g}</p>
            <ul className="mt-2 grid">
              {LANDING.footerLinks
                .filter((l) => l.group === g)
                .map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[var(--o-text)] hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              {g === 'Start' ? (
                <li>
                  <a
                    href={LANDING.links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[var(--o-text)] hover:underline"
                  >
                    {LANDING.price.selfInstall.name} on GitHub
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
