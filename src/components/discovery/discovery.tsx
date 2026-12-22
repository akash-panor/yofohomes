"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Icon } from "@/components/icons";
import {
  DISCOVERY_CITY,
  DISCOVERY_PATH,
  discoveryHref,
  filtersKey,
  normalizeFilters,
} from "@/lib/catalog-query";
import type { CatalogFacets, DiscoveryFilters, DiscoveryInitial } from "@/lib/catalog-types";
import { rupees } from "@/lib/format";
import { WHATSAPP_ENQUIRY_URL } from "@/lib/site";
import {
  FORM_ID,
  FilterFields,
  PRICE_KEYS,
  availabilityLabel,
  bhkLabel,
  floorLabel,
  localityName,
  priceTextOf,
  validatePrices,
  type PriceKey,
  type PriceText,
} from "./filter-fields";
import { FilterSheet } from "./filter-sheet";
import { DiscoveryResults } from "./results";

const EMPTY: DiscoveryFilters = {};
const BURST_MS = 300;
/** Clearance under the fixed site header when bringing the results back into view. */
const HEADER_OFFSET = 88;

/** What a submission commits: the search text, the price fields, or both (the no-JS button). */
type Intent = "search" | "prices" | "all";

type Inflight = { target: DiscoveryFilters; keys: string[] };
type Chip = { id: string; label: string; next: DiscoveryFilters; edit?: "q" | PriceKey };

const homes = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "home" : "homes"}`;

export function Discovery({ initial }: { initial: DiscoveryInitial }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const committed = initial.filters ?? EMPTY;
  const key = filtersKey(committed);
  const facets: CatalogFacets | null = initial.status === "ok" ? initial.page : null;

  // The URL owns committed filters. `draft` holds discrete choices made since the
  // last navigation, `inflight` the navigation we requested (every target we
  // pushed, newest last) and `search`/`prices` hold unsubmitted text.
  const [draft, setDraft] = useState<DiscoveryFilters | null>(null);
  const [inflight, setInflight] = useState<Inflight | null>(null);
  const [search, setSearch] = useState<string | null>(null);
  const [prices, setPrices] = useState<Partial<PriceText>>({});
  const [showPriceErrors, setShowPriceErrors] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [seenKey, setSeenKey] = useState(key);

  // Reconcile with the committed props (adjusting state while rendering). A
  // committed query we pushed is expected: keep the draft, so a click made during
  // a slow navigation survives. Anything else (Back, Forward, a link) wins and
  // drops every local edit. A navigation that is no longer pending is over.
  if (key !== seenKey) {
    setSeenKey(key);
    if (!inflight?.keys.includes(key)) {
      setDraft(null);
      setInflight(null);
      setSearch(null);
      setPrices({});
      setShowPriceErrors(false);
    } else if (filtersKey(inflight.target) === key) setInflight(null);
  } else if (inflight && !isPending) setInflight(null);

  const view = draft ?? inflight?.target ?? committed;
  const priceText = priceTextOf(view, prices);
  const priceErrors = showPriceErrors ? validatePrices(priceText, view).errors : {};

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  /** The query whose arrival should bring the results back into view (set by our own navigations only). */
  const scrollFor = useRef<string | null>(null);
  const searchId = useId();

  /** One committed change = one navigation. Supersedes any pending burst. */
  const navigate = (next: DiscoveryFilters) => {
    clearTimeout(timer.current);
    setDraft(null);
    const n = normalizeFilters(next);
    const nk = filtersKey(n);
    if (nk === (inflight ? filtersKey(inflight.target) : key)) return;
    setInflight({ target: n, keys: [...(inflight?.keys ?? []), nk] });
    scrollFor.current = nk;
    startTransition(() => router.push(discoveryHref(n), { scroll: false }));
  };

  // When results we asked for land and their top has scrolled out of view, bring it
  // back, so a filter change never leaves the visitor midway down the new list.
  // Back and Forward never set `scrollFor`: the browser restores their position.
  useEffect(() => {
    if (scrollFor.current !== key) return;
    scrollFor.current = null;
    const top = sectionRef.current?.getBoundingClientRect().top;
    if (top === undefined || top >= HEADER_OFFSET) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + top - HEADER_OFFSET,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [key]);

  // The burst timer fires later, so it reads the newest render's values.
  const latest = useRef({ draft, navigate });
  useLayoutEffect(() => {
    latest.current = { draft, navigate };
  });
  // Cancel the burst and reset transient UI on unmount and when Activity hides the page.
  useLayoutEffect(
    () => () => {
      clearTimeout(timer.current);
      setDraft(null);
      setInflight(null);
      setSheetOpen(false);
    },
    [],
  );

  const change = (next: DiscoveryFilters) => {
    setDraft(normalizeFilters(next));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const l = latest.current;
      if (l.draft) l.navigate(l.draft);
    }, BURST_MS);
  };

  // Search and prices commit separately: Search never sends half-typed prices (or
  // fails on them), and Apply prices never sends half-typed search text.
  const commit = (intent: Intent) => {
    const q = intent === "prices" ? view.q : (search ?? view.q);
    if (intent === "search") return navigate({ ...view, q });
    const { values, errors } = validatePrices(priceText, view);
    if (Object.keys(errors).length) {
      setShowPriceErrors(true);
      const bad = PRICE_KEYS.find((k) => errors[k]);
      if (bad) document.getElementById(`dc-${bad}`)?.focus();
      return;
    }
    setShowPriceErrors(false);
    navigate({ ...view, ...values, q });
  };

  // Buttons carry their intent. Enter in a field is handled by the field itself
  // (below): the form's implicit submission would report its first button instead.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const intent = ((e.nativeEvent as SubmitEvent).submitter as HTMLElement | null)?.dataset.intent;
    commit(intent === "search" || intent === "prices" ? intent : "all");
  };

  const isEnter = (e: KeyboardEvent) => e.key === "Enter" && !e.nativeEvent.isComposing;
  const onSidebarKey = (e: KeyboardEvent<HTMLElement>) => {
    const t = e.target as HTMLElement;
    if (!isEnter(e) || t.tagName !== "INPUT") return;
    e.preventDefault();
    // Checkboxes and radios apply themselves; Enter in a price field applies the prices.
    if ((t as HTMLInputElement).type === "text") commit("prices");
  };

  const clearAll = () => {
    setSearch(null);
    setPrices({});
    setShowPriceErrors(false);
    navigate({});
    searchRef.current?.focus();
  };

  const clearQuery = () => {
    setSearch(null);
    navigate({ ...view, q: undefined });
    searchRef.current?.focus();
  };

  // Chips: one per applied value, from what the controls show. Plain data: the
  // filters after removing it, and which unsubmitted text to drop.
  const chips: Chip[] = [];
  const options = facets?.filters;
  const without = (patch: DiscoveryFilters) => ({ ...view, ...patch });
  if (view.q)
    chips.push({
      id: "q",
      label: `Search: “${view.q}”`,
      next: without({ q: undefined }),
      edit: "q",
    });
  for (const slug of view.locality ?? [])
    chips.push({
      id: `loc:${slug}`,
      label: options?.localities.find((l) => l.slug === slug)?.name ?? localityName(slug),
      next: without({ locality: view.locality?.filter((s) => s !== slug) }),
    });
  if (view.bhk !== undefined)
    chips.push({
      id: "bhk",
      label: options?.bhk.find((o) => o.value === view.bhk)?.label ?? bhkLabel(view.bhk),
      next: without({ bhk: undefined }),
    });
  for (const f of view.floor ?? [])
    chips.push({
      id: `fl:${f}`,
      label: options?.floor.find((o) => o.value === f)?.label ?? floorLabel(f),
      next: without({ floor: view.floor?.filter((x) => x !== f) }),
    });
  if (view.availability)
    chips.push({
      id: "av",
      label:
        options?.availability.find((o) => o.value === view.availability)?.label ??
        availabilityLabel(view.availability),
      next: without({ availability: undefined }),
    });
  if (view.rentMin !== undefined)
    chips.push({
      id: "rentMin",
      label: `Rent from ${rupees(view.rentMin)}`,
      next: without({ rentMin: undefined }),
      edit: "rentMin",
    });
  if (view.rentMax !== undefined)
    chips.push({
      id: "rentMax",
      label: `Rent up to ${rupees(view.rentMax)}`,
      next: without({ rentMax: undefined }),
      edit: "rentMax",
    });
  if (view.depositMax !== undefined)
    chips.push({
      id: "depositMax",
      label: `Deposit up to ${rupees(view.depositMax)}`,
      next: without({ depositMax: undefined }),
      edit: "depositMax",
    });

  const removeChip = (c: Chip) => {
    // Keep keyboard focus near the chips: the removed button is about to unmount.
    if (chips.length > 1) chipsRef.current?.focus();
    else searchRef.current?.focus();
    if (c.edit === "q") setSearch(null);
    else if (c.edit) {
      const k = c.edit;
      setPrices((p) => ({ ...p, [k]: undefined }));
    }
    navigate(c.next);
  };

  const chipRow =
    chips.length > 0 ? (
      <div
        className="dc-chips"
        ref={chipsRef}
        tabIndex={-1}
        role="group"
        aria-label="Applied filters"
      >
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            className="dc-chip"
            aria-label={`Remove ${c.label}`}
            onClick={() => removeChip(c)}
          >
            {c.label}
            <span aria-hidden="true">×</span>
          </button>
        ))}
        <button type="button" className="dc-link" onClick={clearAll}>
          Clear all
        </button>
      </div>
    ) : null;

  const enquiry = (
    <a className="btn ghost" href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer">
      <Icon name="chat" size={16} />
      Ask us on WhatsApp
    </a>
  );

  if (!facets) {
    // The sheet can't render here; don't let it reopen by itself when results come back.
    if (sheetOpen) setSheetOpen(false);
    const failed = initial.status === "unavailable" || initial.status === "rate_limited";
    return (
      <section className="dc-sec" ref={sectionRef}>
        <div className="v2-wrap">
          {chipRow}
          <div className="dc-state" role="alert">
            {initial.status === "invalid" ? (
              <>
                <h2>We couldn’t use that search</h2>
                <ul>
                  {initial.issues.length ? (
                    initial.issues.map((i, n) => <li key={n}>{i.message}</li>)
                  ) : (
                    <li>One of the filters isn’t valid.</li>
                  )}
                </ul>
                <div className="dc-state-actions">
                  <Link className="btn gold" href={DISCOVERY_PATH}>
                    Reset filters
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h2>
                  {initial.status === "rate_limited"
                    ? "Too many searches just now"
                    : "Homes aren’t loading right now"}
                </h2>
                <p>
                  {initial.status === "rate_limited"
                    ? "Please wait a moment and try again."
                    : "Something went wrong on our side. Try again, or ask us and we’ll help you find a home."}
                </p>
                <div className="dc-state-actions">
                  {failed && (
                    <button
                      type="button"
                      className="btn gold"
                      disabled={isPending}
                      onClick={() => startTransition(() => router.refresh())}
                    >
                      {isPending ? "Trying…" : "Try again"}
                    </button>
                  )}
                  {enquiry}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  const appliedCount =
    (view.locality?.length ?? 0) +
    (view.floor?.length ?? 0) +
    (view.bhk !== undefined ? 1 : 0) +
    (view.availability ? 1 : 0) +
    PRICE_KEYS.filter((k) => view[k] !== undefined).length;
  const anyApplied = chips.length > 0;
  const searchValue = search ?? view.q ?? "";

  return (
    <section className="dc-sec" ref={sectionRef}>
      <div className="v2-wrap">
        <form id={FORM_ID} method="get" action={DISCOVERY_PATH} onSubmit={submit} />
        <div className="dc-layout">
          <aside className="dc-side" aria-label="Filters" onKeyDown={onSidebarKey}>
            <div className="dc-side-head">
              <h2>Filters</h2>
              {anyApplied && (
                <button type="button" className="dc-link" onClick={clearAll}>
                  Clear all
                </button>
              )}
            </div>
            <div className="dc-city">
              <Icon name="lock" size={15} />
              <span>
                <b>{DISCOVERY_CITY}</b> · More cities soon
              </span>
            </div>
            <FilterFields
              filters={view}
              facets={facets.filters}
              onChange={change}
              priceText={priceText}
              onPriceChange={(k, v) => setPrices((p) => ({ ...p, [k]: v }))}
              priceErrors={priceErrors}
              native
              idp="dc"
              priceAction={
                <button
                  type="submit"
                  form={FORM_ID}
                  className="btn ghost dc-apply"
                  data-intent="prices"
                >
                  Apply prices
                </button>
              }
            />
            <button type="submit" form={FORM_ID} className="btn gold dc-apply-all">
              Apply filters
            </button>
          </aside>

          <div className="dc-main" aria-busy={isPending}>
            <h2 className="yc-sr">Homes</h2>
            <div className="dc-searchrow">
              <div className="dc-search">
                <label className="yc-sr" htmlFor={searchId}>
                  Search homes
                </label>
                <input
                  ref={searchRef}
                  id={searchId}
                  type="text"
                  name="q"
                  form={FORM_ID}
                  value={searchValue}
                  maxLength={100}
                  autoComplete="off"
                  enterKeyHint="search"
                  placeholder="Society, locality, pincode or 2 BHK"
                  aria-describedby={`${searchId}-help`}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (!isEnter(e)) return;
                    e.preventDefault();
                    commit("search");
                  }}
                />
                {view.q && (
                  <button
                    type="button"
                    className="dc-x dc-search-x"
                    aria-label="Clear search"
                    onClick={clearQuery}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                )}
                <button
                  type="submit"
                  form={FORM_ID}
                  className="btn gold dc-search-go"
                  data-intent="search"
                >
                  Search
                </button>
              </div>
              <button
                ref={triggerRef}
                type="button"
                className="btn ghost dc-filter-btn"
                aria-haspopup="dialog"
                // The sheet starts from the committed filters: wait until a pending search or chip removal lands.
                aria-disabled={isPending || undefined}
                onClick={() => {
                  if (!isPending) setSheetOpen(true);
                }}
              >
                Filters
                {appliedCount > 0 && (
                  <>
                    <span className="dc-badge">{appliedCount}</span>
                    <span className="yc-sr"> applied</span>
                  </>
                )}
              </button>
            </div>
            <p className="dc-help" id={`${searchId}-help`}>
              Search by home name, society, building, developer, locality, address, pincode or BHK,
              like “2 BHK”.
            </p>

            {chipRow}

            <p className="dc-count">
              {isPending ? "Updating results…" : `${homes(facets.total)} in ${DISCOVERY_CITY}`}
            </p>
            <p className="yc-sr" role="status" aria-live="polite">
              {isPending ? "Updating results…" : `${homes(facets.total)} in ${DISCOVERY_CITY}`}
            </p>

            {facets.total === 0 ? (
              <div className={`dc-state dc-empty${isPending ? " is-pending" : ""}`}>
                <h2>No homes match yet</h2>
                <p>
                  Try searching by a society, a locality or a BHK, like “2 BHK”, or remove a filter.
                  Not sure what you need? Ask us.
                </p>
                <div className="dc-state-actions">
                  {anyApplied && (
                    <button type="button" className="btn gold" onClick={clearAll}>
                      Clear all
                    </button>
                  )}
                  {enquiry}
                </div>
              </div>
            ) : (
              initial.status === "ok" && (
                <DiscoveryResults
                  filters={initial.filters}
                  page={initial.page}
                  pending={isPending}
                  paused={draft !== null || sheetOpen}
                />
              )
            )}
          </div>
        </div>
      </div>

      {sheetOpen && (
        <FilterSheet
          committed={committed}
          facets={facets}
          onClose={() => {
            setSheetOpen(false);
            triggerRef.current?.focus();
          }}
          onApply={(next) => {
            setPrices({});
            setShowPriceErrors(false);
            navigate({ ...next, q: view.q });
          }}
        />
      )}
    </section>
  );
}
