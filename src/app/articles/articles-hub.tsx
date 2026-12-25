'use client';

import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { WRAP } from '@/app/_landing/site-shell';
import {
  ARTICLES,
  type ArticleEntry,
  type ArticleFilter,
  filterArticles,
  hubHref,
  isTopic,
  SECTION_SIZE,
  shortDate,
  type SortOrder,
  TOPICS,
  topicCounts,
  topicSection,
} from '@/lib/articles';

// The articles hub, modelled on getoffgridai.co/articles: search as you type, Newest / A–Z, topic chips
// with counts, a featured row and one section per topic, with "See all" when it hides some. Every filter lives in the URL
// (?q=, ?topic=, ?sort=), so Back steps out of a topic and a filtered view can be shared. The list and
// the filter rules are pure, in src/lib/articles.ts; this file only draws them.

const COUNTS = topicCounts(ARTICLES);
const topicName = (id: string) => TOPICS.find((t) => t.id === id)?.name ?? '';

function ArticleCard({ a }: Readonly<{ a: ArticleEntry }>) {
  return (
    <Link
      href={a.path}
      className="o-card group flex h-full min-w-0 flex-col p-6 transition-transform hover:-translate-y-0.5"
    >
      <span className="o-small o-muted font-medium">{topicName(a.topic)}</span>
      <span className="o-lead mt-2 font-medium">{a.title}</span>
      <span className="o-read o-muted mt-2 line-clamp-3">{a.answer}</span>
      <span className="o-small o-muted mt-auto flex items-center justify-between gap-4 pt-6">
        <span>
          {shortDate(a.published)} · {a.readMinutes} min read
        </span>
        <ArrowRight
          className="size-4 shrink-0 text-[var(--o-text)] transition-transform group-hover:translate-x-0.5"
          weight="bold"
          aria-hidden
        />
      </span>
    </Link>
  );
}

function CardGrid({ items }: Readonly<{ items: readonly ArticleEntry[] }>) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((a) => (
        <ArticleCard key={a.path} a={a} />
      ))}
    </div>
  );
}

const chip = (on: boolean) =>
  `o-small inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 font-medium transition-colors ${
    on ? 'bg-[var(--o-text)] text-[var(--o-ground)]' : 'bg-[var(--o-inset)] hover:text-[var(--o-text)]'
  }`;

/** The hub in a given state. `go` moves to another state (a URL); `onQuery` follows the search box. */
export function HubView({
  state,
  query,
  onQuery,
  go,
}: Readonly<{
  state: ArticleFilter;
  query: string;
  onQuery: (q: string) => void;
  go: (f: ArticleFilter, replace?: boolean) => void;
}>) {
  const sort: SortOrder = state.sort === 'az' ? 'az' : 'newest';
  const topic = isTopic(state.topic) ? state.topic : null;
  const filtered = useMemo(() => filterArticles(ARTICLES, { query, topic, sort }), [query, topic, sort]);
  const browsing = !query.trim() && !topic;
  // On phones the chips scroll in their own row: bring the chosen one into view so you can see it's on.
  const chipRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = chipRow.current;
    const on = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && on) row.scrollLeft = Math.max(0, on.offsetLeft - row.clientWidth / 2 + on.offsetWidth / 2);
  }, [topic]);
  const featured = filterArticles(
    ARTICLES.filter((a) => a.featured),
    { sort },
  ).slice(0, SECTION_SIZE);

  return (
    <div className={`${WRAP} pb-8 pt-12 lg:pb-12 lg:pt-16`}>
      <h1 className="o-hero">
        Articles. <span className="o-muted">Find your answer.</span>
      </h1>
      <p className="o-lead o-muted mt-4 max-w-[56ch]">
        Pick a topic or search for the busywork you want gone.
      </p>

      {/* Search, full width on phones, with the sort toggle beside it on wider screens. */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search articles</span>
          <MagnifyingGlass
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--o-muted)]"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search articles"
            className="o-body h-12 w-full rounded-xl bg-[var(--o-raised)] pl-12 pr-4 shadow-[var(--o-shadow)] outline-none placeholder:text-[var(--o-muted)] focus-visible:ring-2 focus-visible:ring-[var(--o-text)]"
          />
        </label>
        <div role="group" aria-label="Sort" className="inline-flex shrink-0 self-start rounded-xl bg-[var(--o-inset)] p-1 sm:self-auto">
          {(
            [
              ['newest', 'Newest'],
              ['az', 'A–Z'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={sort === id}
              onClick={() => go({ query, topic, sort: id }, true)}
              className={`o-small min-h-11 min-w-20 rounded-lg px-4 font-medium transition-colors sm:min-h-10 ${
                sort === id ? 'bg-[var(--o-raised)] shadow-[var(--o-shadow)]' : 'o-muted hover:text-[var(--o-text)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic chips: their own scrolling row on phones, wrapping on wider screens. */}
      <div ref={chipRow} className="relative -mx-4 mt-5 min-w-0 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="flex gap-2 pb-1 sm:flex-wrap">
          <button type="button" aria-pressed={!topic} onClick={() => go({ query, sort })} className={chip(!topic)}>
            All topics <span className="opacity-70">{COUNTS.all}</span>
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={topic === t.id}
              onClick={() => go({ query, topic: t.id, sort })}
              className={chip(topic === t.id)}
            >
              {t.name} <span className="opacity-70">{COUNTS[t.id]}</span>
            </button>
          ))}
        </div>
      </div>

      {browsing ? (
        <>
          <section className="mt-12">
            <h2 className="o-small o-muted font-medium">Featured</h2>
            <CardGrid items={featured} />
          </section>
          {TOPICS.map((t) => {
            // A featured card already sits at the top, so its topic section doesn't show it again.
            const items = filterArticles(
              ARTICLES.filter((a) => !a.featured),
              { topic: t.id, sort },
            );
            if (items.length === 0) return null;
            // "See all" only when the section hides some: never "See all 1".
            const { shown, seeAll } = topicSection(items);
            return (
              <section key={t.id} id={t.id} className="mt-14 scroll-mt-20">
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                  <div>
                    <h2 className="o-title">{t.name}</h2>
                    <p className="o-read o-muted mt-1">{t.blurb}</p>
                  </div>
                  {seeAll ? (
                    <Link
                      href={hubHref({ topic: t.id, sort })}
                      className="o-small inline-flex min-h-11 items-center gap-1 font-medium underline-offset-4 hover:underline"
                    >
                      See all {seeAll}
                      <ArrowRight className="size-3.5" weight="bold" aria-hidden />
                    </Link>
                  ) : null}
                </div>
                <CardGrid items={shown} />
              </section>
            );
          })}
        </>
      ) : (
        <section className="mt-10" aria-live="polite">
          <h2 className="o-title">
            {topic ? topicName(topic) : 'Results'}{' '}
            <span className="o-body o-muted font-normal">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </span>
          </h2>
          {filtered.length > 0 ? (
            <CardGrid items={filtered} />
          ) : (
            <div className="o-card mt-6 p-6">
              <p className="o-body">No articles match. Try another word or clear the filters.</p>
              <button
                type="button"
                onClick={() => go({ sort })}
                className="o-inset o-small mt-4 inline-flex min-h-11 items-center px-4 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

/** The live hub: reads its state from the URL and writes every change back to it. */
export function ArticlesHub() {
  const params = useSearchParams();
  const router = useRouter();
  const urlQuery = params.get('q') ?? '';
  const state: ArticleFilter = {
    query: urlQuery,
    topic: params.get('topic'),
    sort: params.get('sort') === 'az' ? 'az' : 'newest',
  };
  // The box follows typing at once; the URL follows a beat later, replacing (not stacking) history.
  // Only a URL change we didn't write (Back, a "See all" link) resets the box, so fast typing is never
  // overwritten by its own slightly older copy coming back from the address bar.
  const [query, setQuery] = useState(urlQuery);
  const written = useRef(urlQuery);
  useEffect(() => {
    if (urlQuery !== written.current) {
      written.current = urlQuery;
      setQuery(urlQuery);
    }
  }, [urlQuery]);
  useEffect(() => {
    if (query === written.current) return;
    const t = setTimeout(() => {
      written.current = query;
      router.replace(hubHref({ ...state, query }), { scroll: false });
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const go = (f: ArticleFilter, replace = false) => {
    written.current = f.query ?? '';
    setQuery(written.current);
    const href = hubHref(f);
    if (replace) router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  };

  return <HubView state={state} query={query} onQuery={setQuery} go={go} />;
}

/** What the server sends before the URL is read: the hub at rest, every article linked. */
export function ArticlesHubAtRest() {
  return <HubView state={{}} query="" onQuery={() => {}} go={() => {}} />;
}
