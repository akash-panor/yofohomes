"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { fetchFacets } from "@/lib/catalog-browser";
import { filtersKey, parseDiscoveryParams } from "@/lib/catalog-query";
import type { CatalogFacets, DiscoveryFilters } from "@/lib/catalog-types";
import { DISCOVERY_CITY } from "@/lib/catalog-query";
import { Icon } from "@/components/icons";
import {
  FilterFields,
  PRICE_KEYS,
  priceTextOf,
  validatePrices,
  type PriceKey,
  type PriceText,
} from "./filter-fields";

type Preview = { key: string; facets?: CatalogFacets; error?: boolean } | null;

/**
 * Mobile filter sheet: a modal <dialog> over a draft seeded from the committed
 * filters. Nothing navigates until Apply. Valid draft changes fetch facets only
 * (debounced, abortable); an unchanged draft reuses the committed metadata.
 * Mount it to open it, unmount to discard it.
 */
export function FilterSheet({
  committed,
  facets,
  onClose,
  onApply,
}: {
  /** Committed filters (the committed search is not part of the draft but is sent with previews). */
  committed: DiscoveryFilters;
  facets: CatalogFacets;
  onClose: () => void;
  /** Receives the draft filters without `q`; the caller keeps the committed search. */
  onApply: (filters: DiscoveryFilters) => void;
}) {
  const idp = useId().replace(/:/g, "") + "sh";
  const titleId = `${idp}-title`;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { q, ...seed } = committed;
  const [draft, setDraft] = useState<DiscoveryFilters>(seed);
  const [text, setText] = useState<PriceText>(() => priceTextOf(seed));
  const [preview, setPreview] = useState<Preview>(null);
  const [lastFacets, setLastFacets] = useState<CatalogFacets | null>(null);
  const [retry, setRetry] = useState(0);

  // Open as a modal (focus containment, Escape, inert page) and lock background
  // scroll; always undo both on unmount or when Activity hides the page.
  useLayoutEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (!d.open) d.showModal();
    // Start on the close button, not on Reset, which would discard the draft.
    d.querySelector<HTMLButtonElement>(".dc-x")?.focus();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
      if (d.open) d.close();
    };
  }, []);

  const { values, errors } = validatePrices(text, seed);
  const blocked = Object.keys(errors).length > 0;
  // Invalid prices are left out; the preview waits until they are fixed.
  const effective: DiscoveryFilters = { ...draft, ...values };
  const key = filtersKey({ ...effective, q });
  const committedKey = filtersKey(committed);
  const unchanged = key === committedKey;

  // Debounced facets preview. Cleanup aborts the previous request, so a late
  // response of a superseded draft can never reach state.
  useEffect(() => {
    if (blocked || key === committedKey) return;
    const parsed = parseDiscoveryParams(new URLSearchParams(key));
    if (!parsed.ok) return;
    const ctl = new AbortController();
    const timer = setTimeout(() => {
      fetchFacets(parsed.filters, ctl.signal).then(
        (res) => {
          if (ctl.signal.aborted) return;
          if (res.ok) {
            setPreview({ key, facets: res.data });
            setLastFacets(res.data);
          } else setPreview({ key, error: true });
        },
        () => {},
      );
    }, 350);
    return () => {
      clearTimeout(timer);
      ctl.abort();
    };
  }, [key, committedKey, blocked, retry]);

  const settled = preview?.key === key ? preview : null;
  const state = blocked
    ? "blocked"
    : unchanged
      ? "committed"
      : settled
        ? settled.error
          ? "error"
          : "ok"
        : "loading";
  const total =
    state === "committed" ? facets.total : state === "ok" ? (settled?.facets?.total ?? null) : null;
  const optionFacets = (state === "committed" ? facets : (settled?.facets ?? lastFacets ?? facets))
    .filters;

  const close = () => dialogRef.current?.close();
  const focusFirstError = () => {
    const k = PRICE_KEYS.find((p) => errors[p]);
    if (k) document.getElementById(`${idp}-${k}`)?.focus();
  };
  const apply = (e?: FormEvent) => {
    e?.preventDefault();
    if (blocked) {
      focusFirstError();
      return;
    }
    onApply(effective);
    close();
  };
  const reset = () => {
    setDraft({});
    setText(priceTextOf({}));
  };

  const label =
    total === null
      ? "Show homes"
      : `Show ${total.toLocaleString("en-IN")} ${total === 1 ? "home" : "homes"}`;
  const message =
    state === "loading"
      ? "Updating the count…"
      : state === "blocked"
        ? "Fix the highlighted prices to see a count."
        : total === 0
          ? "No homes match these filters. Reset or loosen one."
          : "";

  return (
    <dialog
      ref={dialogRef}
      className="dc-sheet"
      aria-labelledby={titleId}
      onClose={(e) => {
        // Ignore the close a Strict Mode remount or unmount queues while still open.
        if (!e.currentTarget.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <form className="dc-sheet-panel" onSubmit={apply} noValidate>
        <header className="dc-sheet-head">
          <h2 id={titleId}>Filters</h2>
          <button type="button" className="dc-link" onClick={reset}>
            Reset
          </button>
          <button type="button" className="dc-x" aria-label="Close filters" onClick={close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="dc-sheet-body">
          <div className="dc-city">
            <Icon name="lock" size={15} />
            <span>
              <b>{DISCOVERY_CITY}</b> · More cities soon
            </span>
          </div>
          <FilterFields
            filters={draft}
            facets={optionFacets}
            onChange={setDraft}
            priceText={text}
            onPriceChange={(k: PriceKey, v: string) => setText((t) => ({ ...t, [k]: v }))}
            // Shown as soon as a price is invalid: the count message points at them.
            priceErrors={errors}
            native={false}
            idp={idp}
          />
        </div>
        <footer className="dc-sheet-foot">
          <p className="dc-sheet-msg" role="status" aria-live="polite">
            {message}
            {/* The count otherwise only shows in the Apply button, which isn't announced. */}
            {!message && state !== "error" && total ? (
              <span className="yc-sr">{`${total.toLocaleString("en-IN")} ${total === 1 ? "home matches" : "homes match"}`}</span>
            ) : null}
            {state === "error" && (
              <>
                {"Couldn't update the count. "}
                <button
                  type="button"
                  className="dc-link"
                  onClick={() => {
                    setPreview(null);
                    setRetry((n) => n + 1);
                  }}
                >
                  Retry
                </button>
              </>
            )}
          </p>
          <div className="dc-sheet-actions">
            <button type="button" className="btn ghost" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn gold" aria-busy={state === "loading" || undefined}>
              {label}
            </button>
          </div>
        </footer>
      </form>
    </dialog>
  );
}
