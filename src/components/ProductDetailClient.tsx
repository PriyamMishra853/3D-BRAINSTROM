"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  RotateCcw,
  RotateCw,
  ZoomIn,
} from "lucide-react";
import {
  ALL_SKINS,
  PRODUCTS,
  SKIN_META,
  isSkinKey,
  type Product,
} from "@/data/products";
import { slugifyIngredient } from "@/data/ingredients";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { LazyProduct3DViewer } from "@/components/LazyProduct3DViewer";
import type { CameraPreset, ViewerMode } from "@/components/Product3DViewer";

type TabKey = "howto" | "ingredients" | "caution" | "packaging";

export function ProductDetailClient({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();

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
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("front");
  const [exploded, setExploded] = useState(false);
  const [animationAction, setAnimationAction] = useState<
    "Open" | "Close" | null
  >(null);
  const [clips, setClips] = useState({ hasOpen: false, hasClose: false });
  const [controlSignal, setControlSignal] = useState<{
    type: "left" | "right" | "zoomIn" | "reset";
    seq: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("howto");

  const idx = PRODUCTS.findIndex((p) => p.key === product.key);
  const prevProduct = idx > 0 ? PRODUCTS[idx - 1] : null;
  const nextProduct = idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : null;

  const triggerControl = (type: "left" | "right" | "zoomIn" | "reset") => {
    setControlSignal((prev) => ({ type, seq: (prev?.seq ?? 0) + 1 }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6 flex items-center justify-between text-sm">
        <Link
          href={`/products?skin=${activeSkin}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-navy/80 hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All products</span>
        </Link>

        <Link
          href={`/use/${product.key}-${activeSkin}`}
          className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 px-4 text-xs font-semibold text-navy hover:border-navy"
        >
          QR quick-use page
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: 3D Viewer (max 60% viewport height on mobile) */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <LazyProduct3DViewer
              productKey={product.key}
              skin={activeSkin}
              mode={mode}
              autoRotate={false}
              cameraPreset={cameraPreset}
              exploded={exploded}
              animationAction={animationAction}
              onClipsDetected={setClips}
              controlSignal={controlSignal}
              className="h-[52vh] max-h-[60vh] w-full lg:h-[520px] lg:max-h-none"
            />

            {/* Viewer Controls */}
            <div className="mt-4 space-y-3 rounded-2xl border border-navy/12 bg-ivory-deep/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="inline-flex rounded-full border border-navy/15 bg-ivory p-1"
                  role="group"
                  aria-label="Model mode"
                >
                  {(["bottle", "box"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`min-h-[36px] rounded-full px-3.5 text-xs font-semibold capitalize transition-colors ${
                        mode === m
                          ? "bg-navy text-ivory"
                          : "text-navy hover:bg-navy/5"
                      }`}
                    >
                      {m === "bottle" ? "Bottle" : "Box"}
                    </button>
                  ))}
                </div>

                <div
                  className="inline-flex rounded-full border border-navy/15 bg-ivory p-1"
                  role="group"
                  aria-label="Camera angle"
                >
                  {(["front", "back", "side"] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCameraPreset(preset)}
                      className={`min-h-[36px] rounded-full px-3 text-xs font-semibold capitalize transition-colors ${
                        cameraPreset === preset
                          ? "bg-navy text-ivory"
                          : "text-navy hover:bg-navy/5"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => triggerControl("left")}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy hover:border-navy"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rotate left</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerControl("right")}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy hover:border-navy"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rotate right</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerControl("zoomIn")}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy hover:border-navy"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExploded(false);
                    setAnimationAction(null);
                    setCameraPreset("front");
                    triggerControl("reset");
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy hover:border-navy"
                >
                  Reset
                </button>
                <button
                  type="button"
                  aria-pressed={exploded}
                  onClick={() => setExploded((prev) => !prev)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                    exploded
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 bg-ivory text-navy hover:border-navy"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exploded ? "Reassemble" : "Exploded view"}</span>
                </button>
                <button
                  type="button"
                  disabled={!clips.hasOpen}
                  onClick={() => setAnimationAction("Open")}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Open
                </button>
                <button
                  type="button"
                  disabled={!clips.hasClose}
                  onClick={() => setAnimationAction("Close")}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 bg-ivory px-3.5 text-xs font-semibold text-navy disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Close
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs text-navy/65">
              3D description: {product.number} {product.name} ({product.size})
              for {skinMeta.label} skin, featuring {skinMeta.ringCount}{" "}
              tactile {skinMeta.ringCount === 1 ? "ring" : "rings"} and{" "}
              {product.capType.toLowerCase()}.
            </p>
          </div>
        </div>

        {/* Right: Product Info & Tabs */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/65">
            <span>Product {product.number}</span>
            <span>·</span>
            <span>{product.size}</span>
            <span>·</span>
            <span>{product.time}</span>
            {product.optional && (
              <>
                <span>·</span>
                <span>Optional step</span>
              </>
            )}
          </div>

          <h1 className="mt-2">{product.name}</h1>
          <p className="mt-3 text-lg font-semibold text-navy/85">
            {product.benefit}
          </p>

          {product.spfNote && (
            <p className="mt-2 inline-flex rounded-full border border-navy/20 bg-ivory-deep px-3 py-1 text-xs font-semibold text-navy">
              {product.spfNote}
            </p>
          )}

          {/* Skin selector */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
              Select skin type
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
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-300 ${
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
                    <span>
                      {meta.label} · {meta.ringCount}{" "}
                      {meta.ringCount === 1 ? "ring" : "rings"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Tabs */}
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Product details"
              className="flex flex-wrap gap-2 border-b border-navy/15 pb-3"
            >
              {(
                [
                  { key: "howto", label: "How to use" },
                  { key: "ingredients", label: "Key ingredients" },
                  { key: "caution", label: "Caution" },
                  { key: "packaging", label: "Packaging" },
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
                    className={`min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-navy text-ivory"
                        : "text-navy/75 hover:bg-navy/5 hover:text-navy"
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
                  className="card-surface bg-ivory p-6"
                >
                  <ol className="space-y-3">
                    {product.howTo.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-ivory">
                          {i + 1}
                        </span>
                        <span className="pt-0.5 text-base text-navy">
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
                  className="card-surface bg-ivory p-6"
                >
                  <div className="flex flex-wrap gap-2">
                    {variant.keyIngredients.map((ing) => (
                      <Link
                        key={ing}
                        href={`/ingredients?q=${encodeURIComponent(ing)}`}
                        className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 bg-ivory-deep/60 px-4 text-sm font-semibold text-navy hover:border-navy"
                        data-ingredient={slugifyIngredient(ing)}
                      >
                        {ing}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-navy/65">
                    Proposed formula, pending formulator review.
                  </p>
                </div>
              )}

              {activeTab === "caution" && (
                <div
                  role="tabpanel"
                  id="panel-caution"
                  aria-labelledby="tab-caution"
                  className="card-surface bg-ivory p-6"
                >
                  <p className="text-base text-navy">{product.caution}</p>
                </div>
              )}

              {activeTab === "packaging" && (
                <div
                  role="tabpanel"
                  id="panel-packaging"
                  aria-labelledby="tab-packaging"
                  className="card-surface bg-ivory p-6"
                >
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-navy/60">
                        Texture
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">
                        {variant.texture}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-navy/60">
                        Tactile rings
                      </dt>
                      <dd className="mt-1">
                        <RingIndicator skin={activeSkin} size="sm" />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-navy/60">
                        Cap type
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">
                        {product.capType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-navy/60">
                        Box
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">
                        Routine Slide Box (recyclable-paperboard concept)
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Previous / Next */}
          <div className="mt-10 flex items-center justify-between border-t border-navy/15 pt-6">
            {prevProduct ? (
              <Link
                href={`/products/${prevProduct.key}?skin=${activeSkin}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy hover:underline"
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
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy hover:underline"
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
