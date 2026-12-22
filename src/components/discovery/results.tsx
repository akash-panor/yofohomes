"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import { ListingCard } from "@/components/catalog-cards";
import { fetchNextPage } from "@/lib/catalog-browser";
import { discoveryHref, filtersKey } from "@/lib/catalog-query";
import type { CatalogFirstPage, DiscoveryFilters, ListingCardData } from "@/lib/catalog-types";
import { rememberDiscoveryReturn } from "@/lib/discovery-return";
import { useReveal } from "@/lib/hooks";

export interface DiscoveryResultsProps {
  /** Page one's normalized filters (fromApplied); every continuation request repeats them. */
  filters: DiscoveryFilters;
  /** Page one from the server render. total > 0 (the root renders the empty state itself). */
  page: CatalogFirstPage;
  /** A committed filter or search navigation is in flight: mark busy, dim, pause appends. */
  pending: boolean;
  /** Filters are being edited (a burst or the open sheet): start no new appends, which would be thrown away. */
  paused?: boolean;
}

/** Pages loaded by scrolling before the visitor must press "Load more" (keeps the footer reachable). */
const AUTO_PAGES = 3;

type Problem = "rate_limited" | "unavailable" | "cursor";

/** Everything appended after page one, owned by one page-one identity. */
interface Tail {
  id: string;
  items: ListingCardData[];
  /** The next cursor to request; null = end of results. */
  cursor: string | null;
  /** Cursors already requested; a returned cursor in here ends the list (loop guard). */
  seen: string[];
  /** Pages loaded by the scroll trigger. */
  auto: number;
  /** Index of the first card of the latest batch (reveal stagger). */
  start: number;
  loading: boolean;
  error: Problem | null;
  announce: string;
}

const fresh = (id: string, cursor: string | null): Tail => ({
  id,
  items: [],
  cursor,
  seen: [],
  auto: 0,
  start: 0,
  loading: false,
  error: null,
  announce: "",
});

const homes = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "home" : "homes"}`;

const MESSAGES: Record<Problem, string> = {
  rate_limited: "Too many requests. Please try again shortly.",
  unavailable: "We couldn't load more homes.",
  cursor: "These results changed while you were browsing.",
};

export function DiscoveryResults({
  filters,
  page,
  pending,
  paused = false,
}: DiscoveryResultsProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const key = filtersKey(filters);
  // Page-one identity: a new query, refresh or changed boundary starts a clean tail.
  const identity = `${key}|${page.nextCursor ?? ""}|${page.items.map((i) => i.slug).join(",")}`;
  const [st, setSt] = useState<Tail>(() => fresh(identity, page.nextCursor));
  const tail = st.id === identity ? st : fresh(identity, page.nextCursor);

  const req = useRef<{ ctl: AbortController } | null>(null);
  /** The query already restarted after a rejected cursor: one restart per query, however many pages load after it. */
  const restarted = useRef<string | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const loadRef = useRef<(auto: boolean) => void>(() => {});
  const moreBtn = useRef<HTMLButtonElement>(null);
  const endRef = useRef<HTMLParagraphElement>(null);
  const focusEnd = useRef(false);

  const items = [...page.items, ...tail.items];
  const update = (fn: (t: Tail) => Tail) =>
    setSt((prev) => fn(prev.id === identity ? prev : fresh(identity, page.nextCursor)));

  const load = (auto: boolean) => {
    const cursor = tail.cursor;
    if (!cursor || pending || paused || refreshing || req.current || tail.seen.includes(cursor))
      return;
    const ctl = new AbortController();
    req.current = { ctl };
    update((t) => ({ ...t, loading: true, error: null, auto: auto ? t.auto + 1 : t.auto }));
    fetchNextPage(filters, cursor, ctl.signal).then(
      (res) => {
        if (req.current?.ctl !== ctl) return;
        req.current = null;
        if (res.ok) {
          update((t) => {
            const have = new Set([...page.items, ...t.items].map((i) => i.slug));
            const added = res.data.items.filter((i) => !have.has(i.slug));
            const seen = [...t.seen, cursor];
            const next = res.data.nextCursor;
            const count = page.items.length + t.items.length + added.length;
            return {
              ...t,
              items: [...t.items, ...added],
              cursor: next && !seen.includes(next) ? next : null,
              seen,
              start: page.items.length + t.items.length,
              loading: false,
              error: null,
              announce: added.length
                ? `Loaded ${homes(added.length)}. Showing ${count.toLocaleString("en-IN")} of ${Math.max(page.total, count).toLocaleString("en-IN")}.`
                : "",
            };
          });
        } else if (res.error === "cursor" && restarted.current !== key) {
          // The cursor was rejected: drop every appended page and the rejected cursor,
          // then ask the server for a fresh page one. Even if page one comes back
          // unchanged (same identity), the list restarts from it.
          restarted.current = key;
          update(() => ({
            ...fresh(identity, page.nextCursor),
            announce: "These results changed, so the list started again.",
          }));
          startRefresh(() => router.refresh());
        } else {
          const error: Problem =
            res.error === "cursor" || res.error === "rate_limited" ? res.error : "unavailable";
          update((t) => ({ ...t, loading: false, error }));
        }
      },
      () => {
        // Aborted: whoever aborted already reset the state.
        if (req.current?.ctl === ctl) req.current = null;
      },
    );
  };

  // Abort when the query changes, a navigation starts, or the route hides/unmounts.
  useEffect(
    () => () => {
      if (!req.current) return;
      req.current.ctl.abort();
      req.current = null;
      setSt((prev) => (prev.loading ? { ...prev, loading: false } : prev));
    },
    [identity, pending],
  );

  useEffect(() => {
    loadRef.current = load;
  });

  const canAuto =
    tail.cursor !== null &&
    !tail.loading &&
    !tail.error &&
    !pending &&
    !paused &&
    !refreshing &&
    tail.auto < AUTO_PAGES;
  useEffect(() => {
    const el = sentinel.current;
    if (!canAuto || !el || !("IntersectionObserver" in window)) return;
    // Observing again after every append re-reports a sentinel that stays in view.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) loadRef.current(true);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [canAuto, tail.cursor, identity]);

  useReveal([items.length, identity]);

  // The last page removes the Load more button: keep keyboard focus on the end-of-results line.
  useEffect(() => {
    if (tail.cursor !== null) {
      focusEnd.current = document.activeElement === moreBtn.current;
      return;
    }
    if (focusEnd.current) endRef.current?.focus();
    focusEnd.current = false;
  });

  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    // A link opened in another tab or window leaves this tab where it is.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.("a");
    if (a && a.origin === window.location.origin && a.pathname.startsWith("/properties/")) {
      rememberDiscoveryReturn(a.pathname);
    }
  };

  const busy = tail.loading || refreshing;
  const shown = Math.min(page.total, items.length);

  return (
    <div className={`dr-results${pending ? " is-pending" : ""}`} aria-busy={pending || busy}>
      <div className="dr-grid" onClickCapture={onClickCapture}>
        {items.map((l, i) => (
          <ListingCard
            key={l.slug}
            listing={l}
            live
            style={
              { "--rvd": `${Math.min(Math.max(i - tail.start, 0) * 70, 280)}ms` } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="dr-more">
        {tail.cursor !== null && <div ref={sentinel} className="dr-sentinel" aria-hidden="true" />}
        {tail.cursor === null && (
          <p
            ref={endRef}
            tabIndex={-1}
            className="dr-status dr-end"
          >{`You've seen all ${homes(shown)}`}</p>
        )}
        {tail.cursor !== null && tail.error && (
          <p className="dr-error" role="alert">
            {MESSAGES[tail.error]}
          </p>
        )}
        {tail.cursor !== null && tail.error === "cursor" && (
          <a className="btn ghost" href={discoveryHref(filters)}>
            Start over
          </a>
        )}
        {tail.cursor !== null && tail.error !== "cursor" && (
          <div className="dr-actions">
            {/* One button for Load more and Retry, so keyboard focus survives a failed or finished load. */}
            <button
              type="button"
              className="btn ghost"
              aria-disabled={busy || pending}
              ref={moreBtn}
              onClick={() => {
                if (!busy && !pending) load(false);
              }}
            >
              {tail.error ? "Retry" : "Load more homes"}
            </button>
          </div>
        )}
        {busy && (
          <p className="dr-status">
            <span className="dr-spin" aria-hidden="true" />
            Loading more homes…
          </p>
        )}
        <p className="dr-live" aria-live="polite" role="status">
          {tail.announce}
        </p>
      </div>
    </div>
  );
}
