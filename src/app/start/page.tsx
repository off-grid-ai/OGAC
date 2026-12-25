import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { WRAP } from '@/app/_landing/site-shell';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { OwnerPage } from '@/components/OwnerPage';
import { OG_IMAGE, absoluteUrl } from '@/lib/site-meta';
import { START } from '@/lib/start-copy';

// /start: one screen, one action. The owner reads the promise, the offer and the price, and books the
// 14 days. No nav and no footer links to wander off to; the logo is the only way back. The button is the
// shared booking dialog, tagged "start", so book_call_clicked and call_booked keep working, and the
// dialog passes the visit's utm_* parameters on to the calendar.

const c = START;
const canonical = absoluteUrl(c.path);
const images = [{ ...OG_IMAGE, alt: c.meta.title }];

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical },
  openGraph: { title: c.meta.title, description: c.meta.description, url: canonical, siteName: 'Off Grid AI', type: 'website', images },
  twitter: { card: 'summary_large_image', title: c.meta.title, description: c.meta.description, images },
};

export default function StartPage() {
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <div className="flex min-h-dvh flex-col">
        <header className={`${WRAP} flex h-16 shrink-0 items-center`}>
          <Link href="/" className="flex min-h-11 items-center gap-2">
            <Image src="/logo.png" alt="" width={24} height={24} priority />
            <span className="o-small font-medium">OGAC</span>
          </Link>
        </header>

        <main className={`${WRAP} flex flex-1 flex-col items-center justify-center pb-16 text-center`}>
          <p className="o-read o-muted">{c.forWho}</p>
          <h1 className="o-hero mt-4 max-w-[14ch]">{c.headline}</h1>
          <OfferViewed position="hero" className="mt-8 flex w-full flex-col items-center">
            <p className="o-lead max-w-[44ch]">{c.offer}</p>
            <div className="mt-8 w-full sm:w-auto">
              <BookCallDialog
                label={c.cta}
                variant="default"
                size="lg"
                className="w-full sm:w-auto sm:min-w-56"
                autoOpenParam="book"
                track="start"
              />
            </div>
            <p className="o-read o-muted mt-4 max-w-[44ch]">{c.next}</p>
            <p className="o-read o-muted mt-2 max-w-[44ch]">{c.privacy}</p>
          </OfferViewed>
        </main>
      </div>
    </OwnerPage>
  );
}
