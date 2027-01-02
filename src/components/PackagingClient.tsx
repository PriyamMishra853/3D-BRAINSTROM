"use client";

import React, { useState } from "react";
import Link from "next/link";
import { KeyRound, Package, QrCode } from "lucide-react";
import { ALL_SKINS, PRODUCT_MAP, SKIN_META } from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { LazyProduct3DViewer } from "@/components/LazyProduct3DViewer";
import type { ViewerMode } from "@/components/Product3DViewer";

const UNBOXING_FLOW = [
  {
    num: "01",
    title: "Slide open outer sleeve",
    text: "Window cutout reveals your bottle’s skin-type shade right before unboxing.",
  },
  {
    num: "02",
    title: "Check tactile ring feel",
    text: "1 ring (Dry), 2 rings (Oily), or 3 rings (Normal) molded into the bottle waist.",
  },
  {
    num: "03",
    title: "Peel A6 sticker card",
    text: "Stick the 30-day AM/PM circle grid straight onto your dorm mirror or cupboard.",
  },
  {
    num: "04",
    title: "Scan bottle QR code",
    text: "Jump directly to the 15-second phone quick-use page or digital challenge hub.",
  },
];

export function PackagingClient() {
  const { skin, setSkin } = useSkinType();
  const [boxMode, setBoxMode] = useState<ViewerMode>("box");
  const [drawerOpen, setDrawerOpen] = useState(true);
  const currentSkin = SKIN_META[skin];
  const facewashVariant = PRODUCT_MAP.facewash.variants[skin];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
          <Package className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
          <span>Industrial Design &amp; Packaging Architecture</span>
        </span>
        <h1 className="mt-3">Built for blind touch and 60-second mornings.</h1>
        <p className="mt-3 text-muted">
          Tell products and skin types apart by hand in a steamy shower, read
          morning/night order in one glance, and clip lip balm where you never
          lose it.
        </p>
      </div>

      {/* Interactive 3D Box Showcase */}
      <section className="card-surface mt-10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="tabular-mono text-xs font-bold uppercase tracking-wider text-muted">
              3D Packaging Inspector
            </span>
            <h2 className="mt-1">
              {boxMode === "collector"
                ? "Collector Skin-Type Kit Box"
                : "Routine Slide Box"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-line bg-subtle p-1">
              {(
                [
                  { id: "box", label: "Slide Box" },
                  { id: "bottle", label: "Glass Bottle" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setBoxMode(m.id)}
                  className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold ${
                    boxMode === m.id
                      ? "bg-cta-bg text-cta-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {ALL_SKINS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSkin(s)}
                className={`min-h-[40px] rounded-full border px-3.5 text-xs font-bold ${
                  skin === s
                    ? "border-mode bg-cta-bg text-cta-ink"
                    : "border-line bg-elevated text-ink"
                }`}
              >
                {SKIN_META[s].label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="min-h-[40px] rounded-full bg-mode px-4 text-xs font-bold text-navy"
            >
              {drawerOpen ? "Close" : "Open"}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LazyProduct3DViewer
              productKey="facewash"
              skin={skin}
              mode={boxMode}
              autoRotate={false}
              animationAction={drawerOpen ? "Open" : "Close"}
              exploded={boxMode === "box" ? drawerOpen : false}
              className="h-[360px] w-full sm:h-[420px]"
            />
            <p className="mt-2 text-xs text-muted">
              {boxMode === "collector"
                ? `Real Blender collector kit (${currentSkin.label} skin) with hinged lid & moulded divider insert.`
                : `Routine Slide Box (${currentSkin.label}) with circular skin-window cutout & pull-out tray.`}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border-2 border-ink bg-elevated p-5">
              <p className="tabular-mono text-xs font-bold uppercase tracking-wider text-muted">
                Back Sleeve · Key Actives Panel
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                01 Face Wash ({currentSkin.label}):{" "}
                {facewashVariant.keyIngredients.join(", ")}
              </p>
              <p className="mt-1 text-xs text-muted">
                Dimensions: {PRODUCT_MAP.facewash.dimensionsMm} ·{" "}
                {PRODUCT_MAP.facewash.capType}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-subtle/70 p-5">
              <p className="tabular-mono text-xs font-bold uppercase tracking-wider text-muted">
                Inside Tray · A6 Mirror Card
              </p>
              <p className="mt-2 text-sm font-bold text-ink">
                ☀️ MORNING: Cleanse → Moisturise → Sunscreen
              </p>
              <p className="mt-1 text-sm font-bold text-ink">
                🌙 NIGHT: Cleanser → Serum (opt.) → Moisturise
              </p>
              <p className="mt-2 text-xs text-muted">
                30 split AM/PM circles with Day 7 (Starter), Day 15 (Regular),
                and Day 30 (Unskippable) milestones.
              </p>
            </div>

            <Link
              href="/challenge?from=card"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-line bg-elevated px-4 text-xs font-bold text-ink hover:border-mode"
            >
              <QrCode className="h-4 w-4 text-mode" aria-hidden="true" />
              <span>Open A6 Sticker Card Digital Twin</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 60-Second Unboxing Flow */}
      <section className="mt-12">
        <h2>60-second hostel unboxing</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UNBOXING_FLOW.map((item) => (
            <div key={item.num} className="card-surface p-5">
              <span className="tabular-mono text-xs font-bold text-mode-ink">
                STEP {item.num}
              </span>
              <h3 className="mt-1.5 text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tactile Ring System */}
      <section className="mt-12">
        <h2>Tactile ring &amp; grip matrix</h2>
        <p className="mt-2 text-muted">
          Raised rings around the bottle waist match surface finish and label
          word—accessible for colorblind users and wet hands.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ALL_SKINS.map((s) => {
            const meta = SKIN_META[s];
            return (
              <div
                key={s}
                className="card-surface p-6"
                style={{ borderColor: meta.borderTint }}
              >
                <div
                  className="flex h-28 items-center justify-center rounded-2xl border border-navy/10"
                  style={{ backgroundColor: meta.tintBg }}
                >
                  <div
                    className="flex h-20 w-24 flex-col items-center justify-end gap-1.5 rounded-xl border border-navy/15 p-3"
                    style={{ backgroundColor: meta.accentColor }}
                    aria-hidden="true"
                  >
                    {Array.from({ length: meta.ringCount }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1.5 w-full rounded-full bg-ivory/95"
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <RingIndicator skin={s} size="md" />
                  <p className="mt-3 text-sm font-bold text-ink">
                    {meta.tactileFinish}
                  </p>
                  <p className="mt-1 text-sm text-muted">{meta.summary}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pocket Pod */}
      <section className="card-surface mt-12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mode-ink">
              <KeyRound className="h-4 w-4 text-mode" aria-hidden="true" />
              <span>06 Lip Balm Pocket Pod · {PRODUCT_MAP.lipbalm.dimensionsMm}</span>
            </div>
            <h2 className="mt-2">Twist-up, locking cap, carabiner clip</h2>
            <p className="mt-2 text-sm text-muted">
              Only the Lip Balm Pocket Pod carries the split ring, navy lanyard,
              and carabiner clip—keeping your anytime essential hooked onto dorm
              keys or backpacks while keeping shower bottles clean.
            </p>
          </div>
          <Link
            href="/products/lipbalm"
            className="inline-flex min-h-[44px] items-center rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
          >
            Inspect Pocket Pod in 3D
          </Link>
        </div>
      </section>
    </div>
  );
}
