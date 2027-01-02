"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Box, CheckCircle2, Layers, Sparkles } from "lucide-react";
import {
  ALL_SKINS,
  KIT_BUNDLES,
  PRODUCT_MAP,
  SKIN_META,
  formatPerDayInr,
} from "@/data/products";
import type { ProductKey, SkinKey } from "@/lib/assets";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";

interface SkinTypeGroupShowcaseProps {
  activeSkin: SkinKey;
  recommendedSkin?: SkinKey | null;
  onInspect3D?: (skin: SkinKey) => void;
  onSelectKit?: (skin: SkinKey) => void;
  compactMode?: boolean;
}

const CORE_KEYS: Array<{ key: ProductKey; role: string }> = [
  { key: "facewash", role: "Step 1 · Cleanse" },
  { key: "moisturizer", role: "Step 2 · Moisturise" },
  { key: "sunscreen", role: "Step 3 · Protect" },
];

const COMPANION_KEYS: Array<{ key: ProductKey; role: string }> = [
  { key: "cleanser", role: "Night · Wash off SPF" },
  { key: "serum", role: "Optional · Boost" },
  { key: "lipbalm", role: "Anytime · Keychain" },
];

export function SkinTypeGroupShowcase({
  activeSkin,
  recommendedSkin = null,
  onInspect3D,
  onSelectKit,
  compactMode = false,
}: SkinTypeGroupShowcaseProps) {
  const orderedSkins = [...ALL_SKINS].sort((a, b) => {
    const priority = recommendedSkin ?? activeSkin;
    if (a === priority) return -1;
    if (b === priority) return 1;
    return 0;
  });

  const starterBundle = KIT_BUNDLES["starter-3-step"];

  return (
    <div className="space-y-6">
      {orderedSkins.map((skinKey) => {
        const meta = SKIN_META[skinKey];
        const isRecommended = recommendedSkin === skinKey;
        const isFocused = activeSkin === skinKey;

        return (
          <section
            key={skinKey}
            aria-label={meta.systemHeadline}
            className="card-surface overflow-hidden p-5 sm:p-6"
            style={{
              borderColor: isFocused || isRecommended ? meta.accentColor : undefined,
              borderWidth: isFocused || isRecommended ? "2px" : "1px",
            }}
          >
            {/* Family Banner */}
            <div
              className="flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              style={{
                backgroundColor: meta.tintBg,
                borderColor: meta.borderTint,
              }}
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <RingIndicator skin={skinKey} size="md" />
                  <span className="rounded-full border border-navy/15 bg-white/80 px-3 py-1 text-xs font-bold text-navy">
                    Finish: {meta.tactileFinish}
                  </span>
                  {isRecommended && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1 text-xs font-bold text-ivory">
                      <CheckCircle2 className="h-3.5 w-3.5 text-morning" aria-hidden="true" />
                      <span>Matched to Your Skin ID</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-2.5 text-2xl font-bold text-navy">
                  {meta.systemHeadline} — All 6 Products Grouped
                </h3>
                <p className="mt-1 text-sm text-navy/85">{meta.systemThesis}</p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <div className="text-left sm:text-right">
                  <span className="tabular-mono text-xs font-bold uppercase text-navy/70">
                    3-Step Starter Kit
                  </span>
                  <p className="tabular-mono text-xl font-bold text-navy">
                    ₹{starterBundle.bundlePriceInr}{" "}
                    <span className="text-xs font-semibold text-navy/70">
                      ({formatPerDayInr(starterBundle.bundlePriceInr, 45)})
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {onInspect3D && (
                    <button
                      type="button"
                      onClick={() => onInspect3D(skinKey)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-navy/25 bg-white px-4 text-xs font-bold text-navy transition-colors hover:border-navy"
                    >
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View {meta.label} in 3D</span>
                    </button>
                  )}
                  {onSelectKit ? (
                    <button
                      type="button"
                      onClick={() => onSelectKit(skinKey)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-navy px-4 text-xs font-bold text-ivory transition-opacity hover:opacity-90"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-morning" aria-hidden="true" />
                      <span>Load 3-Step {meta.label} Kit</span>
                    </button>
                  ) : (
                    <Link
                      href={`/products?skin=${skinKey}&autofill=1`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-navy px-4 text-xs font-bold text-ivory transition-opacity hover:opacity-90"
                    >
                      <span>Shop {meta.label} System</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Row 1: Core 3-Step Sequence */}
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Core 3-Step Routine ({meta.label} Skin)
                </span>
                <span className="tabular-mono text-xs font-semibold text-muted">
                  Cleanse → Moisturise → Protect
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {CORE_KEYS.map((item, idx) => {
                  const product = PRODUCT_MAP[item.key];
                  const variant = product.variants[skinKey];
                  return (
                    <Link
                      key={item.key}
                      href={`/products/${product.key}?skin=${skinKey}`}
                      className="group relative flex flex-col justify-between rounded-2xl border border-line bg-canvas/50 p-4 transition-all hover:border-mode"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="tabular-mono rounded-full bg-mode-soft px-2.5 py-0.5 text-[11px] font-bold text-mode-ink">
                            {item.role}
                          </span>
                          <span className="tabular-mono text-xs font-bold text-ink">
                            ₹{product.mrpInr}
                          </span>
                        </div>

                        <div className="mt-3">
                          <ProductPoster
                            productKey={product.key}
                            skin={skinKey}
                            allowFlip={true}
                            aspectClass={compactMode ? "aspect-[4/5]" : "aspect-[4/5]"}
                          />
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <h4 className="font-heading text-lg font-bold text-ink group-hover:underline">
                            {product.number} {product.name}
                          </h4>
                          <span className="tabular-mono text-xs text-muted">
                            {product.size}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-ink/85">
                          {variant.texture}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Key active: {variant.heroActive}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                        <SymbolBadge mode={product.symbolMode} />
                        {idx < 2 && (
                          <span
                            className="hidden items-center gap-1 text-[11px] font-semibold text-muted md:inline-flex"
                            aria-hidden="true"
                          >
                            Next <ArrowRight className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Row 2: Companion Night / Optional / Anytime SKUs in the same Skin Group */}
            <div className="mt-5 rounded-2xl border border-line bg-subtle/50 p-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  More in {meta.label} Skin System (Night, Optional &amp; Anytime)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {COMPANION_KEYS.map((item) => {
                  const product = PRODUCT_MAP[item.key];
                  const variant = product.variants[skinKey];
                  return (
                    <Link
                      key={item.key}
                      href={`/products/${product.key}?skin=${skinKey}`}
                      className="group flex items-center gap-3 rounded-xl border border-line bg-elevated p-3 transition-colors hover:border-mode"
                    >
                      <div className="w-16 shrink-0">
                        <ProductPoster
                          productKey={product.key}
                          skin={skinKey}
                          aspectClass="aspect-square"
                          compact
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                          {item.role}
                        </p>
                        <p className="truncate font-heading text-sm font-bold text-ink group-hover:underline">
                          {product.number} {product.name}
                        </p>
                        <p className="truncate text-[11px] text-muted">
                          {variant.heroActive}
                        </p>
                        <div className="mt-1 flex items-center justify-between">
                          <SymbolBadge mode={product.symbolMode} />
                          <span className="tabular-mono text-xs font-bold text-ink">
                            ₹{product.mrpInr}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
