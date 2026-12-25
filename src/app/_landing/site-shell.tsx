import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BlurFade } from '@/components/ui/blur-fade';
import { Button } from '@/components/ui/button';
import { LANDING } from '@/lib/landing-copy';

// The pieces every owner-facing public page shares: the sticky header with its one Book a call, the
// full-width section band, the section heading and the footer. The home page and each article page
// render these, so a change to the header or a section's rhythm lands everywhere at once.

export const WRAP = 'mx-auto w-full max-w-[100rem] px-4 sm:px-6';

export function SiteNav({ links }: Readonly<{ links: ReadonlyArray<{ label: string; href: string }> }>) {
  return (
    <header className="og-site-header sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className={`${WRAP} flex h-14 items-center justify-between gap-2`}>
        <Link href="/" className="flex min-w-0 shrink items-center gap-2">
          <Image src="/logo.png" alt="" width={24} height={24} priority />
          <span className="truncate text-sm font-medium text-foreground">{LANDING.product}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((n) => (
            <Button key={n.href} asChild variant="ghost" size="sm">
              <a href={n.href}>{n.label}</a>
            </Button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <ThemeToggle />
          <BookCallDialog label={LANDING.cta} variant="default" size="sm" className="" track="nav" />
        </div>
      </div>
    </header>
  );
}

export function Section({
  id,
  tint,
  children,
}: Readonly<{ id?: string; tint?: boolean; children: ReactNode }>) {
  return (
    <section id={id} className={`relative scroll-mt-14 border-b border-border ${tint ? 'bg-card/40' : ''}`}>
      <div className={`${WRAP} py-16 sm:py-24`}>{children}</div>
    </section>
  );
}

export function Heading({ children, intro }: Readonly<{ children: ReactNode; intro?: string }>) {
  return (
    <BlurFade inView>
      <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
        {children}
      </h2>
      {intro ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
      ) : null}
    </BlurFade>
  );
}

export function SiteFooter({ links = [] }: Readonly<{ links?: ReadonlyArray<{ label: string; href: string }> }>) {
  const c = LANDING.footer;
  return (
    <footer className="bg-background">
      <div className={`${WRAP} flex flex-col items-center justify-between gap-3 py-8 text-xs text-muted-foreground sm:flex-row`}>
        <span>
          {c.legal[0]} · {c.legal[1]}
        </span>
        {links.length > 0 ? (
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="underline-offset-4 hover:text-foreground hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        ) : null}
        <span>{c.companyDescription}</span>
      </div>
    </footer>
  );
}
