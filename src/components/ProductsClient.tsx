"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Clock, Moon, Sun } from "lucide-react";
import {
  ALL_SKINS,
  PRODUCTS,
  SKIN_META,
  isSkinKey,
  type Product,
} from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { ProductPoster } from "@/components/ProductPoster";

type TimeFilter = "all" | "morning" | "night" | "anytime";

function TimeIcon({ group }: { group: Product["timeGroup"] }) {
  if (group === "morning")
    return <Sun className="h-4 w-4 text-clay" aria-hidden="true" />;
  if (group === "night")
    return <Moon className="h-4 w-4 text-teal" aria-hidden="true" />;
  return <Clock className="h-4 w-4 text-sage" aria-hidden="true" />;
}

export function ProductsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();

  const urlSkin = searchParams.get("skin");
  const urlTime = searchParams.get("time");

  const activeSkin = urlSkin && isSkinKey(urlSkin) ? urlSkin : skin;
  const [timeFilter, setTimeFilter] = useState<TimeFilter>(
    urlTime === "morning" || urlTime === "night" || urlTime === "anytime"
      ? urlTime
      : "all"
  );

  useEffect(() => {
    if (urlSkin && isSkinKey(urlSkin) && urlSkin !== skin) {
      setSkin(urlSkin);
    }
  }, [urlSkin, skin, setSkin]);

  const updateFilters = (nextSkin: typeof activeSkin, nextTime: TimeFilter) => {
    setSkin(nextSkin);
    setTimeFilter(nextTime);
    const params = new URLSearchParams();
    params.set("skin", nextSkin);
    if (nextTime !== "all") params.set("time", nextTime);
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    if (timeFilter === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => {
      if (timeFilter === "morning") {
        return p.timeGroup === "morning" || p.key === "serum";
      }
      if (timeFilter === "night") {
        return (
          p.timeGroup === "night" ||
          p.key === "moisturizer" ||
          p.key === "serum"
        );
      }
      return p.timeGroup === "anytime" || p.key === "facewash";
    });
  }, [timeFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1>Know what to use. Know when to use it.</h1>
        <p className="mt-3 text-navy/80">
          Six beginner-friendly products, each formulated across Dry, Oily, and
          Normal skin.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy/12 bg-ivory-deep/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
            Skin type
          </p>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Filter by skin type"
          >
            {ALL_SKINS.map((s) => {
              const meta = SKIN_META[s];
              const selected = activeSkin === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateFilters(s, timeFilter)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 bg-ivory text-navy hover:border-navy"
                  }`}
                >
                  <span
                    className="inline-flex items-center gap-1"
                    aria-hidden="true"
                  >
                    {Array.from({ length: meta.ringCount }).map((_, idx) => (
                      <span
                        key={idx}
                        className="h-2.5 w-2.5 rounded-full border-2"
                        style={{
                          borderColor: meta.accentColor,
                          backgroundColor: selected ? "#14243B" : "#F7F1E7",
                        }}
                      />
                    ))}
                  </span>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
            Time of use
          </p>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Filter by time of use"
          >
            {(
              [
                { key: "all", label: "All" },
                { key: "morning", label: "Morning" },
                { key: "night", label: "Night" },
                { key: "anytime", label: "Anytime" },
              ] as const
            ).map((opt) => {
              const selected = timeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateFilters(activeSkin, opt.key)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 bg-ivory text-navy hover:border-navy"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <Link
            key={product.key}
            href={`/products/${product.key}?skin=${activeSkin}`}
            className="card-surface group flex flex-col bg-ivory p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <ProductPoster
              productKey={product.key}
              skin={activeSkin}
              aspectClass="aspect-[4/5]"
            />

            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-navy/65">
                  <span>
                    {product.number} · {product.size}
                  </span>
                  {product.optional && (
                    <span className="rounded-full border border-navy/20 px-2.5 py-0.5 text-[11px]">
                      Optional
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-xl font-bold text-navy group-hover:underline">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-navy/80">{product.benefit}</p>
                {product.spfNote && (
                  <p className="mt-1 text-xs font-semibold text-navy/70">
                    {product.spfNote}
                  </p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/80">
                  <TimeIcon group={product.timeGroup} />
                  <span>{product.time}</span>
                </span>
                <RingIndicator skin={activeSkin} size="sm" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
