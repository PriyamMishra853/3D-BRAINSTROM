"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Plus,
  Radio,
  RotateCcw,
  RotateCw,
  ZoomIn,
} from "lucide-react";
import {
  ALL_SKINS,
  PRODUCTS,
  SKIN_META,
  formatPerDayInr,
  isSkinKey,
  type Product,
} from "@/data/products";
import { slugifyIngredient } from "@/data/ingredients";
import { useSkinType } from "@/context/SkinTypeContext";
import { useCart } from "@/context/CartContext";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";
import { LazyProduct3DViewer } from "@/components/LazyProduct3DViewer";
import type { CameraPreset, ViewerMode } from "@/components/Product3DViewer";

type TabKey = "howto" | "ingredients" | "caution" | "packaging";

export function ProductDetailClient({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();
  const { addItem } = useCart();

  const urlSkin = searchParams.get("skin");
  useEffect(() => {
    if (urlSkin && isSkinKey(urlSkin) && urlSkin !== skin) {
      setSkin(urlSkin);
    }
  }, [urlSkin, skin, setSkin]);

  const activeSkin = urlSkin && isSkinKey(urlSkin) ? urlSkin : skin;
  const variant = product.variants[activeSkin];
  const skinMeta = SKIN_META[activeSkin];

  const [mode, setMode] = useState<ViewerMode>("bottle");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hero");
  const [exploded, setExploded] = useState(false);
  const [highlightRings, setHighlightRings] = useState(false);
  const [animationAction, setAnimationAction] = useState<
    "Open" | "Close" | null
  >(null);
  const [clips, setClips] = useState({ hasOpen: true, hasClose: true });
  const [controlSignal, setControlSignal] = useState<{
    type: "left" | "right" | "zoomIn" | "reset";
    seq: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("howto");

  const idx = PRODUCTS.findIndex((p) => p.key === product.key);
  const prevProduct = idx > 0 ? PRODUCTS[idx - 1] : null;
  const nextProduct = idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : null;
  const siblingProducts = PRODUCTS.filter((p) => p.key !== product.key).slice(
    0,
    3
  );

  const triggerControl = (type: "left" | "right" | "zoomIn" | "reset") => {
    setControlSignal((prev) => ({ type, seq: (prev?.seq ?? 0) + 1 }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6 flex items-center justify-between text-sm">
        <Link
          href={`/products?skin=${activeSkin}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Shop &amp; Skin Groups</span>
        </Link>

        <Link
          href={`/use/${product.key}-${activeSkin}`}
          className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-elevated px-4 text-xs font-semibold text-ink hover:border-mode"
        >
          QR quick-use guide
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive 3D CAD Studio */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <LazyProduct3DViewer
              productKey={product.key}
              skin={activeSkin}
              mode={mode}
              autoRotate={false}
              cameraPreset={cameraPreset}
              exploded={exploded}
              highlightRings={highlightRings}
              showViewToggle={true}
              animationAction={animationAction}
              onClipsDetected={setClips}
              controlSignal={controlSignal}
              className="h-[52vh] max-h-[60vh] w-full lg:h-[520px] lg:max-h-none"
            />

            {/* CAD & Camera Controls */}
            <div className="card-surface mt-4 space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="inline-flex rounded-full border border-line bg-subtle p-1"
                  role="group"
                  aria-label="3D assembly mode"
                >
                  {(
                    [
                      { id: "bottle", label: "Glass Bottle" },
                      { id: "box", label: "Slide Box" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={`min-h-[34px] rounded-full px-3 text-xs font-bold transition-colors ${
                        mode === m.id
                          ? "bg-cta-bg text-cta-ink"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div
                  className="inline-flex flex-wrap rounded-full border border-line bg-subtle p-1"
                  role="group"
                  aria-label="Camera angle"
                >
                  {(
                    [
                      { id: "hero", label: "3/4" },
                      { id: "front", label: "Front" },
                      { id: "back", label: "Back" },
                      { id: "side", label: "Side" },
                      { id: "rings", label: "Rings" },
                    ] as const
                  ).map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCameraPreset(preset.id)}
                      className={`min-h-[34px] rounded-full px-2.5 text-xs font-bold transition-colors ${
                        cameraPreset === preset.id
                          ? "bg-cta-bg text-cta-ink"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => triggerControl("left")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerControl("right")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Right</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerControl("zoomIn")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExploded(false);
                    setHighlightRings(false);
                    setAnimationAction(null);
                    setCameraPreset("hero");
                    triggerControl("reset");
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode"
                >
                  Reset
                </button>
                <button
                  type="button"
                  aria-pressed={exploded}
                  onClick={() => setExploded((prev) => !prev)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors ${
                    exploded
                      ? "border-mode bg-cta-bg text-cta-ink"
                      : "border-line bg-elevated text-ink hover:border-mode"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exploded ? "Reassemble" : "Exploded view"}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={highlightRings}
                  onClick={() => {
                    const next = !highlightRings;
                    setHighlightRings(next);
                    if (next) setCameraPreset("rings");
                  }}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors ${
                    highlightRings
                      ? "border-mode bg-mode-soft text-mode-ink"
                      : "border-line bg-elevated text-ink hover:border-mode"
                  }`}
                >
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tactile rings</span>
                </button>
                <button
                  type="button"
                  disabled={!clips.hasOpen}
                  onClick={() => setAnimationAction("Open")}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode disabled:opacity-40"
                >
                  Open
                </button>
                <button
                  type="button"
                  disabled={!clips.hasClose}
                  onClick={() => setAnimationAction("Close")}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode disabled:opacity-40"
                >
                  Close
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs text-muted">
              3D spec: {product.number} {product.name} ({product.dimensionsMm})
              for {skinMeta.label} skin — {skinMeta.ringCount}{" "}
              {skinMeta.ringCount === 1 ? "raised ring" : "raised rings"} ·{" "}
              {product.capType}.
            </p>
          </div>
        </div>

        {/* Right: Product Info, Symbol, Variant Selector, Tabs & Siblings */}
        <div className="lg:col-span-6">
          <SymbolBadge
            mode={product.symbolMode}
            stepNumber={product.number}
            stacked
          />

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
            <h1>{product.name}</h1>
            <div className="text-right">
              <p className="tabular-mono text-2xl font-bold text-ink">
                ₹{product.mrpInr}
              </p>
              <p className="tabular-mono text-xs text-muted">
                {product.size} · {formatPerDayInr(product.mrpInr, product.supplyDays)}
              </p>
            </div>
          </div>

          <p className="mt-3 text-lg font-semibold text-ink/85">
            {product.benefit}
          </p>

          {product.spfNote && (
            <p className="mt-2 inline-flex rounded-full border border-line bg-subtle px-3 py-1 text-xs font-semibold text-ink">
              {product.spfNote}
            </p>
          )}

          {/* Skin Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Select skin type variant
            </p>
            <div
              className="mt-2.5 flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Select skin type variant"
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
                    onClick={() => setSkin(s)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200 ${
                      selected
                        ? "border-mode bg-cta-bg text-cta-ink"
                        : "border-line bg-elevated text-ink hover:border-mode"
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
                            backgroundColor: selected ? "#101828" : "#F7F5F0",
                          }}
                        />
                      ))}
                    </span>
                    <span>
                      {meta.label} · {meta.ringCount}{" "}
                      {meta.ringCount === 1 ? "ring" : "rings"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Kit Action */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addItem(product.key, activeSkin, 1)}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink transition-opacity hover:opacity-90"
            >
              <Plus className="h-4 w-4 text-mode" aria-hidden="true" />
              <span>Add {skinMeta.label} {product.name} to Bag</span>
            </button>
            <Link
              href={`/products?skin=${activeSkin}&autofill=1`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
            >
              Build 3-Step Kit
            </Link>
          </div>

          {/* Content Tabs */}
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Product details"
              className="flex flex-wrap gap-2 border-b border-line pb-3"
            >
              {(
                [
                  { key: "howto", label: "How to use" },
                  { key: "ingredients", label: "Ingredients" },
                  { key: "caution", label: "Caution" },
                  { key: "packaging", label: "Packaging & Finish" },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`tab-${tab.key}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.key}`}
                    onClick={() => setActiveTab(tab.key)}
                    className={`min-h-[42px] rounded-full px-4 text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-cta-bg text-cta-ink"
                        : "text-muted hover:bg-subtle hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              {activeTab === "howto" && (
                <div
                  role="tabpanel"
                  id="panel-howto"
                  aria-labelledby="tab-howto"
                  className="card-surface p-6"
                >
                  <ol className="space-y-3">
                    {product.howTo.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="tabular-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta-bg text-xs font-bold text-cta-ink">
                          {i + 1}
                        </span>
                        <span className="pt-0.5 text-base text-ink">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === "ingredients" && (
                <div
                  role="tabpanel"
                  id="panel-ingredients"
                  aria-labelledby="tab-ingredients"
                  className="card-surface p-6"
                >
                  <div className="flex flex-wrap gap-2">
                    {variant.keyIngredients.map((ing) => (
                      <Link
                        key={ing}
                        href={`/ingredients?q=${encodeURIComponent(ing)}`}
                        className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-subtle px-4 text-sm font-semibold text-ink hover:border-mode"
                        data-ingredient={slugifyIngredient(ing)}
                      >
                        {ing}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-muted">
                    Full INCI &amp; safety review pending final formulator
                    sign-off.
                  </p>
                </div>
              )}

              {activeTab === "caution" && (
                <div
                  role="tabpanel"
                  id="panel-caution"
                  aria-labelledby="tab-caution"
                  className="card-surface p-6"
                >
                  <p className="text-base text-ink">{product.caution}</p>
                </div>
              )}

              {activeTab === "packaging" && (
                <div
                  role="tabpanel"
                  id="panel-packaging"
                  aria-labelledby="tab-packaging"
                  className="card-surface p-6"
                >
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                        Formula Texture
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {variant.texture}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                        Bottle Tactile Grip
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {variant.tactileFinish}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                        Tactile Rings
                      </dt>
                      <dd className="mt-1">
                        <RingIndicator skin={activeSkin} size="sm" />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                        Dimensions &amp; Cap
                      </dt>
                      <dd className="tabular-mono mt-1 text-sm font-semibold text-ink">
                        {product.dimensionsMm} · {product.capType}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Sibling Products in Same Skin Group */}
          <div className="mt-8 rounded-2xl border border-line bg-subtle/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              More in your {skinMeta.label} Skin System
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {siblingProducts.map((sib) => (
                <Link
                  key={sib.key}
                  href={`/products/${sib.key}?skin=${activeSkin}`}
                  className="group rounded-xl border border-line bg-elevated p-2.5 text-center transition-colors hover:border-mode"
                >
                  <ProductPoster
                    productKey={sib.key}
                    skin={activeSkin}
                    aspectClass="aspect-square"
                    compact
                  />
                  <p className="mt-2 truncate font-heading text-xs font-bold text-ink group-hover:underline">
                    {sib.number} {sib.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Previous / Next */}
          <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
            {prevProduct ? (
              <Link
                href={`/products/${prevProduct.key}?skin=${activeSkin}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {prevProduct.number} {prevProduct.name}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {nextProduct ? (
              <Link
                href={`/products/${nextProduct.key}?skin=${activeSkin}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink hover:underline"
              >
                <span>
                  {nextProduct.number} {nextProduct.name}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
