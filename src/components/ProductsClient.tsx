"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Layers, LayoutGrid, Plus, Sparkles } from "lucide-react";
import {
  ALL_CONCERNS,
  ALL_SKINS,
  CONCERN_META,
  PRODUCTS,
  SKIN_META,
  formatPerDayInr,
  isSkinKey,
  type ConcernKey,
} from "@/data/products";
import type { SkinKey } from "@/lib/assets";
import {
  ASSESSMENT_STORAGE_KEY,
  type AssessmentResult,
} from "@/lib/assessment";
import { useSkinType } from "@/context/SkinTypeContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { useCart } from "@/context/CartContext";
import { LazyGroupedKit3DStage } from "@/components/LazyProduct3DViewer";
import { SkinTypeGroupShowcase } from "@/components/SkinTypeGroupShowcase";
import { KitBuilder } from "@/components/KitBuilder";
import { ProductPoster } from "@/components/ProductPoster";
import { SymbolBadge } from "@/components/SymbolBadge";
import { RingIndicator } from "@/components/RingIndicator";

type ShopViewMode = "grouped" | "filter";
type TimeFilter = "all" | "morning" | "night" | "anytime";

export function ProductsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();
  const { timeMode } = useThemeMode();
  const { addItem } = useCart();

  const stageRef = useRef<HTMLDivElement>(null);
  const kitRef = useRef<HTMLDivElement>(null);

  const urlSkin = searchParams.get("skin");
  const urlTime = searchParams.get("time");
  const urlAutofill = searchParams.get("autofill");

  const activeSkin: SkinKey =
    urlSkin && isSkinKey(urlSkin) ? urlSkin : skin;

  const [viewMode, setViewMode] = useState<ShopViewMode>("grouped");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>(
    urlTime === "morning" || urlTime === "night" || urlTime === "anytime"
      ? urlTime
      : "all"
  );
  const [concernFilter, setConcernFilter] = useState<"all" | ConcernKey>("all");
  const [recommendedSkin, setRecommendedSkin] = useState<SkinKey | null>(null);

  useEffect(() => {
    if (urlSkin && isSkinKey(urlSkin) && urlSkin !== skin) {
      setSkin(urlSkin);
    }
  }, [urlSkin, skin, setSkin]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ASSESSMENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AssessmentResult;
        if (parsed?.skin && isSkinKey(parsed.skin)) {
          setRecommendedSkin(parsed.skin);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (urlAutofill === "1" && kitRef.current) {
      kitRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [urlAutofill]);

  const handleSkinChange = (nextSkin: SkinKey) => {
    setSkin(nextSkin);
    const params = new URLSearchParams(searchParams.toString());
    params.set("skin", nextSkin);
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const handleInspect3D = (targetSkin: SkinKey) => {
    handleSkinChange(targetSkin);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectKit = (targetSkin: SkinKey) => {
    handleSkinChange(targetSkin);
    kitRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (timeFilter === "morning") {
        if (p.timeGroup !== "morning" && p.key !== "serum") return false;
      } else if (timeFilter === "night") {
        if (
          p.timeGroup !== "night" &&
          p.key !== "moisturizer" &&
          p.key !== "serum"
        ) {
          return false;
        }
      } else if (timeFilter === "anytime") {
        if (p.timeGroup !== "anytime" && p.key !== "facewash") return false;
      }

      if (concernFilter !== "all" && !p.concernsTargeted.includes(concernFilter)) {
        return false;
      }
      return true;
    });
  }, [timeFilter, concernFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
            <Sparkles className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
            <span>
              Shop &amp; Skin Systems · Active theme:{" "}
              {timeMode.charAt(0).toUpperCase() + timeMode.slice(1)}
            </span>
          </span>
          <h1 className="mt-3">Grouped by skin type. Built for 3 steps.</h1>
          <p className="mt-2 text-muted">
            Every bottle exists in Dry (1 ring), Oily (2 rings), and Normal (3
            rings). Explore each full system together in 3D or filter by routine
            time and concern.
          </p>
        </div>

        {/* View Toggle */}
        <div
          role="group"
          aria-label="Shop layout mode"
          className="inline-flex shrink-0 rounded-full border border-line bg-elevated p-1"
        >
          <button
            type="button"
            onClick={() => setViewMode("grouped")}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors ${
              viewMode === "grouped"
                ? "bg-cta-bg text-cta-ink"
                : "text-muted hover:text-ink"
            }`}
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Grouped by Skin Type</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("filter")}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors ${
              viewMode === "filter"
                ? "bg-cta-bg text-cta-ink"
                : "text-muted hover:text-ink"
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>Filter Grid</span>
          </button>
        </div>
      </div>

      {/* Live Grouped 3D Kit Plinth */}
      <div ref={stageRef} className="mt-8 scroll-mt-24">
        <LazyGroupedKit3DStage
          skin={activeSkin}
          onSkinChange={handleSkinChange}
        />
      </div>

      {/* Main View Body */}
      <div className="mt-10">
        {viewMode === "grouped" ? (
          <SkinTypeGroupShowcase
            activeSkin={activeSkin}
            recommendedSkin={recommendedSkin}
            onInspect3D={handleInspect3D}
            onSelectKit={handleSelectKit}
          />
        ) : (
          <div>
            {/* Filter Controls */}
            <div className="card-surface flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Skin type
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ALL_SKINS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSkinChange(s)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 text-xs font-bold transition-colors ${
                        activeSkin === s
                          ? "border-mode bg-cta-bg text-cta-ink"
                          : "border-line bg-elevated text-ink hover:border-mode"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: SKIN_META[s].accentColor }}
                        aria-hidden="true"
                      />
                      <span>{SKIN_META[s].label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Time of use
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(
                    [
                      { key: "all", label: "All" },
                      { key: "morning", label: "Morning" },
                      { key: "night", label: "Night" },
                      { key: "anytime", label: "Anytime" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setTimeFilter(opt.key)}
                      className={`inline-flex min-h-[42px] items-center rounded-full border px-4 text-xs font-bold transition-colors ${
                        timeFilter === opt.key
                          ? "border-mode bg-cta-bg text-cta-ink"
                          : "border-line bg-elevated text-ink hover:border-mode"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="concern-select"
                  className="block text-xs font-bold uppercase tracking-wider text-muted"
                >
                  Concern
                </label>
                <select
                  id="concern-select"
                  value={concernFilter}
                  onChange={(e) =>
                    setConcernFilter(e.target.value as "all" | ConcernKey)
                  }
                  className="mt-2 min-h-[42px] rounded-full border border-line bg-elevated px-4 text-xs font-bold text-ink"
                >
                  <option value="all">All concerns</option>
                  {ALL_CONCERNS.map((c) => (
                    <option key={c} value={c}>
                      {CONCERN_META[c].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.key}
                  className="card-surface group flex flex-col justify-between p-5"
                >
                  <Link href={`/products/${product.key}?skin=${activeSkin}`}>
                    <ProductPoster
                      productKey={product.key}
                      skin={activeSkin}
                      allowFlip={true}
                      aspectClass="aspect-[4/5]"
                    />
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-muted">
                        <span className="tabular-mono">
                          {product.number} · {product.size}
                        </span>
                        <span className="tabular-mono font-bold text-ink">
                          ₹{product.mrpInr} ({formatPerDayInr(product.mrpInr)})
                        </span>
                      </div>
                      <h2 className="mt-1.5 text-xl font-bold text-ink group-hover:underline">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        {product.benefit}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ink/80">
                        {product.variants[activeSkin].texture}
                      </p>
                    </div>
                  </Link>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                    <SymbolBadge mode={product.symbolMode} />
                    <div className="flex items-center gap-2">
                      <RingIndicator
                        skin={activeSkin}
                        showLabel={false}
                        size="sm"
                      />
                      <button
                        type="button"
                        onClick={() => addItem(product.key, activeSkin, 1)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-cta-bg px-3.5 text-xs font-bold text-cta-ink"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive 3-Step Kit Builder */}
      <div ref={kitRef} className="mt-12 scroll-mt-24">
        <KitBuilder skin={activeSkin} onSkinChange={handleSkinChange} />
      </div>
    </div>
  );
}
