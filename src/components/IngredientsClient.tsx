"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { INGREDIENTS } from "@/data/ingredients";
import { ALL_SKINS, PRODUCTS, PRODUCT_MAP, SKIN_META } from "@/data/products";
import type { ProductKey, SkinKey } from "@/lib/assets";

export function IngredientsClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [skinFilter, setSkinFilter] = useState<"all" | SkinKey>("all");
  const [productFilter, setProductFilter] = useState<"all" | ProductKey>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INGREDIENTS.filter((ing) => {
      if (
        q &&
        !ing.name.toLowerCase().includes(q) &&
        !ing.plainMeaning.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (skinFilter !== "all" && !ing.skins.includes(skinFilter)) {
        return false;
      }
      if (productFilter !== "all" && !ing.usedIn.includes(productFilter)) {
        return false;
      }
      return true;
    });
  }, [query, skinFilter, productFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1>Ingredient library</h1>
        <p className="mt-3 text-muted">
          Plain-language notes on what each proposed ingredient does in a
          beginner routine. Every entry is pending expert review.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="card-surface mt-8 space-y-4 p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="ingredient-search" className="sr-only">
            Search ingredients
          </label>
          <input
            id="ingredient-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ingredient name or role (e.g. Glycerin, UV, oil)…"
            className="min-h-[48px] w-full rounded-full border border-line bg-canvas pl-11 pr-4 text-sm text-ink placeholder:text-muted"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">
              Skin:
            </span>
            <button
              type="button"
              onClick={() => setSkinFilter("all")}
              className={`min-h-[44px] rounded-full border px-3.5 text-xs font-semibold ${
                skinFilter === "all"
                  ? "border-mode bg-cta-bg text-cta-ink"
                  : "border-line bg-elevated text-ink"
              }`}
            >
              All
            </button>
            {ALL_SKINS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSkinFilter(s)}
                className={`min-h-[44px] rounded-full border px-3.5 text-xs font-semibold ${
                  skinFilter === s
                    ? "border-mode bg-cta-bg text-cta-ink"
                    : "border-line bg-elevated text-ink"
                }`}
              >
                {SKIN_META[s].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="product-filter"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              Product:
            </label>
            <select
              id="product-filter"
              value={productFilter}
              onChange={(e) =>
                setProductFilter(e.target.value as "all" | ProductKey)
              }
              className="min-h-[44px] rounded-full border border-line bg-elevated px-4 text-xs font-semibold text-ink"
            >
              <option value="all">All products</option>
              {PRODUCTS.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.number} {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="card-surface mt-8 p-8 text-center">
          <p className="text-base font-semibold text-ink">
            No ingredients matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSkinFilter("all");
              setProductFilter("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((ing) => (
            <article
              key={ing.key}
              className="card-surface flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-xl font-bold text-ink">{ing.name}</h2>
                  <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                    {ing.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{ing.plainMeaning}</p>
              </div>

              <div className="mt-4 border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Used in
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ing.usedIn.map((pKey) => {
                    const p = PRODUCT_MAP[pKey];
                    return (
                      <Link
                        key={pKey}
                        href={`/products/${p.key}`}
                        className="inline-flex min-h-[36px] items-center rounded-full border border-line bg-subtle px-3 text-xs font-semibold text-ink hover:border-mode"
                      >
                        {p.number} {p.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
